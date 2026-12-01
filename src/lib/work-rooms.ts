import { readFileSync } from "node:fs";
import { join } from "node:path";
import data from "@/content/works.json";
import { movements, type Movement } from "@/content/movements";
import { artists } from "@/content/artists";
import { artnouveau } from "@/content/capsules/artnouveau";
import { barroco } from "@/content/capsules/barroco";
import { bauhaus } from "@/content/capsules/bauhaus";
import { bizantino } from "@/content/capsules/bizantino";
import { islamico } from "@/content/capsules/islamico";
import { cubismo } from "@/content/capsules/cubismo";
import { dada } from "@/content/capsules/dada";
import { egipto } from "@/content/capsules/egipto";
import { olmecamaya } from "@/content/capsules/olmecamaya";
import { mesopotamia } from "@/content/capsules/mesopotamia";
import { expresionismo } from "@/content/capsules/expresionismo";
import { fauvismo } from "@/content/capsules/fauvismo";
import { futurismo } from "@/content/capsules/futurismo";
import { gotico } from "@/content/capsules/gotico";
import { grecia } from "@/content/capsules/grecia";
import { haystacks, impresionismo } from "@/content/capsules/impresionismo";
import { manierismo } from "@/content/capsules/manierismo";
import { neoclasicismo } from "@/content/capsules/neoclasicismo";
import { postimpresionismo } from "@/content/capsules/postimpresionismo";
import { realismo } from "@/content/capsules/realismo";
import { renacimiento } from "@/content/capsules/renacimiento";
import { rococo } from "@/content/capsules/rococo";
import { roma } from "@/content/capsules/roma";
import { romanico } from "@/content/capsules/romanico";
import { romanticismo } from "@/content/capsules/romanticismo";
import { rupestre } from "@/content/capsules/rupestre";
import { simbolismo } from "@/content/capsules/simbolismo";
import { surrealismo } from "@/content/capsules/surrealismo";
import { ukiyoe } from "@/content/capsules/ukiyoe";

/**
 * En qué salas cuelga cada obra. No hay que mantenerlo a mano: recorre el contenido de cada cápsula y recoge
 * los textos que coinciden con un slug de works.json (más la obra emblema de cada movimiento).
 * El orden de las obras es el del museo: sala a sala en orden cronológico y, dentro de la sala, en el orden en que
 * aparecen al recorrerla.
 */
const capsules: Record<string, unknown> = {
  rupestre, mesopotamia, egipto, olmecamaya, grecia, roma, bizantino, islamico, romanico, gotico, renacimiento, manierismo, barroco, ukiyoe, rococo,
  neoclasicismo, romanticismo, realismo, simbolismo, postimpresionismo, artnouveau, fauvismo,
  expresionismo, cubismo, futurismo, dada, surrealismo, bauhaus,
  // El Impresionismo guarda sus almiares aparte del resto del contenido.
  impresionismo: [impresionismo, haystacks],
};

const slugs = new Set(Object.keys(data));

function collect(value: unknown, out: string[]) {
  if (typeof value === "string") {
    if (slugs.has(value) && !out.includes(value)) out.push(value);
  } else if (Array.isArray(value)) {
    for (const v of value) collect(v, out);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) collect(v, out);
  }
}

const rooms = [...movements].sort((a, b) => a.start - b.start);

/**
 * Algunas obras no están en el contenido sino en el componente de la sala (galerías, laboratorios) o en su pie.
 * Se leen del código fuente en la compilación: el registro de salas dice qué componente y qué obra de pie tiene cada una.
 */
function fromSource(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  try {
    const root = process.cwd();
    const registry = readFileSync(join(root, "src/app/[lang]/movements/[slug]/page.tsx"), "utf8");
    const line = /^\s*(\w+): \{ load: \(\) => import\("@\/components\/capsule\/(\w+)"\).*?work: "([\w-]+)"/gm;
    for (const [, id, file, footer] of registry.matchAll(line)) {
      const source = readFileSync(join(root, "src/components/capsule", `${file}.tsx`), "utf8");
      const found = [...source.matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]).filter((s) => slugs.has(s));
      out[id] = [...found, footer].filter((s) => slugs.has(s));
    }
  } catch {
    // Sin acceso al código (no debería pasar en la compilación): quedan solo las obras del contenido.
  }
  return out;
}
const sourced = fromSource();

/** Obras de cada sala, en orden de aparición. */
export const worksByRoom: Record<string, string[]> = Object.fromEntries(
  rooms.map((m) => {
    const list: string[] = [];
    if (m.work) list.push(m.work);
    collect(capsules[m.id], list);
    collect(sourced[m.id] ?? [], list);
    return [m.id, list];
  }),
);

/** Todas las obras en el orden del museo; las que no cuelgan en ninguna sala van al final. */
/** Salas donde cuelga una obra, en orden cronológico. */
export function roomsOf(slug: string): Movement[] {
  return rooms.filter((m) => worksByRoom[m.id].includes(slug));
}

/** Artista del catálogo al que pertenece la obra, si lo hay. */
export function artistOf(slug: string) {
  return artists.find((a) => a.works.includes(slug));
}

/**
 * Año aproximado de una obra a partir de su fecha escrita en español («c. 1640», «1597», «hace unos 15 000 años»,
 * «copia de 1924; original c. 1396–1347 a. C.»). Negativo = antes de Cristo. NaN si no se puede leer.
 */
function yearOf(date: string): number {
  const text = date.includes("original") ? date.slice(date.indexOf("original")) : date;
  const ago = text.match(/hace (?:unos |más de |\+)?([\d\s ]+) años/);
  if (ago) return -Number(ago[1].replace(/[\s ]/g, ""));
  const n = text.match(/\d{2,4}/);
  if (!n) return NaN;
  return /a\.\s?C\./.test(text) ? -Number(n[0]) : Number(n[0]);
}

const works = data as unknown as Record<string, { date: { es: string } }>;

/**
 * La sala propia de una obra: la de su época, aunque otras salas la cuelguen como comparación
 * («lo que había antes», «lo que vino después»). Se decide por el movimiento de su artista; si no hay artista en el
 * catálogo, por la fecha (la sala más reciente, entre las que la cuelgan, que ya había empezado ese año).
 */
export function homeOf(slug: string): Movement | undefined {
  const own = roomsOf(slug);
  if (!own.length) return undefined;
  const artist = artistOf(slug);
  const byArtist = artist && own.find((m) => m.id === artist.movement);
  if (byArtist) return byArtist;
  const year = yearOf(works[slug]?.date.es ?? "");
  if (!Number.isNaN(year)) {
    const begun = own.filter((m) => m.start <= year);
    if (begun.length) return begun[begun.length - 1];
  }
  return own[0];
}

/** Obras propias de una sala (de su época), en el orden en que aparecen al recorrerla. */
export function worksOfRoom(id: string): string[] {
  return worksByRoom[id].filter((s) => homeOf(s)?.id === id);
}

/** Todas las obras en el orden del museo: sala a sala por su época; las que no cuelgan en ninguna, al final. */
export const workOrder: string[] = (() => {
  const seen: string[] = [];
  for (const m of rooms) for (const s of worksOfRoom(m.id)) if (!seen.includes(s)) seen.push(s);
  for (const s of slugs) if (!seen.includes(s)) seen.push(s);
  return seen;
})();
