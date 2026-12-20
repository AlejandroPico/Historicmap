import{compareDates}from'../src/dates.ts';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import{gunzipSync}from'node:zlib';
const root = new URL('../public/data/',import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json',root),'utf8'));
if(!manifest.entries.some(e=>e.file==='territorial-administrations.json'))throw Error('Missing territorial administration provenance');
for(const required of ['history.topojson','ww2.geojson','territorial-overlays.geojson','cities.geojson','profiles.json','early-modern.geojson','historical-control.geojson','spanish-civil-war.geojson','identities.json','affiliations.json','historical-context.json','historical-supplements.geojson','recent-control.geojson'])if(!manifest.entries.some(e=>e.file===required))throw Error(`Missing ${required}`);
for (const entry of manifest.entries) {
  const bytes = await readFile(new URL(entry.file,root));
  if (createHash('sha256').update(bytes).digest('hex') !== entry.sha256) throw new Error(`Checksum mismatch ${entry.file}`);
  for(const [input,expected] of Object.entries(entry.inputSha256??{}))if(createHash('sha256').update(await readFile(new URL(input,root))).digest('hex')!==expected)throw Error(`Stale prepared input ${entry.file}: ${input}`);
  const data = JSON.parse(entry.file.endsWith('.gz')?gunzipSync(bytes):bytes);
  if(entry.format==='human-knowledge'){
    if(data.articles.length!==entry.records||new Set(data.articles.map(a=>a.id)).size!==entry.records)throw Error('Invalid human articles');
    for(const a of data.articles)if(a.sections.length<3||!a.sourceIds.length||a.sourceIds.some(id=>!data.sources[id]))throw Error('Unreferenced human article '+a.id);
    for(const m of data.images){const b=await readFile(new URL('../public/'+m.file,import.meta.url));if(createHash('sha256').update(b).digest('hex')!==m.sha256||b.length!==m.bytes||!m.license||!m.licenseUrl||!m.canonicalFile)throw Error('Invalid human media '+m.file);}
  }
  else if(entry.format==='ice-core-co2'){
    const original=await readFile(new URL('../'+data.originalFile,import.meta.url));
    if(createHash('sha256').update(original).digest('hex')!==data.originalSha256||data.rows.length!==entry.records||data.referenceEpoch!==1950||data.rows.some((r,i)=>!Number.isFinite(r.ageBP)||r.co2ppm<=0||r.sigmaPpm<0||i>0&&r.ageBP<data.rows[i-1].ageBP))throw Error('Invalid ice-core CO2');
  }
  else if(entry.format==='quaternary-ice-synthesis-index'){
    if(data.samples.length!==entry.records||data.samples.some(s=>s.youngestKa>=s.oldestKa||!manifest.entries.some(e=>e.file===s.file)||s.uncertaintyFiles.length!==2||s.uncertaintyFiles.some(f=>!manifest.entries.some(e=>e.file===f))))throw Error('Invalid older ice windows');
  }
  else if(entry.format==='dated-ice-hypothesis-gzip'){
    if(data.type!=='FeatureCollection'||data.features.length!==1||data.features[0].geometry.type!=='MultiPolygon'||!['best','minimum','maximum'].includes(data.features[0].properties.variant)||!data.features[0].properties.canonicalFile)throw Error('Invalid older ice hypothesis');
  }
  else if(entry.format==='dated-human-evidence'){
    if(data.features.length!==entry.records||data.features.some(f=>f.geometry.type!=='Point'||!f.properties.canonicalFile||!f.properties.taxon||!f.properties.dateBasis||f.properties.start>f.properties.end))throw Error('Invalid human evidence');
  }
  else if(entry.format==='human-range-geometries'){
    if(data.features.length!==entry.features||data.features.some(f=>!f.properties.canonicalFile||!f.properties.source||f.properties.start>f.properties.end||f.properties.kind!=='human-range'))throw Error('Invalid human distributions');
  }
  else if(entry.format==='human-lineage-catalogue'){
    if(data.taxa.length!==entry.records||data.taxa.some(t=>!t.source||!t.canonicalFile||t.oldestKa<t.youngestKa||!t.classification)||!data.policy.noAutomaticWar)throw Error('Invalid lineage catalogue');
  }
  else if(entry.format==='sea-level-stack'){
    const r=data.shelfRaster,png=await readFile(new URL(r.file,root));
    if(data.rows.length!==entry.records||data.rows.some((row,i)=>row[0]!==i||!(row[1]<=0))||createHash('sha256').update(png).digest('hex')!==r.sha256||png.readUInt32BE(16)!==r.width||png.readUInt32BE(20)!==r.height)throw Error('Invalid sea level stack or shelf raster');
  }
  else if(entry.format==='ice-automatic-policy'){
    if(data.samples.length!==entry.records||!data.thresholdKm2||data.samples.some(s=>s.autoVisible!==(s.excessAreaKm2>=data.thresholdKm2)))throw Error('Invalid automatic ice policy');
  }
  else if(entry.format==='benthic-isotope-context'){
    if(data.rows.length!==entry.records||!data.source||data.rows.some(r=>!Number.isFinite(r.ageKa)||!Number.isFinite(r.delta18O)))throw Error('Invalid climate proxy');
  }
  else if(entry.format==='dated-human-evidence-index'){if(data.records!==entry.records||data.start!==-100000||data.end!==Math.max(...JSON.parse(await readFile(new URL('human-evidence.geojson',root),'utf8')).features.map(f=>f.properties.end))||!data.sites)throw Error('Invalid human evidence index');}
  else if(entry.format==='ice-margin-model-index'){
    if(data.referenceEpoch!==1950||data.temporalStepYears!==2500||data.consultationStart!==-78051||data.samples.length!==entry.records||data.samples.at(-1).ageBP!==80000)throw Error('Invalid ice model index');
    for(const r of data.samples)if(!manifest.entries.some(e=>e.file===r.file&&e.ageBP===r.ageBP))throw Error('Unregistered ice margin');
  }
  else if(entry.format==='dated-ice-margin-model'){
    if(data.type!=='FeatureCollection'||data.features.length!==4||data.features.some(f=>f.geometry.type!=='MultiPolygon'||f.properties.ageBP!==entry.ageBP||!f.properties.canonicalFile||!f.properties.originalSha256))throw Error('Invalid model margins');
  }
  else if(entry.format==='dated-cultural-regions'){
    if(data.type!=='FeatureCollection'||data.features.length!==entry.features)throw Error('Invalid cultural regions');const ids=new Set();
    for(const f of data.features){const p=f.properties;if(ids.has(f.id)||!p.contextKey||!p.ownerKey||p.start>p.end||!p.dateBasis||!p.sourceYear||!p.spatialUncertainty||!p.temporalUncertainty||!p.references.length||!p.canonicalFile||!['cultural-region','polity-reference'].includes(p.kind))throw Error('Invalid cultural evidence '+f.id);ids.add(f.id);}
  }
  else if(entry.format==='cultural-coverage-index'){if(data.records.length!==entry.records||!data.windows.length||!data.reviewedThrough)throw Error('Invalid cultural coverage index');}
  else if (entry.format==='unquantized-topology') {if(data.type!=='Topology'||data.objects.countries.geometries.length!==entry.records)throw Error(`Invalid ${entry.file}`);}
  else if(entry.format==='dated-control-partitions'){
    if(data.format!==entry.format||Object.keys(data.years).join(',')!=='1940,1941,1942,1943,1944')throw Error('Invalid wartime partition coverage');
    for(const [year,p] of Object.entries(data.years)){
      const ids=new Set();
      for(const f of p.territories.features){if(f.id===undefined||ids.has(f.id)||!f.properties.identityKey||f.properties.uid||!['Polygon','MultiPolygon'].includes(f.geometry.type))throw Error('Invalid partition territory '+year);ids.add(f.id);}
      for(const f of p.occupations.features)if(!f.properties.controller||!f.properties.occupiedKey||!f.properties.occupiedColor)throw Error('Invalid final-owner hatching '+year);
    }
  }
  else if(entry.format==='dated-government-forms'){
    if(data.records.length!==entry.records||data.taxonomy.length!==entry.categories||!data.referenceDate)throw Error('Invalid governance catalogue');
    const tags=new Map(data.taxonomy.map(t=>[t.id,t]));if(tags.size!==data.taxonomy.length)throw Error('Duplicate government tag');
    const visit=(id,chain=[])=>{if(!tags.has(id)||chain.includes(id))throw Error('Invalid government hierarchy '+id);for(const p of tags.get(id).parents)visit(p,[...chain,id]);};
    for(const id of tags.keys())visit(id);
    for(const r of data.records)if(!r.keys.length||r.start>r.end||!r.source||r.tags.some(t=>!tags.has(t)))throw Error('Invalid government record');
  }
  else if(entry.format==='dated-regime-observations'){
    if(Object.keys(data.series).length!==entry.countries||!data.citation||!data.license||!data.source)throw Error('Missing regime provenance');let count=0;
    for(const runs of Object.values(data.series)){let last=-Infinity;for(const [a,b,v] of runs){if(a> b||a<=last||a<data.startYear||b>data.endYear||![0,1,2,3].includes(v))throw Error('Invalid regime interval');last=b;count++;}}
    if(count!==entry.records)throw Error('Regime interval count mismatch');
  }
  else if(entry.format==='dated-urban-references'){
    if(data.records.length!==entry.records||!data.referenceDate)throw Error('Invalid urban catalogue');const ids=new Set();
    for(const r of data.records){if(ids.has(r.id)||!r.keys.length||r.start>r.end||!r.source||!r.role||r.coordinates.length!==2||r.coordinates.some(n=>!Number.isFinite(n)))throw Error('Invalid urban reference '+r.id);ids.add(r.id);}
  }
  else if(entry.format==='country-indicator-series'){if(!data.countries.USA?.series.population?.length)throw Error('Missing country indicators');}
  else if(entry.format==='dated-entity-resolution'){
    if(data.format!==entry.format||data.records.length!==entry.records||!data.referenceDate||![[-3400,-3001],[-3000,-2601],[-2600,-2201],[-2200,-2001],[-2000,-1601],[-1600,-1201],[-1200,-1001],[-1000,-601],[-600,-301],[-300,-201],[-200,-101],[-100,-1],[1,99],[100,199],[200,299],[300,399],[400,499],[500,599],[600,699],[700,799],[800,899],[900,999],[1000,1099],[1100,1199],[1200,1299],[1300,1399],[1400,1499],[1500,1599],[1600,1699],[1700,1799],[1800,1819],[1820,1839],[1840,1859],[1860,1879],[1880,1899]].some(([a,b])=>data.coverageStart===a&&data.coverageEnd===b))throw Error('Invalid dated entity resolution');
    for(const r of data.records)if(!r.names.length||!r.key||!r.source||!r.label||r.start<data.coverageStart||r.end>data.coverageEnd||r.start>r.end)throw Error('Invalid dated identity rule');
  }
  else if(entry.format==='dated-portrait-series'){
    if(!data.referenceDate||data.records.length!==entry.records)throw Error('Invalid dated portrait series');
    for(const r of data.records)if(!r.person||r.start>r.end||!r.source||!r.media.file||!r.dateLabel)throw Error('Invalid portrait interval');
  }
  else if(entry.format==='source-component-index'){
    if(!data.referenceDate||data.records.length!==entry.records)throw Error('Invalid source component index');
    const source=JSON.parse(await readFile(new URL('early-modern.geojson',root)));
    for(const r of data.records){const f=source.features.find(f=>f.id===r.sourceFeatureId),polys=f?.geometry.type==='Polygon'?[f.geometry.coordinates]:f?.geometry.coordinates;if(!polys||r.sourceComponentIndexes.some(i=>!polys[i]))throw Error('Missing source island component');}
  }
  else if(entry.format==='dated-political-identities'){if(Object.keys(data.countries).length!==entry.countries||Object.values(data.countries).reduce((n,c)=>n+c.leaders.length,0)!==entry.records||!data.retrieved)throw Error('Invalid dated identities');}
  else if(entry.format==='country-workspace-indicators'){
    if(Object.keys(data.indicators).length!==entry.indicators||Object.keys(data.countries).length!==entry.countries||!data.referenceDate)throw Error('Invalid country workspace indicators');
    let count=0;
    for(const [key,m] of Object.entries(data.indicators))if(!m.source||!m.license||!m.unit||!m.description||!['economy','society','defense'].includes(m.section))throw Error(`Missing indicator provenance ${key}`);
    for(const [code,series] of Object.entries(data.countries))for(const [key,values] of Object.entries(series)){
      const seen=new Set();for(const [year,value] of values){if(!data.indicators[key]||!Number.isInteger(year)||year<1960||year>Number(data.referenceDate.slice(0,4))||seen.has(year)||!Number.isFinite(value)||(value<0&&!data.indicators[key].allowNegative))throw Error(`Invalid observation ${code}:${key}:${year}`);seen.add(year);count++;}
    }
    if(count!==entry.records)throw Error('Indicator record count mismatch');
  }
  else if(entry.format==='country-workspace-history'){
    if(data.records.length!==entry.records||data.relations.length!==entry.relations||!data.referenceDate)throw Error('Invalid country workspace history');
    const ids=new Set();for(const r of [...data.records,...data.relations]){if(!r.id||ids.has(r.id)||!r.source||!r.sourceLabel)throw Error('Invalid country history provenance');ids.add(r.id);}
    for(const r of data.records)if(!r.keys.length||!r.start||(r.end&&compareDates(r.end,r.start)<=0))throw Error(`Invalid institutional interval ${r.id}`);
    for(const r of data.relations)if(!r.date||!r.from.key||!r.to.key||!Number.isInteger(r.from.year)||!Number.isInteger(r.to.year))throw Error(`Invalid entity relation ${r.id}`);
  }
  else if(entry.format==='dated-territorial-administrations'){
    if(!data.referenceDate||data.records.length!==entry.records)throw Error('Invalid territorial administrations');
    const ids=new Set();for(const r of data.records){if(ids.has(r.id)||!r.admin||!r.source||!r.note||!r.label||!r.names.length||!r.start||(r.end&&compareDates(r.start,r.end)>=0))throw Error('Invalid territorial administration '+r.id);ids.add(r.id);}
  }
  else if(entry.format==='dated-political-influence'){
    if(data.records.length!==entry.records||!data.referenceDate)throw Error('Invalid political influence catalogue');
    const ids=new Set();
    for(const r of data.records){
      if(ids.has(r.id)||!r.keys.length||!r.power||!r.source||!r.note||compareDates(r.start,r.end)>=0)throw Error(`Invalid political relationship ${r.id}`);
      ids.add(r.id);
      for(const other of data.records)if(r.id!==other.id&&r.keys.some(k=>other.keys.includes(k))&&compareDates(r.start,other.end)<0&&compareDates(other.start,r.end)<0)throw Error(`Ambiguous political relationships ${r.id}/${other.id}`);
    }
  }
  else if(entry.format==='dated-organizations'){
    if(data.organizations.length!==entry.organizations||!data.referenceDate)throw Error('Invalid organization catalogue');
    for(const o of data.organizations){if(!o.formed||!o.source||!o.label)throw Error(`Missing organization provenance ${o.id}`);for(const m of o.memberships)if(!m.code||!m.source||!m.start||(m.end&&compareDates(m.end,m.start)<=0))throw Error(`Invalid membership ${o.id}:${m.code}`);}
  }
  else if(entry.format==='dated-historical-context'){
    if(data.events.length!==entry.records||!data.referenceDate)throw Error('Invalid historical contexts');
    for(const e of data.events)if(!e.id||!e.source||!e.text||!e.start||!e.countries.length||(e.end&&compareDates(e.end,e.start)<=0))throw Error(`Invalid event ${e.id}`);
  }
  else if(entry.format==='entity-display-labels'){
    if(data.format!==entry.format||data.language!=='es'||Object.keys(data.labels??{}).length!==entry.records||Object.keys(data.owners??{}).length!==entry.records)throw Error('Invalid Spanish display label catalogue');
    const sources=new Map();
    for(const[from,to]of Object.entries(data.labels)){
      const owner=data.owners[from];if(!from.trim()||typeof to!=='string'||!to.trim()||!/^Países\/[^/]+\/rotulos\.json$/.test(owner??''))throw Error(`Invalid label ownership ${from}`);
      if(!sources.has(owner))sources.set(owner,JSON.parse(await readFile(new URL('../'+owner,import.meta.url),'utf8')));
      const canonical=sources.get(owner);if(canonical.language!=='es'||!canonical.key||!canonical.source||canonical.labels[from]!==to)throw Error(`Stale entity-owned label ${from}`);
    }
  }
  else if (data.type !== 'FeatureCollection' || data.features.length !== entry.features) throw new Error(`Invalid ${entry.file}`);
  if (!entry.license || !entry.url || !entry.version) throw new Error(`Missing provenance ${entry.file}`);
}
const fontsRoot=new URL('../public/fonts/',import.meta.url);
const fonts=JSON.parse(await readFile(new URL('manifest.json',fontsRoot)));
for(const entry of fonts.entries){const bytes=await readFile(new URL(entry.file,fontsRoot));if(createHash('sha256').update(bytes).digest('hex')!==entry.sha256)throw Error(`Invalid glyphs ${entry.file}`);}
const media=JSON.parse(await readFile(new URL('../public/media/manifest.json',import.meta.url)));
const files=new Set();
for(const m of media.entries){
 if(!/^media\/[a-z0-9-]+\.(svg|png|jpg|webp|gif)$/.test(m.file)||!m.license||!m.url)throw Error(`Incomplete media provenance ${m.file}`);
 if(m.license.includes('ND')&&(m.display!=='full-frame'||!m.licenseUrl||!m.attributionRequired))throw Error(`No-derivatives image requires full-frame display and license ${m.file}`);
 const bytes=await readFile(new URL('../public/'+m.file,import.meta.url));
 if(createHash('sha256').update(bytes).digest('hex')!==m.sha256||bytes.length!==m.bytes)throw Error(`Invalid media ${m.file}`);
 files.add(m.file);
}
const identities=JSON.parse(await readFile(new URL('identities.json',root)));
const portraits=JSON.parse(await readFile(new URL('portrait-series.json',root)));
for(const r of portraits.records)if(!files.has(r.media.file))throw Error('Unregistered dated portrait '+r.media.file);
for(const [key,country] of Object.entries(identities.countries)){
 for(const f of [...country.flags,...country.symbolReferences??[]]){if(compareDates(f.start,f.end)>0||!files.has(f.media.file)||f.media.referenceOnly&&!f.media.evidenceDate)throw Error(`Invalid symbol interval or image ${key}: ${f.start}/${f.end} ${f.media.file}`);}
 for(const l of country.leaders){if(compareDates(l.start,l.end)>0||!l.name||!l.role||!l.source||(l.portrait&&!files.has(l.portrait.file)))throw Error('Invalid leadership interval or image');}
}
console.log(`Verified ${manifest.entries.length} data resources, ${fonts.entries.length} glyph ranges and ${files.size} licensed media with SHA-256.`);
