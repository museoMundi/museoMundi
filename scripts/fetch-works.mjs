// Descarga obras de dominio público, verifica su licencia y genera versiones optimizadas.
// Uso: pnpm works            (solo descarga lo que falta)
//      pnpm works --force    (vuelve a descargar todo)
//
// Entrada: content/works.source.json  (qué obras, y textos en ES/EN que sobrescriben a la API)
// Salida:  public/works/<slug>-<ancho>.webp  +  src/content/works.json (metadatos para la web)

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "content/works.source.json");
const OUT_DIR = path.join(ROOT, "public/works");
const OUT_JSON = path.join(ROOT, "src/content/works.json");
const WIDTHS = [640, 1280, 2000];
const UA = "MuseoMundi-build-script/0.1";
const force = process.argv.includes("--force");

async function get(url) {
  // Wikimedia limita las descargas seguidas (429): se espera y se reintenta, cada vez un poco más.
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA, "AIC-User-Agent": UA } });
    if (res.ok) return res;
    if (res.status !== 429 || attempt >= 5) throw new Error(`${res.status} ${url}`);
    const wait = Number(res.headers.get("retry-after")) * 1000 || 4000 * 2 ** attempt;
    console.log(`  … ${res.status}, reintento en ${Math.round(wait / 1000)} s`);
    await new Promise((r) => setTimeout(r, wait));
  }
}

/** Normaliza cada museo a un mismo formato. Lanza si la obra no es de dominio público. */
async function resolveWork(w) {
  if (w.source === "met") {
    const o = await (await get(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${w.id}`)).json();
    if (!o.isPublicDomain) throw new Error(`${w.slug}: no es de dominio público según The Met`);
    const imageUrl = w.imageIndex != null ? o.additionalImages?.[w.imageIndex] : o.primaryImage;
    if (!imageUrl) throw new Error(`${w.slug}: The Met no ofrece imagen`);
    return {
      imageUrl,
      artist: o.artistDisplayName || null,
      date: o.objectDate,
      medium: o.medium,
      museum: "The Met",
      url: o.objectURL,
      license: "CC0",
    };
  }
  if (w.source === "aic") {
    const fields = "id,artist_title,date_display,medium_display,is_public_domain,image_id";
    const { data: a } = await (await get(`https://api.artic.edu/api/v1/artworks/${w.id}?fields=${fields}`)).json();
    if (!a.is_public_domain) throw new Error(`${w.slug}: no es de dominio público según el AIC`);
    if (!a.image_id) throw new Error(`${w.slug}: el AIC no ofrece imagen`);
    return {
      // 1686 px por defecto; una obra puede pedir más (iiifWidth) cuando hace falta verla de cerca (la lupa).
      imageUrl: `https://www.artic.edu/iiif/2/${a.image_id}/full/${w.iiifWidth ?? 1686},/0/default.jpg`,
      artist: a.artist_title || null,
      date: a.date_display,
      medium: a.medium_display,
      museum: "Art Institute of Chicago",
      url: `https://www.artic.edu/artworks/${a.id}`,
      license: "CC0",
    };
  }
  if (w.source === "commons") {
    // Fotografías de Wikimedia Commons: solo dominio público o CC0 (sin obligaciones de licencia).
    const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(`File:${w.id}`)}&prop=imageinfo&iiprop=url|extmetadata&iiextmetadatafilter=LicenseShortName|Artist`;
    const page = Object.values((await (await get(api)).json()).query.pages)[0];
    const info = page.imageinfo?.[0];
    if (!info) throw new Error(`${w.slug}: no existe en Wikimedia Commons`);
    const license = info.extmetadata.LicenseShortName?.value ?? "";
    if (!/^(public domain|cc0)/i.test(license)) throw new Error(`${w.slug}: licencia «${license}», se aceptan solo dominio público o CC0`);
    const photographer = (info.extmetadata.Artist?.value ?? "").replace(/<[^>]+>/g, "").trim();
    return {
      imageUrl: info.url,
      artist: null,
      date: null,
      medium: null,
      museum: "Wikimedia Commons",
      url: info.descriptionurl,
      license: /cc0/i.test(license) ? "CC0" : "Dominio público",
      photographer,
    };
  }
  throw new Error(`${w.slug}: fuente desconocida «${w.source}»`);
}

const toHex = ({ r, g, b }) => "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");
const exists = (p) => fs.stat(p).then(() => true, () => false);

async function download(w) {
  const meta = await resolveWork(w);
  console.log(`↓ ${w.slug} — ${meta.artist ?? "anónimo"}, ${meta.date} · ${meta.museum}`);
  const original = Buffer.from(await (await get(meta.imageUrl)).arrayBuffer());
  let img = sharp(original, { limitInputPixels: false }).rotate();
  // trim: [izquierda, arriba, derecha, abajo] en fracciones, para quitar el marco o el fondo de una foto.
  if (w.trim) {
    const m = await img.metadata();
    const [l, t, r, b] = w.trim;
    const region = { left: Math.round(m.width * l), top: Math.round(m.height * t), width: Math.round(m.width * (1 - l - r)), height: Math.round(m.height * (1 - t - b)) };
    img = sharp(await img.extract(region).toBuffer(), { limitInputPixels: false });
  }
  const { width, height } = await img.metadata();
  const { dominant } = await img.clone().resize(64).stats();

  const sizes = [];
  // Las imágenes a sangre (hero, láminas) llevan además un tamaño grande para pantallas retina.
  for (const target of w.large ? [...WIDTHS, 2800] : WIDTHS) {
    const wpx = Math.min(target, width);
    if (sizes.some((s) => s.width === wpx)) continue;
    const file = `works/${w.slug}-${wpx}.webp`;
    const info = await img.clone().resize({ width: wpx }).webp({ quality: 80 }).toFile(path.join(ROOT, "public", file));
    sizes.push({ src: `/${file}`, width: info.width, height: info.height });
  }
  const { imageUrl: _omit, ...rest } = meta; void _omit;
  return { ...rest, color: toHex(dominant), ratio: +(width / height).toFixed(4), sizes };
}

async function main() {
  const list = JSON.parse(await fs.readFile(SOURCE, "utf8"));
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(OUT_JSON), { recursive: true });

  let previous = {};
  try { previous = JSON.parse(await fs.readFile(OUT_JSON, "utf8")); } catch {}

  const out = {};
  for (const w of list) {
    let raw = previous[w.slug]?.raw;
    const cached = raw && (await Promise.all(raw.sizes.map((s) => exists(path.join(ROOT, "public", s.src))))).every(Boolean);
    if (cached && !force) console.log(`· ${w.slug} (ya descargada)`);
    else raw = await download(w);

    // Lo que se muestra: los textos del archivo fuente mandan sobre los de la API.
    out[w.slug] = {
      slug: w.slug,
      title: w.title,
      artist: w.artist ?? { es: raw.artist, en: raw.artist },
      date: w.date ?? { es: raw.date, en: raw.date },
      museum: w.museum ?? raw.museum,
      ...(raw.photographer ? { photographer: raw.photographer } : {}),
      url: raw.url,
      license: raw.license,
      color: raw.color,
      ratio: raw.ratio,
      focus: w.focus ?? "50% 50%",
      sizes: raw.sizes,
      raw,
    };
  }

  await fs.writeFile(OUT_JSON, JSON.stringify(out, null, 2) + "\n");
  console.log(`\n${Object.keys(out).length} obras → src/content/works.json`);
}

main().catch((e) => { console.error("✗", e.message); process.exit(1); });
