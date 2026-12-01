import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import { hasLocale, href, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { movementBySlug, movements } from "@/content/movements";
import { Footer, type FooterMark } from "@/components/Footer";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import { barroco } from "@/content/capsules/barroco";
import { postimpresionismo } from "@/content/capsules/postimpresionismo";
import { impresionismo } from "@/content/capsules/impresionismo";
import { renacimiento } from "@/content/capsules/renacimiento";
import { bauhaus } from "@/content/capsules/bauhaus";
import { rupestre } from "@/content/capsules/rupestre";
import { egipto } from "@/content/capsules/egipto";
import { olmecamaya } from "@/content/capsules/olmecamaya";
import { mesopotamia } from "@/content/capsules/mesopotamia";
import { grecia } from "@/content/capsules/grecia";
import { roma } from "@/content/capsules/roma";
import { gotico } from "@/content/capsules/gotico";
import { rococo } from "@/content/capsules/rococo";
import { neoclasicismo } from "@/content/capsules/neoclasicismo";
import { romanticismo } from "@/content/capsules/romanticismo";
import { realismo } from "@/content/capsules/realismo";
import { simbolismo } from "@/content/capsules/simbolismo";
import { bizantino } from "@/content/capsules/bizantino";
import { islamico } from "@/content/capsules/islamico";
import { romanico } from "@/content/capsules/romanico";
import { manierismo } from "@/content/capsules/manierismo";
import { ukiyoe } from "@/content/capsules/ukiyoe";
import { artnouveau } from "@/content/capsules/artnouveau";
import { fauvismo } from "@/content/capsules/fauvismo";
import { expresionismo } from "@/content/capsules/expresionismo";
import { cubismo } from "@/content/capsules/cubismo";
import { futurismo } from "@/content/capsules/futurismo";
import { dada } from "@/content/capsules/dada";
import { surrealismo } from "@/content/capsules/surrealismo";
import "@/styles/capsule.css";
import "@/styles/surrealismo.css";
import "@/styles/dada.css";
import "@/styles/futurismo.css";
import "@/styles/cubismo.css";
import "@/styles/expresionismo.css";
import "@/styles/fauvismo.css";
import "@/styles/artnouveau.css";
import "@/styles/ukiyoe.css";
import "@/styles/manierismo.css";
import "@/styles/romanico.css";
import "@/styles/islamico.css";
import "@/styles/bizantino.css";
import "@/styles/simbolismo.css";
import "@/styles/realismo.css";
import "@/styles/romanticismo.css";
import "@/styles/neoclasicismo.css";
import "@/styles/rococo.css";
import "@/styles/gotico.css";
import "@/styles/roma.css";
import "@/styles/grecia.css";
import "@/styles/egipto.css";
import "@/styles/olmecamaya.css";
import "@/styles/mesopotamia.css";
import "@/styles/rupestre.css";
import "@/styles/bauhaus.css";
import "@/styles/renacimiento.css";
import "@/styles/impresionismo.css";

/**
 * Cápsulas escritas, por id de movimiento. Una sala abierta sin cápsula aún responde 404.
 * Cada sala se importa solo cuando se visita (import dinámico): así una página no arrastra el código
 * ni los laboratorios de las otras 25, y el servidor de desarrollo compila y guarda en memoria mucho menos.
 * El CSS de las salas sigue importándose arriba, todo junto, para no cambiar el orden de la cascada.
 */
const capsules: Record<string, { load: () => Promise<ComponentType<{ lang: Locale }>>; line: Record<Locale, string>; footer: FooterMark }> = {
  rupestre: { load: () => import("@/components/capsule/CaveCapsule").then((m) => m.CaveCapsule), line: rupestre.hero.line, footer: { work: "chauvet-caballos", focus: "50% 40%" } },
  mesopotamia: { load: () => import("@/components/capsule/MesopotamiaCapsule").then((m) => m.MesopotamiaCapsule), line: mesopotamia.hero.line, footer: { work: "meso-leon", focus: "50% 50%" } },
  egipto: { load: () => import("@/components/capsule/EgyptCapsule").then((m) => m.EgyptCapsule), line: egipto.hero.line, footer: { work: "nakht-banquete", focus: "50% 40%" } },
  olmecamaya: { load: () => import("@/components/capsule/OlmecMayaCapsule").then((m) => m.OlmecMayaCapsule), line: olmecamaya.hero.line, footer: { work: "maya-plato-chahk", focus: "50% 50%" } },
  grecia: { load: () => import("@/components/capsule/GreeceCapsule").then((m) => m.GreeceCapsule), line: grecia.hero.line, footer: { work: "eros-dormido", focus: "55% 55%" } },
  roma: { load: () => import("@/components/capsule/RomeCapsule").then((m) => m.RomeCapsule), line: roma.hero.line, footer: { work: "mosaico-romano", focus: "50% 50%" } },
  bizantino: { load: () => import("@/components/capsule/ByzantineCapsule").then((m) => m.ByzantineCapsule), line: bizantino.hero.line, footer: { work: "bizantino-pavo", focus: "50% 50%" } },
  islamico: { load: () => import("@/components/capsule/IslamicCapsule").then((m) => m.IslamicCapsule), line: islamico.hero.line, footer: { work: "islam-iznik-flores", focus: "50% 50%" } },
  romanico: { load: () => import("@/components/capsule/RomanesqueCapsule").then((m) => m.RomanesqueCapsule), line: romanico.hero.line, footer: { work: "bayeux-banquete", focus: "50% 50%" } },
  gotico: { load: () => import("@/components/capsule/GothicCapsule").then((m) => m.GothicCapsule), line: gotico.hero.line, footer: { work: "giotto-adoracion", focus: "50% 45%" } },
  renacimiento: { load: () => import("@/components/capsule/RenaissanceCapsule").then((m) => m.RenaissanceCapsule), line: renacimiento.hero.line, footer: { work: "ciudad-ideal", focus: "50% 62%" } },
  manierismo: { load: () => import("@/components/capsule/MannerismCapsule").then((m) => m.MannerismCapsule), line: manierismo.hero.line, footer: { work: "tintoretto-moises", focus: "50% 50%" } },
  barroco: { load: () => import("@/components/capsule/BaroqueCapsule").then((m) => m.BaroqueCapsule), line: barroco.hero.line, footer: { work: "caravaggio-musicos", focus: "50% 24%" } },
  ukiyoe: { load: () => import("@/components/capsule/UkiyoeCapsule").then((m) => m.UkiyoeCapsule), line: ukiyoe.hero.line, footer: { work: "hiroshige-nieve", focus: "50% 50%" } },
  rococo: { load: () => import("@/components/capsule/RococoCapsule").then((m) => m.RococoCapsule), line: rococo.hero.line, footer: { work: "tiepolo-armida", focus: "50% 45%" } },
  neoclasicismo: { load: () => import("@/components/capsule/NeoclassicismCapsule").then((m) => m.NeoclassicismCapsule), line: neoclasicismo.hero.line, footer: { work: "kauffmann-calipso", focus: "50% 45%" } },
  romanticismo: { load: () => import("@/components/capsule/RomanticismCapsule").then((m) => m.RomanticismCapsule), line: romanticismo.hero.line, footer: { work: "turner-venecia", focus: "50% 45%" } },
  realismo: { load: () => import("@/components/capsule/RealismCapsule").then((m) => m.RealismCapsule), line: realismo.hero.line, footer: { work: "millet-rastrillo", focus: "50% 45%" } },
  impresionismo: { load: () => import("@/components/capsule/ImpressionismCapsule").then((m) => m.ImpressionismCapsule), line: impresionismo.hero.line, footer: { work: "caillebotte-lluvia", focus: "50% 45%" } },
  simbolismo: { load: () => import("@/components/capsule/SymbolismCapsule").then((m) => m.SymbolismCapsule), line: simbolismo.hero.line, footer: { work: "puvis-sueno", focus: "50% 55%" } },
  postimpresionismo: { load: () => import("@/components/capsule/PostImpCapsule").then((m) => m.PostImpCapsule), line: postimpresionismo.hero.line, footer: { work: "gauguin-mahana", focus: "50% 55%" } },
  artnouveau: { load: () => import("@/components/capsule/ArtNouveauCapsule").then((m) => m.ArtNouveauCapsule), line: artnouveau.hero.line, footer: { work: "klimt-serena", focus: "50% 30%" } },
  fauvismo: { load: () => import("@/components/capsule/FauvismCapsule").then((m) => m.FauvismCapsule), line: fauvismo.hero.line, footer: { work: "marquet-midi", focus: "50% 50%" } },
  expresionismo: { load: () => import("@/components/capsule/ExpressionismCapsule").then((m) => m.ExpressionismCapsule), line: expresionismo.hero.line, footer: { work: "munch-orilla", focus: "50% 48%" } },
  cubismo: { load: () => import("@/components/capsule/CubismCapsule").then((m) => m.CubismCapsule), line: cubismo.hero.line, footer: { work: "fresnaye-aire", focus: "50% 45%" } },
  futurismo: { load: () => import("@/components/capsule/FuturismCapsule").then((m) => m.FuturismCapsule), line: futurismo.hero.line, footer: { work: "stella-coney", focus: "50% 50%" } },
  dada: { load: () => import("@/components/capsule/DadaCapsule").then((m) => m.DadaCapsule), line: dada.hero.line, footer: { work: "taeuber-tapiz", focus: "50% 50%" } },
  surrealismo: { load: () => import("@/components/capsule/SurrealismCapsule").then((m) => m.SurrealismCapsule), line: surrealismo.hero.line, footer: { work: "klee-senecio", focus: "50% 45%" } },
  bauhaus: { load: () => import("@/components/capsule/BauhausCapsule").then((m) => m.BauhausCapsule), line: bauhaus.hero.line, footer: { work: "kandinsky-verde", focus: "50% 45%" } },
};

export function generateStaticParams() {
  return locales.flatMap((lang) => movements.filter((m) => capsules[m.id]).map((m) => ({ lang, slug: m.slug[lang] })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/movements/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const m = movementBySlug(lang, slug);
  if (!m || !capsules[m.id]) return {};
  return {
    title: `${m.name[lang]} · Museo Mundi`,
    description: `${capsules[m.id].line[lang]} ${m.line[lang]}`,
    alternates: {
      canonical: `${href(lang, "movements")}/${m.slug[lang]}`,
      languages: { es: `${href("es", "movements")}/${m.slug.es}`, en: `${href("en", "movements")}/${m.slug.en}` },
    },
  };
}

/**
 * La sala lee el slug de la URL dentro de un Suspense: las salas conocidas se generan estáticas en la compilación,
 * y una dirección desconocida no bloquea la navegación antes de responder 404.
 */
export default function MovementPage({ params }: PageProps<"/[lang]/movements/[slug]">) {
  return (
    <Suspense fallback={<div className="mm-page" style={{ minHeight: "100svh" }} />}>
      <Room params={params} />
    </Suspense>
  );
}

async function Room({ params }: { params: PageProps<"/[lang]/movements/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const m = movementBySlug(lang, slug);
  const capsule = m && capsules[m.id];
  if (!m || !capsule) notFound();
  const d = getDictionary(lang);
  const Component = await capsule.load();

  return (
    <div className="mm-page mm-textured cap" data-theme={m.theme}>
      <SiteHeader
        lang={lang}
        t={d.nav}
        alternates={{ es: `${href("es", "movements")}/${m.slug.es}`, en: `${href("en", "movements")}/${m.slug.en}` }}
      />
      <main id="contenido">
        <Component lang={lang} />
      </main>
      <Footer lang={lang} mark={capsule.footer} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
