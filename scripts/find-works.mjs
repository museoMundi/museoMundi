// Busca obras candidatas de dominio público en The Met, el Art Institute of Chicago y Wikimedia Commons.
// Solo lista resultados: no descarga nada ni toca el proyecto. Para añadir una obra, copia su id a
// content/works.source.json y ejecuta `pnpm works` (ver docs/03-obras-e-imagenes.md).
//
// Uso:
//   pnpm works:find met "Hokusai wave"            [--dept 6]   (departamentos: 10 Egipto, 13 Grecia y Roma,
//                                                          11 Pintura europea, 7 Cloisters, 6 Asia…)
//   pnpm works:find aic "Kandinsky"
//   pnpm works:find commons "Lascaux replica"       (solo dominio público o CC0, y de al menos 1400 px)
//
// Las APIs limitan las peticiones seguidas: el script espera entre consultas y reintenta si recibe un bloqueo.

const UA = "MuseoMundi-build-script/0.1";
const H = { headers: { "User-Agent": UA, "AIC-User-Agent": UA } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const [source, query, ...rest] = process.argv.slice(2);
const flag = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : def;
};
const limit = Number(flag("limit", 12));

async function json(url) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, H);
    const text = await res.text();
    if (res.ok && (text.startsWith("{") || text.startsWith("["))) return JSON.parse(text);
    // The Met devuelve una página HTML de bloqueo (Incapsula) cuando se pregunta demasiado rápido.
    const delay = 4000 * 2 ** attempt;
    console.error(`  … bloqueo o error (${res.status}), reintento en ${delay / 1000} s`);
    await wait(delay);
  }
  throw new Error(`Sin respuesta válida: ${url}`);
}

async function met() {
  const dept = flag("dept");
  const url = `https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&limit=40&q=${encodeURIComponent(query)}${dept ? `&departmentId=${dept}` : ""}`;
  const { total, objectIDs = [] } = await json(url);
  console.log(`The Met · ${total} resultados para «${query}» (se muestran los de dominio público con imagen)\n`);
  let n = 0;
  for (const id of objectIDs) {
    if (n >= limit) break;
    await wait(400);
    const o = await json(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
    if (!o.isPublicDomain || !o.primaryImage) continue;
    n++;
    console.log(`  ${id}  ${o.title.slice(0, 70)}`);
    console.log(`         ${o.artistDisplayName || o.culture || "anónimo"} · ${o.objectDate} · ${o.department}`);
    console.log(`         ${o.primaryImageSmall}\n`);
  }
}

async function aic() {
  const fields = "id,title,artist_title,date_display,image_id,classification_title";
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(query)}&query[term][is_public_domain]=true&fields=${fields}&limit=${limit}`;
  const { data } = await json(url);
  console.log(`Art Institute of Chicago · dominio público para «${query}»\n`);
  for (const d of data.filter((d) => d.image_id)) {
    console.log(`  ${d.id}  ${d.title.slice(0, 70)}`);
    console.log(`         ${d.artist_title ?? "anónimo"} · ${d.date_display} · ${d.classification_title}`);
    console.log(`         https://www.artic.edu/iiif/2/${d.image_id}/full/400,/0/default.jpg\n`);
  }
}

async function commons() {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=40&gsrsearch=${encodeURIComponent(query)}&prop=imageinfo&iiprop=size|url|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&iiurlwidth=400`;
  const j = await json(url);
  const pages = Object.values(j.query?.pages ?? {});
  const ok = pages.filter((p) => {
    const i = p.imageinfo?.[0];
    return i && /^(public domain|cc0)/i.test(i.extmetadata.LicenseShortName?.value ?? "") && i.width >= 1400;
  });
  console.log(`Wikimedia Commons · ${ok.length} archivos de dominio público o CC0 (≥ 1400 px) para «${query}»\n`);
  for (const p of ok.slice(0, limit)) {
    const i = p.imageinfo[0];
    console.log(`  ${p.title.replace(/^File:/, "")}`);
    console.log(`         ${i.width}×${i.height} · ${i.extmetadata.LicenseShortName.value} · ${(i.extmetadata.Artist?.value ?? "").replace(/<[^>]+>/g, "").trim().slice(0, 60)}`);
    console.log(`         ${i.thumburl}\n`);
  }
}

const run = { met, aic, commons }[source];
if (!run || !query) {
  console.log('Uso: pnpm works:find <met|aic|commons> "<búsqueda>" [--dept N] [--limit N]');
  process.exit(1);
}
run().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
