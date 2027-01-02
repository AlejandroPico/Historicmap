# Historicmap · Plan maestro

Documento único para saber **en qué punto está el proyecto y qué queda por hacer**. Lo puede leer el propietario o cualquier asistente que retome el trabajo. Cada casilla `[x]` está terminada y entregada; cada casilla `[ ]` está pendiente.

- **Actualizado:** 2 de enero de 2027.
- **Versión:** 0.131.0.
- **Enciclopedia:** 1.449 páginas, ≈ 5,7 millones de palabras y ≈ 44.800 enlaces internos. Además, 178 unidades geológicas, 12.606 dirigentes y 2.423 entidades indexados.
- **Documentos relacionados:**
  - [`enciclopedia/PLAN.md`](enciclopedia/PLAN.md): plan rector original, con el diagnóstico, la arquitectura y la norma editorial.
  - [`tareas.md`](tareas.md): historial detallado de tareas y continuidad.
  - [`agentes.md`](agentes.md): notas técnicas por versión, en las secciones numeradas.
  - [`CHANGELOG.md`](CHANGELOG.md): versiones.
  - [`AGENTS.md`](AGENTS.md): reglas del repositorio.
  - [`enciclopedia/README.md`](enciclopedia/README.md): formato de las páginas.

---

## Mejoras visuales del atlas

- [x] **0.91.0 · Espacio estrellado y superficie glacial:** fondo de estrellas en el globo en todas las épocas; mantos de hielo de los últimos 3,6 Ma (PaleoMIST y Batchelor et al. 2019) pintados con el acabado del motor gráfico del tiempo profundo; plataformas continentales emergidas por la bajada del mar (Spratt y Lisiecki 2016 sobre ETOPO1), con su propia capa.
- [x] **Color de los océanos (revisado, sin cambios):** un océano rojo global tras la Gran Oxigenación no está respaldado; se mantiene la variante rojiza opcional (2,6–2,1 Ga) y el mar verdoso del Arcaico. Ver agentes §117.

## 0. Resumen del estado

| Bloque | Fases | Estado |
|---|---|---|
| Arquitectura y componentes | P00–P02 | ✅ |
| 1 · La Tierra antes de la vida compleja | P03–P04 | ✅ |
| 2 · Fanerozoico y procesos | P05–P08 | ✅ |
| 3 · Humanidad prehistórica | P09–P10 | ✅ |
| 4 · Historia (3500 a. C.–2026) | P11–P21 | 🟡 P11 cerrada (147 páginas); P12 cerrada (86 páginas); P13 cerrada (128 páginas); P14 cerrada (98 páginas); P15 cerrada (84 páginas); P16 cerrada (224 páginas); P17 empezada (67 páginas) |
| 5 · Cobertura total, temas y cierre | P22–P25 | ⬜ Pendiente |
| Opcionales | PX1, PX2 | 🟡 PX2 empezada (1.ª parte) |

**Siguiente paso:** P17-C · Colón, las exploraciones, la conquista de México y del Perú y el intercambio colombino.

---

## 1. Reglas de trabajo (para cualquier asistente)

1. **Norma editorial:**
   - Nivel universitario o de doctorado.
   - Mínimo 1.500 palabras de cuerpo por página. Las unidades amplias, las monografías mayores y los panoramas, 2.000–3.000 o más.
   - Etimología; límites y criterios; dónde se observa; cifras con fuente; debates; tablas, gráficos, mapas y líneas de tiempo.
   - Imagen libre propia y no repetida.
   - Sin texto de plantilla ni retórica defensiva.
   - No repetir: se enlaza.
2. **Formato** (detalle en `enciclopedia/README.md`):
   - Páginas Markdown con cabecera YAML.
   - Enlaces internos `[[id|texto]]`.
   - Enlaces al mapa `[[@CLAVE año|texto]]`, que llevan a un punto de yacimiento en su época.
   - Componentes `:::componente …`, `:::grafico`, `:::linea-tiempo`, `:::mapa` y `:::galeria`, y recuadros `:::nota`, `:::debate`, `:::clave`, `:::curiosidad` y `:::datos`.
   - Las páginas que sustituyen un artículo heredado usan su mismo id.
3. **Textos de la interfaz:** siempre en `i18n/es/*.json`, leídos con `tx('espacio.clave')`. Nunca texto visible en el código.
4. **Validación antes de cada entrega:**
   - `node scripts/build-encyclopedia.mjs --check`, sin errores ni avisos de extensión.
   - `npx tsc --noEmit -p .`
   - `npm run i18n:check`
   - `npx vitest run`
   - `python3 -m unittest discover -s tests/research -p 'test_*.py'`
   - `npm run data:verify`
   - `npm run earth:audit`
   - `python3 scripts/prepare-human-knowledge.py --check`
   - `npm run build`
   - Pruebas de navegador de la enciclopedia: hominin-tree, earth-integration, human-expansion, review-050, review-051, phanerozoic y precambrian.
5. **Entrega:**
   - Actualizar `CHANGELOG.md`, `agentes.md` (sección nueva), `tareas.md`, este `PLAN.md`, `enciclopedia/PLAN.md`, `AGENTS.md`, la versión de `package.json` y `public/data/manifest.json`, y el «Acerca de» (`i18n/es/acerca.json` y `src/about.ts`).
   - Dar al propietario los comandos de PowerShell para subir (él sube; el asistente no hace push) y los de ejecución local.
6. **Agentes:** uno o dos a la vez como máximo, con 5–8 páginas cada uno.
7. **Imágenes:** Wikimedia Commons limita las peticiones desde el entorno en la nube. En ese caso se descarga con `node scripts/fetch-encyclopedia-media.mjs --lista lista.txt` desde el equipo local, que registra autor y licencia en `enciclopedia/medios/creditos.json`.

---

## 2. Fases terminadas

### Arquitectura

- [x] **P00 · Diagnóstico y plan** (7/11/2026).
- [x] **P01 · Arquitectura y lector nuevo** (0.57.0): carpeta `enciclopedia/`, compilador con validación, índice por ramas, composición jerárquica, historial y búsqueda.
- [x] **P02 · Componentes visuales e integración con el mapa** (0.58.0): escala geológica interactiva, gráficos, líneas de tiempo, mapas, galerías, sucesiones y entradas desde el mapa.

### Bloque 1 · La Tierra antes de la vida compleja

- [x] **P03 · Formación de la Tierra, Hádico y Arcaico** (0.59.0, reescrita en 0.60.0).
- [x] **P04 · Proterozoico** (0.61.0): 28 páginas, ≈ 95.600 palabras.

### Bloque 2 · Fanerozoico

- [x] **P05 · Paleozoico** (0.62.0–0.64.0): 100 páginas, ≈ 319.000 palabras.
- [x] **P06 · Mesozoico** (0.67.0): 57 páginas, ≈ 224.600 palabras.
- [x] **P07 · Cenozoico** (0.68.0): 47 páginas, ≈ 167.200 palabras.
- [x] **P08 · Procesos transversales y bestiario** (0.69.0): 96 páginas, ≈ 259.000 palabras.
  - [x] 14 síntesis: tectónica (con componente interactivo), extinciones, glaciaciones, supercontinentes, impactos, nivel del mar, atmósfera, océanos, fósiles, paleoclima, biodiversidad, escala del tiempo, incertidumbre y neblina arcaica.
  - [x] Bestiario de 82 especies, del Ediacárico al Pleistoceno.

### Bloque 3 · Humanidad prehistórica

- [x] **P10-0 y P10-A** (0.76.0): desplegable y portada de la Prehistoria reciente, enlaces a culturas del mapa y 11 páginas del Paleolítico superior (ver apartado 4).
- [x] **P10-B, C y D** (0.77.0): Último Máximo Glacial, poblamiento de los continentes, Epipaleolítico y Mesolítico (21 páginas).
- [x] **P10-E y F** (0.78.0): Neolítico por focos y megalitismo (18 páginas).
- [x] **P10-G y H** (0.79.0): primeros metales (6 páginas) y 112 fichas de las culturas del mapa. **P10 cerrada:** 169 páginas, ≈ 824.000 palabras.

- [x] **P09 · Evolución humana** (0.70.0–0.75.0): 81 páginas, ≈ 403.000 palabras.
  - [x] P09-0 · Árbol evolutivo interactivo de los 39 linajes (0.70.0).
  - [x] P09-A1 · Primeros homininos, 6 linajes (0.71.0).
  - [x] P09-A2 · Diversidad australopitecina, 8 linajes (0.71.0).
  - [x] P09-A3 · Parántropos y *Homo* temprano, 10 linajes (0.71.0).
  - [x] P09-A4 · Pleistoceno medio, 10 linajes (0.72.0).
  - [x] P09-A5 · Neandertales, denisovanos, *floresiensis*, *luzonensis* y *sapiens* (0.72.0).
  - [x] P09-B · 15 páginas de procesos (0.73.0).
  - [x] P09-C · 16 yacimientos y enlaces de la enciclopedia a los puntos del mapa (0.74.0).
  - [x] P09-D · 10 páginas de tecnologías de la piedra, del Lomekwiense al Magdaleniense (0.75.0).
  - [x] Portada «Evolución humana» y desplegable unificado (0.71.2).

### Trabajos transversales hechos

- [x] Renovación gráfica del tiempo profundo con WebGL2 (0.65.0).
- [x] PX2, 1.ª parte: carpeta `i18n/` con todos los textos de la interfaz (0.66.0).
- [x] Lectura en voz alta con reproductor en la cabecera (0.60.0–0.61.0).
- [x] Navegación con atrás y adelante del navegador; portadas de desplegable (0.71.2).
- [x] Corrección de los fallos de despliegue y espera de 20 s en las pruebas de navegador (0.71.1).

---

## 3. Volumen pendiente estimado

| Fase | Contenido | Páginas temáticas | Anales anuales |
|---|---|---|---|
| P10 | Paleolítico superior → Neolítico y culturas | ~60 monografías + ~120 fichas de culturas | — |
| P11 | 3500–1200 a. C. | ~140 | panoramas de siglo |
| P12 | 1200–500 a. C. | ~130 | panoramas de siglo |
| P13 | 500 a. C.–1 d. C. | ~180 | en P24 |
| P14 | 1–600 | ~200 | en P24 |
| P15 | 600–1000 | ~180 | en P24 |
| P16 | 1000–1450 | ~250 | en P24 |
| P17 | 1450–1650 | ~260 | en P24 |
| P18 | 1650–1789 | ~220 | en P24 |
| P19 | 1789–1914 | ~280 | en P24 |
| P20 | 1914–1945 | ~260 | en P24 |
| P21 | 1945–2026 | ~300 | en P24 |
| P22 | Fichas de dirigentes y entidades | miles de fichas generadas | — |
| P23 | Temas transversales | ~80 | — |
| P24 | Anales: «El mundo en *año*» | — | 2.526 (500 a. C.–2026) |
| P25 | Revisión y cierre | — | — |

Los anales tienen fase propia (P24, decisión del propietario del 21/12/2026): del 500 a. C. al 2026 son 2.526 páginas (no hay año 0). Del 3000 al 501 a. C. los años siguen cubiertos por los panoramas de siglo y de época, sin inventar hechos.

---

## 4. P10 · Del Paleolítico superior al Neolítico ✅

**Objetivo:** cerrar la Prehistoria. El Paleolítico superior como sociedad y arte (la tecnología ya está en P09-D); el Último Máximo Glacial; el poblamiento de los continentes; el Mesolítico; el Neolítico por focos; el megalitismo; los primeros metales; y las 503 culturas del mapa.

**Carpetas:** `enciclopedia/prehistoria/{paleolitico-superior, glaciar, poblamiento, mesolitico, neolitico, megalitismo, metales, culturas}` (cada una es un subdesplegable de «Prehistoria reciente»). Decisión: las 503 culturas se agrupan en ~120 fichas por familias afines.

- [x] **P10-0 · Infraestructura** (0.76.0)
  - [x] Desplegable «Prehistoria reciente» en el índice, con portada y subgrupos.
  - [x] Enlaces `[[@CLAVE año|…]]` hacia las culturas y regiones culturales del mapa, validados contra `public/data/cultural-index.json`.
  - [x] Página portada «Prehistoria reciente», con una línea de tiempo comparada por continentes.
  - [x] Sustituir el tema heredado `neolithic-transition` (hecho en P10-E, 0.78.0).
- [x] **P10-A · Paleolítico superior: sociedad y arte** (0.76.0, 11 páginas)
  - [x] Arte rupestre (síntesis), Chauvet, Lascaux, Altamira, arte al aire libre (Côa, Siega Verde).
  - [x] Arte mueble: venus, hombre león, propulsores.
  - [x] Música y ornamentos.
  - [x] Enterramientos y vida social; sociedad, demografía y redes.
  - [x] Economía: caza especializada, pesca, recolección, perros.
  - [x] Arte paleolítico de la península ibérica.
- [x] **P10-B · Último Máximo Glacial y refugios** (0.77.0, 5 páginas)
  - [x] El UMG: clima, paisaje y nivel del mar.
  - [x] Refugios: franco-cantábrico, ibérico, italiano y balcánico, ucraniano y siberiano.
  - [x] Beringia.
  - [x] Recolonización tardiglaciar (Bølling-Allerød).
  - [x] Dryas Reciente.
- [x] **P10-C · Poblamiento de los continentes** (0.77.0, 8 páginas)
  - [x] Sahul (Australia y Nueva Guinea; Madjedbebe y su debate).
  - [x] Wallacea y sudeste asiático.
  - [x] Asia oriental y Japón paleolítico.
  - [x] Ártico (Paleoesquimales, Dorset y Thule).
  - [x] América: síntesis y genética; yacimientos anteriores a Clovis; Clovis y Paleoindio.
  - [x] El Pacífico remoto (avance para las fases históricas).
- [x] **P10-D · Epipaleolítico y Mesolítico** (0.77.0, 8 páginas)
  - [x] Epipaleolítico del Próximo Oriente, Natufiense y Göbekli Tepe.
  - [x] Mesolítico europeo (Star Carr, Ertebølle, Lepenski Vir) y Mesolítico ibérico (Muge, Asturiense, La Braña).
  - [x] Jōmon.
  - [x] Edad de Piedra Tardía africana.
  - [x] Arte levantino y esquemático ibérico.
- [x] **P10-E · Neolítico y domesticación por focos** (0.78.0, 12 páginas)
  - [x] Revolución neolítica (sustituye `neolithic-transition`).
  - [x] Creciente Fértil y Çatalhöyük.
  - [x] China, Mesoamérica, Andes y Amazonía.
  - [x] Sahara y Sahel; Nueva Guinea y Asia meridional.
  - [x] Neolítico europeo e ibérico.
  - [x] Genética de la expansión neolítica.
  - [x] Animales domésticos.
- [x] **P10-F · Megalitismo** (0.78.0, 6 páginas): síntesis, Stonehenge, Carnac y Bretaña, megalitismo ibérico (Antequera), Malta, Newgrange.
- [x] **P10-G · Primeros metales** (29/11/2026, 6 páginas; entra en 0.79.0)
  - [x] Orígenes de la metalurgia.
  - [x] Calcolítico europeo: Varna, Cucuteni-Trypillia, Ötzi.
  - [x] Calcolítico ibérico: Los Millares, Zambujal, Valencina.
  - [x] Campaniforme.
  - [x] Bronce antiguo: El Argar, Únětice, Wessex.
  - [x] Yamnaya e indoeuropeos.
- [x] **P10-H · Culturas del mapa** (0.79.0): 112 fichas que agrupan las 503 `CULTURE-*` por familias afines, en «Prehistoria reciente › Culturas del mapa», subdividido en 10 bloques. Cada ficha trata todas sus culturas con su enlace ⌖ a la mancha del mapa.
  - [x] Agrupación en familias (112) y bloques en el índice.
  - [x] H1 · Prehistoria de Eurasia y África (9) y Antigüedad de Eurasia (12).
  - [x] H2 · Pueblos medievales de Eurasia (18).
  - [x] H3 · África (9) y Asia meridional y sudeste asiático (10).
  - [x] H4 · Asia oriental y Siberia (6) y Oceanía y Ártico (5).
  - [x] H5 · Norteamérica (28).
  - [x] H6 · Mesoamérica y Caribe (7) y Sudamérica (8).
- [x] **Entregas:**
  - 0.76.0: P10-0 y P10-A ✅ (28/11/2026).
  - 0.77.0: P10-B, P10-C y P10-D ✅ (28/11/2026).
  - 0.78.0: P10-E y P10-F ✅ (29/11/2026).
  - 0.79.0: P10-G y P10-H ✅ (6/12/2026); P10 cerrada: 169 páginas, ≈ 824.000 palabras.

---

## 5. Bloque 4 · Historia: estructura común de P11–P21

Cada fase histórica entrega para su intervalo:

1. **Anales (se escriben todos juntos en P24, no en cada fase):** una página «El mundo en *año*» por cada año, con política, guerras, economía, sociedad, religión, ciencia, cultura, clima y catástrofes, desglosado por regiones. Ruta: `enciclopedia/contextos/anales/<siglo>/<año>.md`, id `anales-<año>`, tipo `contexto`.
2. **Contextos:** panoramas de década, siglo y época por regiones (Europa, Mediterráneo, Oriente Próximo, África, Asia meridional, Asia oriental, América y Oceanía).
3. **Entidades:** imperios, reinos y estados del mapa del intervalo, enlazados a sus claves de `Países/`.
4. **Personas:** biografías de dirigentes y de figuras imprescindibles, nombradas por QID de Wikidata.
5. **Eventos y obras:** guerras, batallas, revoluciones, pandemias, tratados y monumentos.

**Infraestructura previa a P11** (dentro de P11-0):
- [ ] Enlace desde las fichas de país del mapa (dirigente, entidad) a su página.
- [x] Desplegable «Historia» en el índice, con portada y subdesplegables por regiones (0.80.0).

### P11 · 3500–1200 a. C. ✅ (0.80.0–0.85.0 · 147 páginas, ≈ 624.000 palabras)

**Decisión aplicada (6/12/2026, propuesta sin objeción del propietario):** los anales «año a año» del 3000 al 1201 a. C. suman 1.800 páginas; con la norma de 1.500 palabras son 2,7 millones de palabras, inabarcables y en gran parte vacías (casi ningún año de esa época tiene hechos fechados). Propuesta: en P11 la página automática «El mundo en *año*» (ya existe: dirigentes y entidades activos, unidad cronológica) se enriquece con el **panorama de su siglo**, y se escriben **18 panoramas de siglo** y **4 de época**; los anales anuales con prosa propia empiezan donde haya hechos fechados año a año (época clásica, P13 en adelante).

- [x] **P11-0 · Infraestructura de historia** (código, 0.80.0)
  - [x] Desplegable «Historia» en el índice, con portada y subdesplegables por región (Mesopotamia, Egipto, Levante y Anatolia, Egeo, Indo e Irán, China, Europa, América, África) y por tipo (entidades, personas, eventos, obras).
  - [x] Componente de panorama por fecha: «El mundo en *año*» muestra el panorama del siglo y de la época que lo contienen.
  - [x] Enlaces ⌖ a las entidades políticas del mapa (claves de `Países/`), validados por el compilador como los de culturas (`identityKey` o `entityCode` de `public/data/early-modern*.geojson`; el mapa viaja al año, se centra en la entidad y abre su ficha).
  - [x] Plantilla de ficha de entidad, persona y evento (cabecera, ficha lateral, sucesiones con el componente existente).
- [x] **P11-A · Mesopotamia** (0.80.0, 24 páginas y portada, ≈ 91.000 palabras): Uruk y la escritura cuneiforme, ciudades sumerias (Ur, Lagash, Kish, Nippur), Dinástico Arcaico, Acad (Sargón, Naram-Sin), Gutis, Ur III (Ur-Nammu, Shulgi), Isin-Larsa, Babilonia (Hammurabi y su código), Asiria antigua (Kanesh), Mitanni, Kasitas; obras (zigurat de Ur, Epopeya de Gilgamesh).
- [x] **P11-B · Egipto** (0.81.0, 30 páginas, ≈ 139.000 palabras): Predinástico y unificación (Narmer), Dinástico Temprano, Imperio Antiguo (Zoser, Keops, pirámides de Guiza), Primer Periodo Intermedio, Imperio Medio (Amenemhat I, Sesostris I y III), hicsos, Imperio Nuevo (Ahmosis, Hatshepsut, Tutmosis III, Amenhotep III, Akenatón y Amarna, Tutankamón, Ramsés II, Kadesh), Nubia y Kerma.
- [x] **P11-C · Levante, Anatolia y Egeo** (0.82.0, 22 páginas; Mari ya estaba en Mesopotamia): Ebla, Mari, Ugarit, ciudades cananeas, hititas (Hattusa, Suppiluliuma, tratado de Kadesh), Troya, Creta minoica (Cnosos, Lineal A, erupción de Tera), micénicos (Lineal B, Micenas, Pilos).
- [x] **P11-D · Indo, Irán y Asia central** (0.82.0, 11 páginas): civilización del Indo (Harappa, Mohenjo-Daro, Lothal, escritura), Elam, Jiroft, complejo Bactria-Margiana, llegada indoaria.
- [x] **P11-E · China** (0.83.0, 8 páginas): Longshan tardío, Erlitou y la cuestión Xia, Shang (Zhengzhou, Anyang, huesos oraculares, bronces, Fu Hao), Sanxingdui.
- [x] **P11-F · Europa y Mediterráneo occidental** (0.83.0, 11 páginas, 5 de ellas de la península ibérica): Edad del Bronce europea (Únětice, túmulos, campos de urnas inicial), El Argar y el Bronce ibérico, Nuragas, Wessex, disco de Nebra (enlazando a P10-G sin repetir).
- [x] **P11-G · América, África y Asia oriental insular** (0.83.0, 10 páginas): Caral y el Formativo andino, olmecas tempranos, Kerma, Nok temprano y el Sahel, Austronesia.
- [x] **P11-H · Grandes procesos y eventos** (0.84.0, 8 páginas en «Historia › Grandes procesos»: escritura, Estado y ciudad, cronología absoluta, rueda, carro y caballo, bronce y estaño, diplomacia, clima y sociedades, colapso del Bronce Final): invención de la escritura, la rueda y el carro, el bronce y el comercio del estaño, el colapso del Bronce Final y los Pueblos del Mar, cronología absoluta (cronologías media, alta y baja).
- [x] **P11-I · Panoramas** (0.85.0, 22 páginas, ≈ 65.000 palabras; se muestran solos en «El mundo en *año*»): 4 de época (Uruk y la urbanización; III milenio; II milenio inicial; Bronce Final) y 18 de siglo, «El mundo en el siglo XXX a. C.» … «siglo XIII a. C.», por regiones.
- [x] **Entregas:** 0.80.0 (P11-0 + A) ✅, 0.81.0 (B) ✅, 0.82.0 (C + D) ✅, 0.83.0 (E + F + G) ✅, 0.84.0 (H) ✅, 0.85.0 (I y cierre) ✅.

### P12 · 1200–500 a. C. ✅ (0.86.0–0.92.0 · 86 páginas, ≈ 382.000 palabras)

- [x] P12-A · Imperio neoasirio, Neobabilonia (Nabucodonosor II), Urartu, Elam (0.86.0, 13 páginas, ≈ 50.000 palabras; incluye Asiria 1200–911, Babilonia 1155–626 y los medos).
- [x] P12-B · Fenicia, Cartago arcaica, Israel y Judá, filisteos (0.87.0, 11 páginas, ≈ 46.500 palabras; incluye arameos y Damasco, Chipre, Amón, Moab y Edom, y el exilio en Babilonia).
- [x] P12-C · Grecia oscura y arcaica, colonización, Etruria, Roma de los reyes, Tartessos e iberos (0.88.0, 24 páginas, ≈ 110.000 palabras: Grecia 8, Italia y Europa 8, península ibérica 8).
- [x] P12-D · Persia aqueménida (Ciro, Cambises, Darío), Lidia y Media (0.89.0, 6 páginas: Frigia, Lidia, Ciro, Cambises y Darío, Persépolis, Zoroastro; los medos ya estaban en P12-A).
- [x] P12-E · Zhou, Primaveras y Otoños; India védica y los mahajanapadas; Kush (dinastía XXV) (0.89.0, 12 páginas: Egipto y Kush 5, China 4, India 3; incluye Confucio, Lao-Tse, Buda y Mahavira).
- [x] P12-F · Olmecas y Chavín (0.90.0, 7 páginas: La Venta, Chavín, mayas preclásicos, zapotecos; Nok y el hierro africano, Saba y Arabia, Polinesia occidental).
- [x] P12-G · Grandes procesos y panoramas (0.92.0, 13 páginas: difusión del hierro, alfabeto y escrituras, imperios universales, era axial; 2 panoramas de época y 7 de siglo, XII–VI a. C.). Sin anales anuales (decisión por defecto, como en P11).
- [x] P12-H · Personas: Homero, Zoroastro, Buda, Confucio, Lao-Tse y Solón, tratados en sus páginas regionales (P12-C a E).

### P13 · 500 a. C.–1 d. C. ✅ (0.93.0–0.99.0 · 128 páginas, ≈ 625.000 palabras)

- [x] P13-A · Guerras Médicas, Atenas clásica, Esparta, Guerra del Peloponeso (0.93.0, 18 páginas: síntesis de la Grecia clásica, Guerras Médicas, Atenas de Pericles, democracia, Partenón, Esparta clásica, Peloponeso, Heródoto y Tucídides, siglo IV, sofistas y Sócrates, Platón, Aristóteles, ciencia y medicina, teatro, arte, santuarios y Sicilia clásica).
- [x] P13-B · Macedonia, Alejandro Magno, reinos helenísticos y diádocos (0.94.0, 23 páginas: síntesis, Filipo II, Alejandro y sus campañas, diádocos, Macedonia antigónida y ligas, Egipto persa y ptolemaico, piedra de Rosetta, Cleopatra, Alejandría y su Biblioteca, seléucidas, Judea helenística, Pérgamo y Anatolia, grecobactrianos; Euclides, Arquímedes, astronomía, medicina y técnica, filosofía, arte, literatura, sociedad y economía).
- [x] P13-C · Roma e Hispania (43 páginas).
  - [x] Roma (0.95.0, 27 páginas, región nueva «Roma» en el índice): síntesis e instituciones, conquista de Italia y del Mediterráneo, ejército, sociedad y economía; Cartago, las tres guerras púnicas, Aníbal y Escipión; Gracos, Mario y Sila, Espartaco, Pompeyo y Cicerón, Galias, César, fin de la República; Augusto y su Roma, literatura, religión, ciudad, ciencia y derecho; galos y germanos.
  - [x] Hispania (0.96.0, 16 páginas): síntesis de la Iberia prerromana, íberos clásicos y su arte, escrituras paleohispánicas, celtíberos, vetones y vacceos, pueblos del norte, Ampurias, Baleares y Ebusus; Bárcidas, conquista, Viriato, Numancia, Sertorio, guerras cántabras, Hispania republicana y de Augusto.
- [x] P13-D · Maurya (Chandragupta, Ashoka), Reinos Combatientes, Qin Shi Huang, Han occidental (0.97.0, 24 páginas: India 7, China 12, Asia oriental 3, estepa y sacas, orígenes de la Ruta de la Seda).
- [x] P13-E · Partia, Nabatea, Meroe, Axum temprano; América preclásica (0.98.0, 13 páginas: Partia, Carras, Armenia y el Cáucaso, nabateos, Judea de Herodes, reinos de Arabia; Meroe, Axum, Numidia y Mauritania; mayas del Preclásico tardío, Monte Albán y Teotihuacán, Paracas y Nazca, Adena y Hopewell).
- [x] P13-F · Panoramas del 500 al 1 a. C. (0.99.0, 7 páginas: 2 de época —mundo clásico; mundo helenístico y romano— y 5 de siglo, V–I a. C., con tablas de fechas casi año a año para P24).
- [x] P13-G · Personas y obras: (Pericles, Sócrates, Platón, Aristóteles y el Partenón ya hechos en P13-A; Alejandro, Arquímedes, Cleopatra y la piedra de Rosetta, en P13-B; Aníbal, Escipión, César y Augusto, en P13-C; Ashoka, Qin Shi Huang, Sima Qian, la Gran Muralla y los guerreros de terracota, en P13-D). Sin pendientes propios: se cierra con P13-F.

### P14 · 1–600 ✅ (0.100.0–0.106.0 · 98 páginas, ≈ 520.000 palabras)

- [x] P14-A · Alto Imperio romano (Julio-Claudios, Flavios, Antoninos: Tiberio, Trajano, Adriano, Marco Aurelio).
  - [x] 1.ª parte (0.100.0, 14 páginas): síntesis del Alto Imperio, los emperadores de Tiberio a Alejandro Severo, Pompeya y Herculano, guerras judías, ejército y fronteras, peste antonina; complemento de P13: Persia de Jerjes a Darío III y Yehud persa.
  - [x] 2.ª parte (0.101.0, 14 páginas): Hispania altoimperial (síntesis, economía, ciudades, cultura y religión), Galia, Britania y Germania, África y Egipto, el Oriente romano; ciudad de Roma, sociedad y economía, literatura, ciencia, religiones, Jesús de Nazaret y los primeros cristianos.
- [x] P14-B · Crisis del siglo III, Diocleciano, Constantino, cristianismo, caída de Occidente (0.102.0, 14 páginas: síntesis del Imperio tardío, crisis del siglo III, Zenobia, tetrarquía, Constantino, Juliano y Adrianópolis, de Teodosio al fin de Occidente, Hispania tardorromana; cristianismo de los siglos III a V, Padres de la Iglesia, Agustín, monacato, sociedad y economía, cultura y arte).
- [x] P14-C · Pueblos germánicos y reinos sucesores (0.103.0, 13 páginas: síntesis de las migraciones, godos, hunos, vándalos, reino suevo, visigodos de Tolosa, Hispania visigoda del siglo VI; francos, ostrogodos, Britania posromana, Irlanda y pictos, burgundios, alamanes y otros, eslavos, ávaros y lombardos).
- [x] P14-D · Han oriental, Tres Reinos, Jin, dinastías del Norte y del Sur; Kushán; Gupta (0.104.0, 14 páginas: China 6, con el budismo y el daoísmo y la cultura y la ciencia; kushanes, Gupta y su cultura, hunos iranios, la Ruta de la Seda del I al VI, Corea de los Tres Reinos, el Japón de los kofun, Funan, Champa y el sudeste asiático).
- [x] P14-E · Sasánidas, Axum, reinos árabes preislámicos (0.105.0, 7 páginas: Partia final, sasánidas, religión y cultura sasánida, Armenia y el Cáucaso, Axum, Nubia, Arabia preislámica).
- [x] P14-F · Teotihuacán, maya clásico temprano, Moche, Nazca (0.105.0, 8 páginas: Teotihuacán, mayas del Clásico temprano, escritura y calendario mayas, Monte Albán, occidente y Golfo, moche, Nazca, Lima, Recuay y Tiwanaku, Norteamérica; África subsahariana y Oceanía).
- [x] P14-G · Justiniano y la plaga de Justiniano (0.106.0, 6 páginas: Imperio de Oriente 395–602, Justiniano y Teodora, sus guerras, el *Corpus iuris* y Santa Sofía, la plaga, el enfriamiento de 536).
- [x] P14-H · Panoramas del 1 al 600 (0.106.0, 8 páginas: 2 de época —los grandes imperios; la Antigüedad tardía— y 6 de siglo, I–VI, con tablas de 45–52 fechas para P24).

### P15 · 600–1000 ✅ (0.107.0–0.113.0 · 84 páginas, ≈ 472.000 palabras)

- [x] P15-A · Mahoma, califato ortodoxo, omeyas, Al-Ándalus, abasíes.
  - [x] 1.ª parte (0.107.0, 13 páginas, región nueva «Mundo islámico»): síntesis 600–1000, última guerra entre Roma y Persia, Mahoma, el Corán, califas y conquistas, omeyas, abasíes, religión y derecho, ciencia, sociedad y economía, arte, Magreb y Egipto, Irán y Asia central.
  - [x] 2.ª parte (0.108.0, 11 páginas): reino visigodo del siglo VII, Isidoro y la cultura visigoda, arqueología y sociedad, la conquista de 711, el emirato, el califato, Almanzor y la fitna, Córdoba y Medina Azahara, sociedad y economía, cultura y ciencia, judíos y mozárabes.
- [x] P15-B · Bizancio medio, búlgaros, Rus de Kiev (0.109.0, 11 páginas, región nueva «Bizancio»: síntesis 602–1025, siglo VII, iconoclasia, dinastía macedonia, sociedad y cultura; eslavos de los siglos VII a X, primer imperio búlgaro, jázaros, Cirilo, Metodio y la Gran Moravia, magiares y pechenegos, orígenes de la Rus).
- [x] P15-C · Carolingios y Carlomagno, vikingos, reinos cristianos peninsulares (0.110.0, 14 páginas: síntesis de Europa occidental, merovingios y carolingios, Carlomagno y su imperio, Otones, Inglaterra anglosajona, vikingos y Atlántico norte; reinos cristianos 711–1035, Asturias, León, Castilla, Pamplona y Aragón, condados catalanes, sociedad y arte).
- [x] P15-D · Sui y Tang, Silla, Nara y Heian, Tíbet, imperios de las estepas (0.111.0, 14 páginas: Sui y Tang, Wu Zetian, Xuanzong y An Lushan, cultura Tang, Cinco Dinastías y comienzo de los Song; Silla, Balhae y Goryeo; Asuka, Nara y Heian; túrquicos, uigures y kitán; Tíbet; India y su cultura; sudeste asiático; rutas de Asia; Oceanía).
- [x] P15-E · Ghana, Swahili, Kanem; maya clásico tardío, Tiahuanaco y Wari (0.112.0, 16 páginas: síntesis de África, Ghana, Gao y las rutas del Sahara, Kanem, Igbo-Ukwu, costa suajili, Etiopía, Nubia cristiana; mayas del Clásico tardío, Palenque, Copán y las cortes, Clásico terminal y Chichén Itzá, Epiclásico, Wari, Tiwanaku, costa norte, Andes del norte, Amazonia y Caribe, Norteamérica).
- [x] P15-F · Panoramas del 600 al 1000 (0.113.0, 5 páginas: 1 de época —los califatos y los Tang— y 4 de siglo, VII–X, con tablas de más de 60 fechas para P24).

### P16 · 1000–1450 ✅ (0.114.0–0.126.0 · 224 páginas, ≈ 746.000 palabras)

- [x] P16-A, 1.ª parte · Cruzadas, Sacro Imperio, papado, Francia e Inglaterra (0.114.0, 16 páginas: síntesis de Europa occidental 1000–1450; las Cruzadas, la primera, los Estados latinos de Oriente, las órdenes militares, Saladino y la tercera, la cuarta y el Imperio latino, las del siglo XIII; reforma gregoriana e investiduras, monarquía papal y herejías, Aviñón y el Cisma; Sacro Imperio 1024–1250 y 1250–1450; Francia de los Capetos; Inglaterra 1066–1216 y 1216–1450).
- [x] P16-A, 2.ª parte · Italia, Bizancio, Europa central, del este y del norte, sociedad y cultura (0.115.0, 19 páginas: normandos y reino de Sicilia, comunas y señorías, Florencia, Venecia y Génova; Bizancio 1025–1204 y 1204–1453; Balcanes, Hungría, Polonia y Lituania, Bohemia, la Rus, Escandinavia; campesinos, ciudades y comercio, universidades y escolástica, románico y gótico, literatura, mujeres, judíos).
- [x] P16-B, 1.ª parte · Península ibérica: al-Ándalus, León y Castilla (0.116.0, 12 páginas: síntesis 1031–1450; taifas, almorávides, almohades, Granada nazarí, la Alhambra, ciencia y letras de al-Ándalus; León y Castilla 1037–1157, el Cid, Castilla y León 1157–1252, Alfonso X, Castilla 1284–1454).
- [x] P16-B, 2.ª parte · Península ibérica: Corona de Aragón, Navarra, Portugal, sociedad y cultura (0.117.0, 13 páginas: Aragón y Barcelona 1035–1213, Jaime I, Corona de Aragón 1276–1410 y 1410–1458; Navarra 1035–1450; Portugal 1096–1325 y 1325–1450; repoblación, concejos, Mesta y Cortes; mudéjares; Sefarad; Camino de Santiago; literatura; arte).
- [x] P16-C · Imperio mongol, Yuan, Ilkanato, Horda de Oro, Timur (0.118.0, 16 páginas: síntesis 1206–1450; la vida en la estepa, Gengis Kan, las conquistas, el imperio unido 1227–1260; Yuan, su cultura, las flotas contra Japón y el sudeste asiático; Ilkanato y su cultura; Horda de Oro; Chagatai, Kaidu y el Mogolistán; los viajeros; Timur, los timúridas hasta 1450; Mongolia 1368–1455).
- [x] P16-D, 1.ª parte · China, Japón y Corea (0.119.0, 12 páginas: Song del Norte, economía y ciudades, ciencia y técnica, cultura; Liao, Xia y Jin; Song del Sur; Ming 1368–1450 y Zheng He; Kamakura, cultura medieval y Muromachi; Goryeo y Joseon).
- [x] P16-D, 2.ª parte · Sudeste asiático, India y Sri Lanka (0.120.0, 17 páginas: Angkor y su ciudad, Bagan, los tai, Đại Việt y Champa, Java, los estrechos; reinos del norte de la India, gaznavíes y guríes, sultanato de Delhi en dos páginas y su cultura; sur de la India, Vijayanagara y bahmaníes, religión y ciencia; Sri Lanka; síntesis de Asia 1000–1450).
- [x] P16-E · África al sur del Sahara (0.121.0, 15 páginas: síntesis 1000–1450; el Sahel entre Ghana y Malí, el imperio de Malí, Mansa Musa, la vida en Malí, Ife y Benín, Kanem-Borno y los hausa; Mapungubwe, Gran Zimbabue, costa suajili, África central y Grandes Lagos; zagwe y Lalibela, Etiopía salomónica, sultanatos del Cuerno, Nubia).
- [x] P16-F · Peste Negra, Guerra de los Cien Años (0.122.0, 18 páginas: síntesis de la crisis del siglo XIV; Gran Hambruna de 1315, Peste Negra, sus testigos, la peste en el islam y Bizancio, lo que cambió después; revueltas 1300–1450 y arte macabro; Guerra de los Cien Años en general, 1337–1360, 1360–1413, Azincourt y Troyes, Juana de Arco, 1431–1453; Francia de los Valois, Borgoña y Flandes, los ejércitos, vivir en guerra).
- [x] P16-G · América 1000–1450 (0.123.0, 28 páginas: síntesis de América; toltecas, Mayapán, mayas del altiplano, mixtecos y zapotecos, purépechas, costa del Golfo, cuenca de México, mexicas, vida en Tenochtitlan, dioses y códices; Chimor, costa central y sur del Perú, señoríos de la sierra, Andes septentrionales, incas tempranos; muiscas y taironas, istmo, Amazonia, cono sur, Caribe; Cahokia, misisipianos, Chaco y Mesa Verde, hohokam y Paquimé, bosques y llanuras, costa del Pacífico, thule).
- [x] P16-H, 1.ª parte · Oriente Próximo islámico y Magreb, 1000–1450 (0.124.0, 28 páginas: síntesis del mundo islámico; selyúcidas, Alamut, karajánidas y Corasmia, Rum, turcomanos, otomanos hasta 1402 y hasta 1451, Bagdad, fatimíes, zenguíes y ayubíes, mamelucos en dos páginas, El Cairo y Damasco, Arabia, Yemen; ziríes y hammadíes, meriníes, háfsidas, ziyánidas; Ibn Battuta, Ibn Jaldún; ciencia, medicina y técnica, religión y saber, literatura, arte, sociedad).
- [x] P16-H, 2.ª parte · Cáucaso, Himalaya y Oceanía, 1000–1450 (0.125.0, 24 páginas: Armenia y Georgia 600–1020, Ani, Armenia 1045–1450, Cilicia, Georgia en tres páginas, Trebisonda; Guge y Ladakh, el Tíbet 1000–1240 y 1240–1450 y su cultura, Nepal; síntesis de Oceanía, navegación, Tonga–Samoa–Fiyi, Polinesia oriental, Hawái, Rapa Nui, Aotearoa, Micronesia, Nan Madol, Melanesia y Nueva Guinea, Australia).
- [x] P16-I · Panoramas de época y de siglo, 1000–1450 (0.126.0, 6 páginas: 1 de época —los mongoles y las ciudades— y 5 de siglo, XI–XV, con tablas de más de 60 fechas para P24; el siglo XV va entero, hasta 1500).

### P17 · 1450–1650 🟡 (~260); posible división

- [x] P17-A, 1.ª parte · Caída de Constantinopla e Imperio otomano 1451–1650 (0.127.0, 14 páginas: síntesis; la caída de Constantinopla, Estambul 1453–1520; Mehmed II, Bayaceto II y Cem, Selim I, Solimán, 1566–1650; Skanderbeg, Valaquia y Moldavia, Hungría 1526–1606, los mamelucos 1450–1517, el Mediterráneo 1500–1574, Crimea 1441–1650).
- [x] P17-A, 2.ª parte · El Imperio otomano por dentro (0.128.0, 11 páginas: gobierno, ley y *timar*; ejército y jenízaros; el harén; minorías; sociedad, gremios y café; Sinan; artes y letras; ciencia y geógrafos; Egipto y Siria 1517–1650; Argel, Túnez y Trípoli 1516–1650; Arabia, el Yemen y el Índico 1517–1650).
- [x] P17-B, 1.ª parte · La península ibérica 1450–1521 y Portugal hasta 1557 (0.129.0, 14 páginas: síntesis 1450–1650; Enrique IV, Corona de Aragón 1458–1479, Navarra 1450–1530; Reyes Católicos, guerra de Granada, Inquisición, expulsión de los judíos, Canarias, el Gran Capitán, Juana, Fernando y Cisneros; Portugal 1438–1495 y 1495–1557; letras y arte 1450–1520).
- [x] P17-B, 2.ª parte · Carlos V, Felipe II y la unión con Portugal (0.130.0, 12 páginas: Carlos V, Comunidades y Germanías, guerras con Francia; Felipe II, consejos y hacienda, economía y plata, moriscos, tercios; Países Bajos 1555–1609, la Armada, Antonio Pérez y Aragón, Portugal 1557–1581).
- [x] P17-B, 3.ª parte · De Felipe III a la crisis de 1640, y el Siglo de Oro (0.131.0, 16 páginas: Felipe III y Lerma, Felipe IV y Olivares, guerras de 1621–1659, Cataluña 1640–1652, Portugal 1581–1668, Italia española; Cervantes, letras, teatro, Velázquez, pintura y escultura, El Escorial y arquitectura, música; mística y religión, Salamanca y ciencia, sociedad).
- [ ] P17-C · Colón, exploraciones, conquista de México y Perú, intercambio colombino.
- [ ] P17-D · Renacimiento, Reforma y Contrarreforma, Guerra de los Treinta Años.
- [ ] P17-E · Ming, Japón Sengoku y Tokugawa, Mogoles (Babur, Akbar), Safávidas.
- [ ] P17-F · Songhai, Kongo, trata atlántica.
- [ ] P17-G · Panoramas de época y de los siglos XVI y XVII (el XV se hizo en P16-I y habrá que contrastarlo con las páginas de P17; los anales anuales pasan a P24).

### P18 · 1650–1789 ⬜ (~220)

- [ ] P18-A · Luis XIV y el absolutismo, Revolución Gloriosa, Guerra de Sucesión española.
- [ ] P18-B · Rusia de Pedro I y Catalina II, Prusia, Austria.
- [ ] P18-C · Ilustración, revolución científica (Newton).
- [ ] P18-D · Guerra de los Siete Años; independencia de EE. UU.
- [ ] P18-E · Qing (Kangxi, Qianlong), Mogoles tardíos, Japón Edo.
- [ ] P18-F · América colonial, Oceanía (Cook).
- [ ] P18-G · Panoramas de época y de siglo, 1650–1789 (los anales anuales pasan a P24).

### P19 · 1789–1914 ⬜ (~280); posible división

- [ ] P19-A · Revolución francesa, Napoleón, Congreso de Viena.
- [ ] P19-B · Independencias americanas y repúblicas.
- [ ] P19-C · Revolución industrial y movimientos sociales.
- [ ] P19-D · Unificaciones de Italia y Alemania; Imperio austrohúngaro.
- [ ] P19-E · Restauración Meiji; China Qing tardía (guerras del Opio, Taiping).
- [ ] P19-F · Imperialismo y reparto de África; India británica.
- [ ] P19-G · España del siglo XIX.
- [ ] P19-H · Panoramas de época y de siglo, 1789–1914 (los anales anuales pasan a P24).

### P20 · 1914–1945 ⬜ (~260)

- [ ] P20-A · Primera Guerra Mundial (frentes, batallas, tratados).
- [ ] P20-B · Revolución rusa y URSS; gripe de 1918.
- [ ] P20-C · Entreguerras: crisis de 1929, fascismos, Guerra Civil española.
- [ ] P20-D · Segunda Guerra Mundial, año a año y por frentes; Holocausto.
- [ ] P20-E · Asia: China republicana, Japón imperial, guerra del Pacífico.
- [ ] P20-F · Panoramas de época y de siglo, 1914–1945 (los anales anuales pasan a P24).

### P21 · 1945–2026 ⬜ (~300); posible división

- [ ] P21-A · Guerra Fría, bloques, OTAN y Pacto de Varsovia.
- [ ] P21-B · Descolonización de Asia y África.
- [ ] P21-C · China maoísta y reformas; Corea, Vietnam.
- [ ] P21-D · Carrera espacial (Luna 1969).
- [ ] P21-E · Fin de la URSS; Europa (UE); España de la Transición.
- [ ] P21-F · Globalización, siglo XXI, conflictos y crisis hasta 2026.
- [ ] P21-G · Panoramas de época y de siglo, 1945–2026 (los anales anuales pasan a P24).

---

## 6. Bloque 5 · Cobertura total, temas y cierre

### P22 · Cobertura completa de dirigentes y entidades ⬜

- [ ] P22-A · Generador de fichas B/C de dirigentes (12.606) desde Wikidata: fechas, cargos, predecesor y sucesor, dinastía, con resumen redactado.
- [ ] P22-B · Fichas de entidades políticas (≈ 3.995 en `Países/`) sin monografía.
- [ ] P22-C · Fichas de yacimientos (`ARCH-*`, 792) sin página propia.
- [ ] P22-D · Comprobación de que ningún nombre de una ficha del mapa queda sin página.

### P23 · Temas transversales ⬜ (~80)

- [ ] Pandemias a lo largo de la historia.
- [ ] Religiones del mundo.
- [ ] Escritura y alfabetos.
- [ ] Ciencia y técnica.
- [ ] Comercio y rutas (Ruta de la Seda, especias).
- [ ] Exploraciones.
- [ ] Maravillas del mundo.
- [ ] Demografía mundial, con gráfico.
- [ ] Formas de gobierno.
- [ ] Clima histórico (Óptimo medieval, Pequeña Edad de Hielo).

### P24 · Anales: «El mundo en *año*» ⬜ (2.526 páginas, 500 a. C.–2026)

Decisión del propietario (21/12/2026): los anales anuales se hacen todos seguidos, después de los temas y antes de la revisión final. Así cada año enlaza monografías que ya existen, y todos comparten plantilla, criterio y tono. Donde un año antiguo tenga pocos hechos fechados, la página lo dice y se apoya en el panorama de su siglo.

- [ ] P24-0 · Plantilla, compilador y borradores a partir de los datos (dirigentes activos, entidades del mapa y hechos fechados de las páginas de la enciclopedia).
- [ ] P24-A · 500–1 a. C. (500).
- [ ] P24-B · 1–600.
- [ ] P24-C · 601–1000.
- [ ] P24-D · 1001–1450.
- [ ] P24-E · 1451–1650.
- [ ] P24-F · 1651–1789.
- [ ] P24-G · 1790–1914.
- [ ] P24-H · 1915–1945.
- [ ] P24-I · 1946–2026.

### P25 · Revisión integral y cierre ⬜

- [ ] Auditoría de enlaces, repeticiones, fechas y fuentes, incluida la revisión de las dudas factuales anotadas en `agentes.md` §90–98.
- [ ] Rendimiento (tamaño del índice, carga diferida) y accesibilidad (teclado, lectores de pantalla, móvil).
- [ ] Documentación completa y versión mayor 1.0.0.

---

## 7. Fases opcionales

- [ ] **PX1 · Fichas de país simplificadas:** nombre, bandera, dirigentes enlazados, capital y datos clave; lo técnico pasa a la enciclopedia.
- [ ] **PX2 · Idiomas**
  - [x] 1.ª parte (0.66.0): carpeta `i18n/`, cargador, detección de idioma y comprobador de claves.
  - [ ] 2.ª parte: textos de los datos (nombres de países, unidades y fichas), selector de idioma y traducción de la interfaz a ca, en, fr, de, pt e it.
  - [ ] 3.ª parte: zh, ja, hi, ru y ar (con escritura de derecha a izquierda).
  - [ ] 4.ª parte: traducción por niveles de la enciclopedia, empezando por portadas y fichas.

---

## 8. Deuda y mejoras anotadas

- [ ] Revisar las dudas factuales que listan los agentes en `agentes.md` (P08 y P09), como cifras de estudios 2024–2026 sin DOI y algunas edades y medidas.
- [ ] Unificar la fecha del montaje del Megatherium de Madrid entre la ficha y la página de fósiles.
- [ ] Imagen de Jebel Irhoud en *Homo sapiens*: buscar una de más resolución.
- [ ] Imágenes más específicas para las industrias de transición (Châtelperroniense).
- [ ] Imagen de la recolectora de miel de la Araña para el arte levantino (la de Commons es GPL).
- [ ] Imagen más grande de arpones Saqqaq en la página del Ártico.
