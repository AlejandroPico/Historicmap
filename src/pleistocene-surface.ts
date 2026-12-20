// Superficie glacial del Pleistoceno (de 3,6 Ma a hoy): pinta en la GPU, con el mismo estilo que el motor del tiempo
// profundo (deep-render.ts), los mantos de hielo fechados (PaleoMIST y Batchelor et al. 2019) y las plataformas
// continentales que quedaban emergidas al bajar el nivel del mar (Spratt y Lisiecki 2016 sobre la batimetría ETOPO1).
// El resultado es una textura Mercator con transparencia que MapLibre coloca como capa ráster por debajo de las
// culturas, las áreas humanas y los yacimientos. Los contornos siguen siendo los de los datos: aquí solo cambia el acabado.
import type { FeatureCollection, Position } from 'geojson';
import seaLevel from '../public/data/sea-level-spratt2016.json' with { type: 'json' };

const VERT = `#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos*.5+.5; gl_Position = vec4(aPos,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 outColor;
uniform sampler2D uIce, uIceBlur, uShelf;
uniform float uSea, uShowIce, uShowShelf;
uniform vec3 uLand;
const float PI=3.14159265359;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p,int oct){float a=.5,s=0.,n=0.;for(int i=0;i<8;i++){if(i>=oct)break;s+=a*snoise(p);n+=a;p=p*2.03+vec3(17.1,-9.3,5.7);a*=.5;}return s/n;}
vec3 hash3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453123);}
vec2 voronoi(vec3 x){
  vec3 n=floor(x),f=fract(x); float d1=8.,d2=8.,id=0.;
  for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec3 g=vec3(float(i),float(j),float(k)); vec3 o=hash3(n+g); vec3 r=g+o-f; float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;id=o.x+o.y*7.+o.z*13.;}else if(d<d2){d2=d;}
  }
  return vec2(sqrt(d2)-sqrt(d1),id);
}
float thick(vec2 uv){return texture(uIceBlur,uv).r;}
void main(){
  float merc=PI*(2.*vUv.y-1.);
  float lat=atan(sinh(merc)), lon=PI*(2.*vUv.x-1.);
  float cl=cos(lat);
  vec3 P=vec3(cl*cos(lon),cl*sin(lon),sin(lat));
  vec4 col=vec4(0.);

  // Plataformas emergidas: batimetría actual menos profunda que la bajada del mar.
  if(uShowShelf>.5&&uSea>.5){
    vec2 eq=vec2(vUv.x, .5+lat/PI);
    float d=texture(uShelf,eq).r*255.;
    float wet=step(.5,d);
    float exposed=wet*(1.-smoothstep(uSea-3.,uSea+3.,d));
    if(exposed>0.){
      float macro=fbm(P*9.+3.,4), fine=fbm(P*48.,3);
      float coast=smoothstep(uSea-12.,uSea,d);                       // franja de la antigua costa
      vec3 land=uLand*(.93+.09*macro+.03*fine);
      land=mix(land,uLand*vec3(1.08,1.06,.98)+.035,coast*.55);         // playas y marismas de la costa glacial
      col=vec4(land,exposed);
    }
  }

  // Mantos de hielo: cúpula según la distancia al borde, frente nítido, grietas en las márgenes y relieve.
  if(uShowIce>.5){
    vec2 jit=vec2(snoise(P*90.),snoise(P*90.+9.1))*.00035;
    float raw=texture(uIce,vUv+jit).r;
    float ice=smoothstep(.46,.54,raw);
    if(ice>0.){
      float e=1./256.;
      float t=thick(vUv), tx=thick(vUv+vec2(e,0.)), ty=thick(vUv+vec2(0.,e));
      float interior=smoothstep(.5,1.,t);
      float rough=fbm(P*16.,4)*.5+.5;
      float h=t*1.4+fbm(P*24.,4)*.18+fbm(P*70.,3)*.05;                  // altura aparente de la cúpula
      float hx=thick(vUv+vec2(e,0.))*1.4+fbm((P+vec3(.002,0.,0.))*24.,4)*.18, hy=thick(vUv+vec2(0.,e))*1.4+fbm((P+vec3(0.,.002,0.))*24.,4)*.18;
      vec3 nrm=normalize(vec3(-(hx-h)*22.,-(hy-h)*22.,1.));
      float shade=clamp(dot(nrm,normalize(vec3(-.55,.6,.58))),0.,1.);
      vec3 sheet=mix(vec3(.78,.87,.94),vec3(.96,.975,.99),interior*.75+rough*.25)*(.74+.3*shade);
      float margin=1.-smoothstep(.02,.5,t);
      vec2 cr=voronoi(P*70.+fbm(P*12.,3)*1.6);
      float crevasse=(1.-smoothstep(0.,.045,cr.x))*margin*smoothstep(.2,.7,rough+margin*.4);
      sheet=mix(sheet,vec3(.36,.56,.73)*(.85+.25*shade),crevasse*.6);
      float flow=1.-smoothstep(0.,.035,abs(snoise(P*26.+vec3(t*4.))));
      sheet=mix(sheet,vec3(.66,.8,.9),flow*margin*.3);
      sheet=mix(sheet,vec3(.6,.76,.88),margin*.18);
      float front=1.-smoothstep(.54,.8,raw);                               // frente del glaciar: borde azulado y nítido
      sheet=mix(sheet,vec3(.42,.6,.75),front*.45);
      col=vec4(mix(col.rgb,sheet,ice), max(col.a,ice));
    }
  }
  outColor=vec4(col.rgb*col.a,col.a);
}`;

interface Engine { gl: WebGL2RenderingContext; uniforms: Record<string, WebGLUniformLocation | null>; textures: WebGLTexture[]; mask: HTMLCanvasElement; blur: HTMLCanvasElement }
let engine: Engine | null | undefined, shelfLoaded = false, shelfLoading: Promise<void> | undefined;
const UNIFORMS = ['uIce', 'uIceBlur', 'uShelf', 'uSea', 'uShowIce', 'uShowShelf', 'uLand'];

function create(canvas: HTMLCanvasElement): Engine | null {
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader'); return s; };
  try {
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT)); gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link');
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);
    const uniforms = Object.fromEntries(UNIFORMS.map(u => [u, gl.getUniformLocation(program, u)]));
    const textures = [0, 1, 2].map(i => {
      const t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array([0]));
      return t;
    });
    gl.uniform1i(uniforms.uIce, 0); gl.uniform1i(uniforms.uIceBlur, 1); gl.uniform1i(uniforms.uShelf, 2);
    const mask = document.createElement('canvas'), blur = document.createElement('canvas'); blur.width = blur.height = 256;
    return { gl, uniforms, textures, mask, blur };
  } catch (error) { console.warn('Superficie glacial no disponible; se usa el relleno plano del hielo.', error); return null; }
}

/** Nivel medio del mar (m respecto al actual, ≤ 0) para una edad en años antes de 1950; null fuera de la pila (más de 798 ka). */
export function seaLevelAt(ageBP: number): number | null {
  const rows = seaLevel.rows as [number, number][], ka = ageBP / 1000;
  if (!Number.isFinite(ka) || ka < 0 || ka > rows[rows.length - 1][0]) return null;
  const i = Math.min(rows.length - 2, Math.floor(ka)), f = ka - rows[i][0];
  return rows[i][1] + (rows[i + 1][1] - rows[i][1]) * f;
}

function upload(e: Engine, index: number, source: HTMLCanvasElement | HTMLImageElement) {
  const { gl } = e; gl.activeTexture(gl.TEXTURE0 + index); gl.bindTexture(gl.TEXTURE_2D, e.textures[index]);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
}

function rasterizeIce(e: Engine, ice: FeatureCollection, size: number) {
  const { mask, blur } = e; mask.width = mask.height = size;
  const m = mask.getContext('2d')!; m.fillStyle = '#000'; m.fillRect(0, 0, size, size); m.fillStyle = '#fff';
  const point = (p: Position) => [(p[0] + 180) / 360 * size, (1 - Math.log(Math.tan(Math.PI / 4 + Math.max(-85.051, Math.min(85.051, p[1])) * Math.PI / 360)) / Math.PI) / 2 * size];
  for (const f of ice.features) {
    if (!f.geometry) continue;
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [];
    for (const poly of polys) { m.beginPath(); for (const ring of poly) ring.forEach((p, i) => { const [x, y] = point(p); if (i === 0) m.moveTo(x, y); else m.lineTo(x, y); }); m.fill('evenodd'); }
  }
  // Grosor aproximado: la máscara reducida y difuminada crece hacia el interior de cada manto.
  const b = blur.getContext('2d')!; b.clearRect(0, 0, 256, 256); b.filter = 'blur(3px)'; b.drawImage(mask, 0, 0, 256, 256); b.filter = 'none';
  upload(e, 0, mask); upload(e, 1, blur);
}

export interface PleistoceneFrame { ice: FeatureCollection | null; iceKey: string; showIce: boolean; seaLevel: number | null; showShelf: boolean; land: string }
let lastIceKey = '', lastFrame = '';
const rgb = (hex: string) => /^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255) : [.42, .47, .46];

/** Carga una sola vez la batimetría de plataformas (PNG en escala de grises). */
export function loadShelves(url: string): Promise<void> {
  if (shelfLoaded || !engine) return Promise.resolve();
  shelfLoading ??= new Promise<void>((resolve) => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => { if (engine) { upload(engine, 2, img); shelfLoaded = true; } resolve(); };
    img.onerror = () => { shelfLoading = undefined; resolve(); };
    img.src = url;
  });
  return shelfLoading;
}
export const shelvesReady = () => shelfLoaded;

/** Pinta el lienzo. Devuelve false si el dispositivo no tiene WebGL2 (el atlas conserva entonces el relleno plano). */
export function drawPleistocene(canvas: HTMLCanvasElement, frame: PleistoceneFrame, size = 2048): boolean {
  if (engine === undefined) engine = create(canvas);
  if (!engine) return false;
  const { gl, uniforms: u } = engine;
  if (canvas.width !== size) { canvas.width = canvas.height = size; lastIceKey = ''; }
  if (frame.showIce && frame.ice && frame.iceKey !== lastIceKey) { rasterizeIce(engine, frame.ice, size); lastIceKey = frame.iceKey; }
  const key = JSON.stringify([frame.iceKey, frame.showIce, frame.seaLevel === null ? null : Math.round(frame.seaLevel), frame.showShelf && shelfLoaded, frame.land, size]);
  if (key === lastFrame) return true;
  lastFrame = key;
  gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(u.uShowIce, frame.showIce && frame.ice ? 1 : 0);
  gl.uniform1f(u.uShowShelf, frame.showShelf && shelfLoaded ? 1 : 0);
  gl.uniform1f(u.uSea, frame.seaLevel === null ? 0 : Math.max(0, -frame.seaLevel));
  gl.uniform3fv(u.uLand, rgb(frame.land));
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  return true;
}
export const pleistoceneAvailable = () => engine !== null;
