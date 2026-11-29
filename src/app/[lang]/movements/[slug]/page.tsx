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
import "@/styles/capsule.css";
import "@/styles/bauhaus.css";
import "@/styles/renacimiento.css";
import "@/styles/impresionismo.css";

/** Cápsulas escritas, por id de movimiento. Una sala abierta sin cápsula aún responde 404. */
const capsules: Record<string, { Component: ComponentType<{ lang: Locale }>; line: Record<Locale, string>; footer: FooterMark }> = {
  renacimiento: { Component: RenaissanceCapsule, line: renacimiento.hero.line, footer: { work: "ciudad-ideal", focus: "50% 62%" } },
  barroco: { Component: BaroqueCapsule, line: barroco.hero.line, footer: { work: "caravaggio-musicos", focus: "50% 24%" } },
  impresionismo: { Component: ImpressionismCapsule, line: impresionismo.hero.line, footer: { work: "caillebotte-lluvia", focus: "50% 45%" } },
  postimpresionismo: { Component: PostImpCapsule, line: postimpresionismo.hero.line, footer: { work: "gauguin-mahana", focus: "50% 55%" } },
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
