import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { eras, movements, type Movement } from "@/content/movements";
import { Artwork } from "@/components/Artwork";
import { Footer } from "@/components/Footer";
import { Split } from "@/components/Split";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import { EraNav } from "@/components/client/EraNav";
import "@/styles/movements.css";

const GITHUB_URL = "https://github.com/museoMundi/museoMundi";

export async function generateMetadata({ params }: PageProps<"/[lang]/movements">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).movementsPage;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: href(lang, "movements"), languages: { es: href("es", "movements"), en: href("en", "movements") } },
  };
}

const roomHref = (lang: Locale, m: Movement) => `${href(lang, "movements")}/${m.slug[lang]}`;

/** Sala abierta: una banda vestida con la piel de su época, con su obra colgada en el marco de ese tiempo. */
function Room({ m, lang }: { m: Movement; lang: Locale }) {
  const t = getDictionary(lang).movementsPage;
  return (
    <li className="mv-room mm-textured" data-theme={m.theme} data-impeccable-ignore={m.theme === "bauhaus" ? "hard-offset-shadow" : undefined}>
      <div className="mv-room__in mm-wrap">
        <div className="mv-room__text">
          <p className="mv-room__dates">{m.dates[lang]}</p>
          <h3 className="mm-epoch-title mv-room__name">{m.name[lang]}</h3>
          <p className="mv-room__line">{m.line[lang]}</p>
          <p className="mv-room__lab">
            {t.lab}: <em>{m.lab?.[lang]}</em>
          </p>
          {/* Un solo enlace: su ::after cubre toda la sala, y los créditos quedan por encima como enlaces propios. */}
          <Link className="mm-btn mm-btn--primary mv-room__cta" href={roomHref(lang, m)} aria-label={`${t.enter}: ${m.name[lang]}`}>
            {t.enter}
          </Link>
        </div>
        <div className="mv-room__art" data-progress="view">
          <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" ratio="4 / 5" caption="credit" className="mm-mask" />
        </div>
      </div>
    </li>
  );
}

/** Sala en preparación: su obra colgada a un lado del pasillo y su cartela al otro. */
function Piece({ m, lang, side }: { m: Movement; lang: Locale; side: "l" | "r" }) {
  const t = getDictionary(lang).movementsPage;
  return (
    <li className="mv-piece" data-side={side}>
      <div className="mv-piece__art">
        {m.work ? (
          <Artwork slug={m.work} lang={lang} sizes="(min-width: 1024px) 22vw, 40vw" caption="none" className="mm-mask" />
        ) : (
          <p className="mv-piece__void">{t.noImage}</p>
        )}
      </div>
      <div className="mv-piece__text mm-reveal">
        <p className="mv-piece__dates">{m.dates[lang]}</p>
        <h3 className="mv-piece__name">{m.name[lang]}</h3>
        <p className="mv-piece__line">{m.line[lang]}</p>
        <p className="mv-piece__soon">{t.comingSoon}</p>
      </div>
    </li>
  );
}

export default async function MovementsPage({ params }: PageProps<"/[lang]/movements">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.movementsPage;
  const open = movements.filter((x) => x.status === "open");
  const soonCount = movements.length - open.length;

  return (
    <div className="mm-page">
      <SiteHeader lang={lang} t={d.nav} />
      <main className="mv" id="contenido">
        <header className="mm-wrap mv-intro">
          <Split as="h1" html={t.heading} className="mm-epoch-title mm-xl mv-intro__title" />
          <p className="mm-lead mv-intro__lead mm-reveal">{t.lead}</p>
          {/* Todas las salas en orden: las abiertas se encienden y llevan a su sala. Crece sola a medida que se abren. */}
          <nav className="mv-ruler mm-reveal" aria-label={t.openRooms}>
            <p className="mv-ruler__count">{t.progress(open.length, movements.length)}</p>
            <ol>
              {movements.map((m) => (
                <li key={m.id} className={m.status === "open" ? "is-open" : undefined} data-theme={m.theme}>
                  {m.status === "open" ? (
                    <Link href={roomHref(lang, m)}>
                      <span className="mv-ruler__name">{m.name[lang]}</span>
                    </Link>
                  ) : (
                    <span className="mv-ruler__name">{m.name[lang]}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <EraNav label={t.eras} eras={eras.map((e) => ({ id: e.id, name: e.name[lang] }))} />

        {eras.map((era) => {
          const list = movements.filter((x) => x.era === era.id);
          const soon = list.filter((x) => x.status === "soon");
          return (
            <section key={era.id} className="mv-era" id={`era-${era.id}`} aria-labelledby={`era-${era.id}-name`} style={{ "--count": list.length } as CSSProperties}>
              <header className="mv-door" data-progress="view">
                <Artwork slug={era.door} lang={lang} sizes="100vw" ratio="auto" focus={era.focus} caption="none" className="mv-door__img" />
                <div className="mm-wrap mv-door__text">
                  <div data-fx="lean" className="mv-door__lean">
                    <Split as="h2" id={`era-${era.id}-name`} html={era.name[lang]} className="mv-door__name" />
                  </div>
                  <p className="mv-door__meta">
                    {era.dates[lang]} <span aria-hidden="true">/</span> {t.movements(list.length)}
                  </p>
                </div>
              </header>
              <ol className="mv-hall">
                {list.map((m) =>
                  m.status === "open" ? (
                    <Room key={m.id} m={m} lang={lang} />
                  ) : (
                    // El pasillo alterna de lado solo entre salas en preparación.
                    <Piece key={m.id} m={m} lang={lang} side={soon.indexOf(m) % 2 ? "r" : "l"} />
                  ),
                )}
              </ol>
            </section>
          );
        })}

        <section className="mm-wrap mv-close" aria-labelledby="mv-close">
          <Split as="h2" id="mv-close" html={soonCount ? t.closeTitle.replace("21", String(soonCount)) : t.closeTitleDone} className="mm-epoch-title mm-l" />
          <p className="mm-lead mm-reveal">{soonCount ? t.closeText : t.closeTextDone}</p>
          <div className="mv-close__ctas mm-reveal">
            <a className="mm-btn mm-btn--primary" href={GITHUB_URL}>
              {t.closeCta}
            </a>
            <Link className="mm-btn mm-btn--secondary" href={href(lang)}>
              {t.closeBack}
            </Link>
          </div>
        </section>
      </main>
      <Footer lang={lang} mark={{ work: "seurat-grande-jatte" }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
