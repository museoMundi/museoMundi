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
import { BaroqueCapsule } from "@/components/capsule/BaroqueCapsule";
import { barroco } from "@/content/capsules/barroco";
import { PostImpCapsule } from "@/components/capsule/PostImpCapsule";
import { postimpresionismo } from "@/content/capsules/postimpresionismo";
import { ImpressionismCapsule } from "@/components/capsule/ImpressionismCapsule";
import { impresionismo } from "@/content/capsules/impresionismo";
import { RenaissanceCapsule } from "@/components/capsule/RenaissanceCapsule";
import { renacimiento } from "@/content/capsules/renacimiento";
import { BauhausCapsule } from "@/components/capsule/BauhausCapsule";
import { bauhaus } from "@/content/capsules/bauhaus";
import { CaveCapsule } from "@/components/capsule/CaveCapsule";
import { rupestre } from "@/content/capsules/rupestre";
import { EgyptCapsule } from "@/components/capsule/EgyptCapsule";
import { egipto } from "@/content/capsules/egipto";
import { GreeceCapsule } from "@/components/capsule/GreeceCapsule";
import { grecia } from "@/content/capsules/grecia";
import { RomeCapsule } from "@/components/capsule/RomeCapsule";
import { roma } from "@/content/capsules/roma";
import { GothicCapsule } from "@/components/capsule/GothicCapsule";
import { gotico } from "@/content/capsules/gotico";
import { RococoCapsule } from "@/components/capsule/RococoCapsule";
import { rococo } from "@/content/capsules/rococo";
import { NeoclassicismCapsule } from "@/components/capsule/NeoclassicismCapsule";
import { neoclasicismo } from "@/content/capsules/neoclasicismo";
import { RomanticismCapsule } from "@/components/capsule/RomanticismCapsule";
import { romanticismo } from "@/content/capsules/romanticismo";
import { RealismCapsule } from "@/components/capsule/RealismCapsule";
import { realismo } from "@/content/capsules/realismo";
import { SymbolismCapsule } from "@/components/capsule/SymbolismCapsule";
import { simbolismo } from "@/content/capsules/simbolismo";
import { ByzantineCapsule } from "@/components/capsule/ByzantineCapsule";
import { bizantino } from "@/content/capsules/bizantino";
import { RomanesqueCapsule } from "@/components/capsule/RomanesqueCapsule";
import { romanico } from "@/content/capsules/romanico";
import { MannerismCapsule } from "@/components/capsule/MannerismCapsule";
import { manierismo } from "@/content/capsules/manierismo";
import { UkiyoeCapsule } from "@/components/capsule/UkiyoeCapsule";
import { ukiyoe } from "@/content/capsules/ukiyoe";
import { ArtNouveauCapsule } from "@/components/capsule/ArtNouveauCapsule";
import { artnouveau } from "@/content/capsules/artnouveau";
import { FauvismCapsule } from "@/components/capsule/FauvismCapsule";
import { fauvismo } from "@/content/capsules/fauvismo";
import { ExpressionismCapsule } from "@/components/capsule/ExpressionismCapsule";
import { expresionismo } from "@/content/capsules/expresionismo";
import { CubismCapsule } from "@/components/capsule/CubismCapsule";
import { cubismo } from "@/content/capsules/cubismo";
import { FuturismCapsule } from "@/components/capsule/FuturismCapsule";
import { futurismo } from "@/content/capsules/futurismo";
import { DadaCapsule } from "@/components/capsule/DadaCapsule";
import { dada } from "@/content/capsules/dada";
import { SurrealismCapsule } from "@/components/capsule/SurrealismCapsule";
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
import "@/styles/rupestre.css";
import "@/styles/bauhaus.css";
import "@/styles/renacimiento.css";
import "@/styles/impresionismo.css";

/** Cápsulas escritas, por id de movimiento. Una sala abierta sin cápsula aún responde 404. */
const capsules: Record<string, { Component: ComponentType<{ lang: Locale }>; line: Record<Locale, string>; footer: FooterMark }> = {
  rupestre: { Component: CaveCapsule, line: rupestre.hero.line, footer: { work: "chauvet-caballos", focus: "50% 40%" } },
  egipto: { Component: EgyptCapsule, line: egipto.hero.line, footer: { work: "nakht-banquete", focus: "50% 40%" } },
  grecia: { Component: GreeceCapsule, line: grecia.hero.line, footer: { work: "eros-dormido", focus: "55% 55%" } },
  roma: { Component: RomeCapsule, line: roma.hero.line, footer: { work: "mosaico-romano", focus: "50% 50%" } },
  bizantino: { Component: ByzantineCapsule, line: bizantino.hero.line, footer: { work: "bizantino-pavo", focus: "50% 50%" } },
  romanico: { Component: RomanesqueCapsule, line: romanico.hero.line, footer: { work: "bayeux-banquete", focus: "50% 50%" } },
  gotico: { Component: GothicCapsule, line: gotico.hero.line, footer: { work: "giotto-adoracion", focus: "50% 45%" } },
  renacimiento: { Component: RenaissanceCapsule, line: renacimiento.hero.line, footer: { work: "ciudad-ideal", focus: "50% 62%" } },
  manierismo: { Component: MannerismCapsule, line: manierismo.hero.line, footer: { work: "tintoretto-moises", focus: "50% 50%" } },
  barroco: { Component: BaroqueCapsule, line: barroco.hero.line, footer: { work: "caravaggio-musicos", focus: "50% 24%" } },
  ukiyoe: { Component: UkiyoeCapsule, line: ukiyoe.hero.line, footer: { work: "hiroshige-nieve", focus: "50% 50%" } },
  rococo: { Component: RococoCapsule, line: rococo.hero.line, footer: { work: "tiepolo-armida", focus: "50% 45%" } },
  neoclasicismo: { Component: NeoclassicismCapsule, line: neoclasicismo.hero.line, footer: { work: "kauffmann-calipso", focus: "50% 45%" } },
  romanticismo: { Component: RomanticismCapsule, line: romanticismo.hero.line, footer: { work: "turner-venecia", focus: "50% 45%" } },
  realismo: { Component: RealismCapsule, line: realismo.hero.line, footer: { work: "millet-rastrillo", focus: "50% 45%" } },
  impresionismo: { Component: ImpressionismCapsule, line: impresionismo.hero.line, footer: { work: "caillebotte-lluvia", focus: "50% 45%" } },
  simbolismo: { Component: SymbolismCapsule, line: simbolismo.hero.line, footer: { work: "puvis-sueno", focus: "50% 55%" } },
  postimpresionismo: { Component: PostImpCapsule, line: postimpresionismo.hero.line, footer: { work: "gauguin-mahana", focus: "50% 55%" } },
  artnouveau: { Component: ArtNouveauCapsule, line: artnouveau.hero.line, footer: { work: "klimt-serena", focus: "50% 30%" } },
  fauvismo: { Component: FauvismCapsule, line: fauvismo.hero.line, footer: { work: "marquet-midi", focus: "50% 50%" } },
  expresionismo: { Component: ExpressionismCapsule, line: expresionismo.hero.line, footer: { work: "munch-orilla", focus: "50% 48%" } },
  cubismo: { Component: CubismCapsule, line: cubismo.hero.line, footer: { work: "fresnaye-aire", focus: "50% 45%" } },
  futurismo: { Component: FuturismCapsule, line: futurismo.hero.line, footer: { work: "stella-coney", focus: "50% 50%" } },
  dada: { Component: DadaCapsule, line: dada.hero.line, footer: { work: "taeuber-tapiz", focus: "50% 50%" } },
  surrealismo: { Component: SurrealismCapsule, line: surrealismo.hero.line, footer: { work: "klee-senecio", focus: "50% 45%" } },
  bauhaus: { Component: BauhausCapsule, line: bauhaus.hero.line, footer: { work: "kandinsky-verde", focus: "50% 45%" } },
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
  const { Component } = capsule;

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
