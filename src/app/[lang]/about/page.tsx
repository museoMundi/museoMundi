import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { movements } from "@/content/movements";
import { artists } from "@/content/artists";
import works from "@/content/works.json";
import { getWork } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Footer } from "@/components/Footer";
import { Split } from "@/components/Split";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import "@/styles/about.css";

const GITHUB_URL = "https://github.com/museoMundi/museoMundi";
const ROMAN = ["I", "II", "III", "IV", "V"];
const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Retratos de la entrada, del más antiguo al más reciente: dieciocho siglos mirando al visitante. */
const FACES = [
  "fayum-mujer",
  "icono-hodegetria",
  "bronzino-joven",
  "greco-cardenal",
  "velazquez-pareja",
  "vermeer-jarra",
  "vigee-chatre",
  "van-gogh-autorretrato",
  "klimt-mada",
];

/** Una obra por principio, encuadrada en un detalle que lo demuestra. */
const PRINCIPLE_WORKS: { slug: string; zoom?: number; focus?: string }[] = [
  { slug: "monet-nenufares", zoom: 2.2, focus: "38% 46%" }, // la pincelada de verdad, de cerca
  { slug: "seurat-grande-jatte", zoom: 2.6, focus: "66% 52%" }, // los puntos que el ojo mezcla
  { slug: "daumier-vagon", focus: "40% 50%" }, // el vagón de tercera: el arte de la gente común
  { slug: "bayeux-cometa", focus: "50% 48%" }, // un tapiz bordado por muchas manos
  { slug: "hokusai-ola", focus: "40% 50%" }, // una estampa que cruzó el mar
];

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).aboutPage;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: href(lang, "about"), languages: { es: href("es", "about"), en: href("en", "about") } },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.aboutPage;
  const open = movements.filter((m) => m.status === "open").length;
  const workCount = (Array.isArray(works) ? works : Object.values(works)).length;

  return (
    <div className="mm-page">
      <SiteHeader lang={lang} t={d.nav} />
      <main className="ab" id="contenido">
        {/* ── Entrada: el titular y una fila de retratos colgados a la misma altura ── */}
        <header className="mm-wrap ab-intro">
          <Split as="h1" html={t.heading} className="mm-epoch-title mm-xl ab-intro__title" />
          <p className="mm-lead mm-reveal ab-intro__lead">{t.lead}</p>
        </header>

        <section className="ab-faces" data-progress="view" aria-label={t.facesLabel}>
          <div className="ab-faces__track" tabIndex={0}>
            <ol className="ab-faces__row">
              {FACES.map((slug, i) => {
                const w = getWork(slug);
                return (
                  <li key={slug} className="ab-face mm-reveal" style={v({ "--r": w.ratio, "--i": i })}>
                    <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 20vw, 50vw" caption="none" priority={i < 4} className="ab-face__art" />
                    <p className="ab-face__date">{w.date[lang]}</p>
                    <p className="ab-face__who">{w.artist[lang]}</p>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="mm-wrap ab-faces__foot">
            <span className="ab-faces__rail" aria-hidden="true" />
            <p className="ab-faces__note mm-reveal">{t.faces}</p>
          </div>
        </section>

        {/* ── Misión: la frase se entinta al leerla, junto a una pintura de hace 15 000 años ── */}
        <section className="mm-wrap ab-mission" aria-labelledby="ab-mission">
          <Split as="h2" id="ab-mission" html={t.mission.title} mode="ink" className="mm-epoch-title ab-mission__title" />
          <div className="ab-mission__art" data-progress="view">
            <Artwork slug="altamira-bisonte" lang={lang} sizes="(min-width: 1024px) 30vw, 80vw" ratio="4 / 5" focus="46% 50%" caption="credit" className="mm-mask lp-shape--arch" />
          </div>
          <div className="ab-mission__body mm-body">
            {t.mission.body.map((p, i) => (
              <p key={i} className="mm-reveal" style={v({ "--i": i })}>
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* ── Principios: sección anclada; cada principio descubre su obra como una cortina ── */}
        <section className="ab-pr mm-textured" aria-labelledby="ab-pr" data-progress="pin" data-steps="5" data-step="0">
          <div className="ab-pr__sticky">
            <div className="mm-wrap ab-pr__grid">
              <div className="ab-pr__copy">
                <Split as="h2" id="ab-pr" html={t.principles.title} className="mm-epoch-title mm-l" />
                <ol className="ab-pr__list">
                  {t.principles.items.map((it, i) => {
                    const pw = PRINCIPLE_WORKS[i];
                    return (
                      <li key={it.title} className="ab-pr__item">
                        <span className="ab-pr__num" aria-hidden="true">
                          {ROMAN[i]}
                        </span>
                        <div>
                          <h3>{it.title}</h3>
                          <p>{it.text}</p>
                          {/* En móvil, cada principio lleva su propia obra (el escenario anclado se oculta). */}
                          <Artwork slug={pw.slug} lang={lang} sizes="90vw" ratio="16 / 10" zoom={pw.zoom} focus={pw.focus} caption="credit" className="ab-pr__thumb" />
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="ab-pr__stage" aria-hidden="true">
                {PRINCIPLE_WORKS.map((pw, i) => (
                  <div key={pw.slug} className="ab-pr__panel" style={v({ "--i": i })}>
                    <Artwork slug={pw.slug} lang={lang} sizes="(min-width: 1024px) 46vw, 1px" ratio="auto" zoom={pw.zoom} focus={pw.focus} caption="credit" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mm-wrap ab-pr__bar" aria-hidden="true">
              <span />
            </div>
          </div>
        </section>

        {/* ── El museo hoy: las cifras, dichas como una frase ── */}
        <section className="mm-wrap ab-today">
          <Split html={t.today.line(open, movements.length, workCount, artists.length)} className="mm-epoch-title ab-today__line" />
          <p className="ab-today__zero mm-reveal">{t.today.zero}</p>
        </section>

        {/* ── Las obras: una cartela completa como ejemplo y las tres fuentes ── */}
        <section className="ab-works" aria-labelledby="ab-works">
          <div className="mm-wrap ab-works__grid">
            <div className="ab-works__art" data-progress="view">
              <Artwork slug="courbet-gregoire" lang={lang} sizes="(min-width: 1024px) 36vw, 90vw" caption="cartela" className="mm-mask" />
            </div>
            <div className="ab-works__copy">
              <Split as="h2" id="ab-works" html={t.works.title} className="mm-epoch-title mm-l" />
              <p className="mm-lead mm-reveal">{t.works.lead}</p>
              <dl className="ab-sources">
                {t.works.sources.map((s, i) => (
                  <div key={s.name} className="mm-reveal" style={v({ "--i": i })}>
                    <dt>{s.name}</dt>
                    <dd>{s.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Quién lo hace y cómo ayudar ── */}
        <section className="ab-people mm-textured" aria-labelledby="ab-people">
          <div className="mm-wrap ab-people__grid">
            <div className="ab-people__copy">
              <Split as="h2" id="ab-people" html={t.people.title} className="mm-epoch-title mm-l" />
              <div className="mm-body">
                {t.people.body.map((p, i) => (
                  <p key={i} className="mm-reveal" style={v({ "--i": i })}>
                    {p}
                  </p>
                ))}
              </div>
              <h3 className="ab-people__ways-title mm-reveal">{t.people.waysTitle}</h3>
              <ul className="ab-ways">
                {t.people.ways.map((w, i) => (
                  <li key={w.title} className="mm-reveal" style={v({ "--i": i })}>
                    <strong>{w.title}</strong>
                    <p>{w.text}</p>
                  </li>
                ))}
              </ul>
              <div className="lp-hero__ctas mm-reveal">
                <a className="mm-btn mm-btn--primary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  {t.people.cta}
                </a>
              </div>
            </div>
            <div className="ab-people__art" data-progress="view">
              <Artwork slug="bauhaus-maestros" lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" caption="credit" className="mm-mask" />
              <p className="ab-people__note">{t.people.photo}</p>
            </div>
          </div>
        </section>

        {/* ── Cierre ── */}
        <section className="mm-wrap ab-close" aria-labelledby="ab-close">
          <div className="ab-close__copy">
            <Split as="h2" id="ab-close" html={t.close.title} className="mm-epoch-title mm-xl" />
            <p className="mm-lead mm-reveal">{t.close.text}</p>
            <div className="lp-hero__ctas mm-reveal">
              <Link className="mm-btn mm-btn--primary" href={href(lang, "journey")}>
                {t.close.primary}
              </Link>
              <Link className="mm-btn mm-btn--secondary" href={href(lang, "movements")}>
                {t.close.secondary}
              </Link>
            </div>
          </div>
          <div className="ab-close__art" data-progress="view">
            <Artwork slug="friedrich-luna" lang={lang} sizes="(min-width: 1024px) 36vw, 80vw" ratio="4 / 5" zoom={1.1} focus="46% 50%" caption="credit" className="mm-mask lp-shape--arch" />
          </div>
        </section>
      </main>
      <Footer lang={lang} mark={{ work: "watteau-fiesta", focus: "50% 55%" }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
