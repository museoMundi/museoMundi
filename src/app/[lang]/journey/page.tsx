import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { movements, type Movement } from "@/content/movements";
import { route1, route2, route3, route4, route5 } from "@/content/routes";
import { renacimiento } from "@/content/capsules/renacimiento";
import { barroco } from "@/content/capsules/barroco";
import { impresionismo } from "@/content/capsules/impresionismo";
import { postimpresionismo } from "@/content/capsules/postimpresionismo";
import { bauhaus } from "@/content/capsules/bauhaus";
import { Artwork } from "@/components/Artwork";
import { Footer } from "@/components/Footer";
import { Split } from "@/components/Split";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import { RouteLine } from "@/components/client/RouteLine";
import { JourneyProgress } from "@/components/client/JourneyProgress";
import "@/styles/journey.css";

const MINUTES: Record<string, number> = {
  renacimiento: renacimiento.readingMinutes,
  barroco: barroco.readingMinutes,
  impresionismo: impresionismo.readingMinutes,
  postimpresionismo: postimpresionismo.readingMinutes,
  bauhaus: bauhaus.readingMinutes,
};
const ROMAN = ["I", "II", "III", "IV", "V"];

export async function generateMetadata({ params }: PageProps<"/[lang]/journey">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).journeyPage;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: href(lang, "journey"), languages: { es: href("es", "journey"), en: href("en", "journey") } },
  };
}

const byId = (id: string) => movements.find((m) => m.id === id)!;
const roomHref = (lang: Locale, m: Movement) => `${href(lang, "movements")}/${m.slug[lang]}`;

export default async function JourneyPage({ params }: PageProps<"/[lang]/journey">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.journeyPage;
  const stops = route1.map(byId);
  const next = route2.map(byId);
  const third = route3.map(byId);
  const fourth = route4.map(byId);
  const fifth = route5.map(byId);
  const labels = Array.from({ length: stops.length + 1 }, (_, n) => t.progress(n, stops.length));

  return (
    <div className="mm-page">
      <SiteHeader lang={lang} t={d.nav} />
      <main className="jr" id="contenido">
        {/* ── Introducción y progreso: una marca por sala, se sella al visitarla ── */}
        <header className="mm-wrap jr-intro">
          <Split as="h1" html={t.heading} className="mm-epoch-title mm-xl jr-intro__title" />
          <div className="jr-intro__side">
            <p className="mm-lead mm-reveal">{t.lead}</p>
            <div className="jr-progress mm-reveal">
              <ol className="jr-progress__marks" aria-hidden="true">
                {stops.map((m, i) => (
                  <li key={m.id} data-visit={m.id} data-theme={m.theme}>
                    {ROMAN[i]}
                  </li>
                ))}
              </ol>
              <JourneyProgress ids={route1} lang={lang} labels={labels} />
            </div>
          </div>
        </header>

        {/* ── Primera ruta: cinco paradas unidas por un hilo que se dibuja al bajar ── */}
        <section className="jr-route" aria-labelledby="jr-route1">
          <div className="mm-wrap jr-route__head">
            <Split as="h2" id="jr-route1" html={t.route1.name} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{t.route1.lead}</p>
          </div>
          <div className="mm-wrap jr-stops-wrap" data-progress="view">
            <RouteLine />
            <ol className="jr-stops">
              {stops.map((m, i) => (
                <li key={m.id} className="jr-stop" data-visit={m.id} data-side={i % 2 ? "r" : "l"} style={{ "--i": i } as CSSProperties}>
                  <span className="jr-stop__pin" data-stop aria-hidden="true">
                    {ROMAN[i]}
                  </span>
                  <Link className="jr-stop__art mm-textured" data-theme={m.theme} href={roomHref(lang, m)} tabIndex={-1} aria-hidden="true" data-fx="drift">
                    <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" ratio="4 / 3" caption="none" className="mm-mask" />
                  </Link>
                  <div className="jr-stop__text mm-reveal">
                    <p className="jr-stop__meta">
                      {t.stop} {ROMAN[i]} <span aria-hidden="true">/</span> {m.dates[lang]}
                    </p>
                    <h3 className="jr-stop__name" data-theme={m.theme}>
                      <span className="mm-epoch-title">{m.name[lang]}</span>
                    </h3>
                    <p className="jr-stop__line">{m.line[lang]}</p>
                    <p className="jr-stop__facts">
                      {MINUTES[m.id]} {t.minutes} <span aria-hidden="true">/</span> {t.lab}: <em>{m.lab?.[lang]}</em>
                    </p>
                    <p className="jr-stop__visited">
                      {t.visited} <span data-visit-date={m.id} />
                    </p>
                    <Link className="mm-btn mm-btn--primary jr-stop__cta" href={roomHref(lang, m)}>
                      <span className="jr-stop__enter">{t.enter}</span>
                      <span className="jr-stop__again">{t.again}</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Segunda ruta: en preparación ── */}
        <section className="jr-next" aria-labelledby="jr-route2">
          <div className="mm-wrap">
            <div className="jr-next__head">
              <p className="jr-next__kicker mm-reveal">{next.every((m) => m.status === "open") ? t.route2.kickerOpen : t.route2.kicker}</p>
              <Split as="h2" id="jr-route2" html={t.route2.name} className="mm-epoch-title mm-l" />
              <p className="mm-reveal">{t.route2.lead}</p>
            </div>
            <ol className="jr-next__list">
              {next.map((m, i) => (
                <li key={m.id} className={`mm-reveal${m.status === "open" ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {m.status === "open" ? (
                    <Link href={roomHref(lang, m)} className="jr-next__link">
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <span className="jr-next__name">{m.name[lang]}</span>
                      <span className="jr-next__soon">{t.enter}</span>
                    </Link>
                  ) : (
                    <>
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <p className="jr-next__name">{m.name[lang]}</p>
                      <p className="jr-next__soon">{t.route2.soon}</p>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Tercera ruta: De la razón a la tormenta ── */}
        <section className="jr-next" aria-labelledby="jr-route3">
          <div className="mm-wrap">
            <div className="jr-next__head">
              <p className="jr-next__kicker mm-reveal">{third.every((m) => m.status === "open") ? t.route3.kickerOpen : t.route3.kicker}</p>
              <Split as="h2" id="jr-route3" html={t.route3.name} className="mm-epoch-title mm-l" />
              <p className="mm-reveal">{t.route3.lead}</p>
            </div>
            <ol className="jr-next__list">
              {third.map((m, i) => (
                <li key={m.id} className={`mm-reveal${m.status === "open" ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {m.status === "open" ? (
                    <Link href={roomHref(lang, m)} className="jr-next__link">
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <span className="jr-next__name">{m.name[lang]}</span>
                      <span className="jr-next__soon">{t.enter}</span>
                    </Link>
                  ) : (
                    <>
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <p className="jr-next__name">{m.name[lang]}</p>
                      <p className="jr-next__soon">{t.route3.soon}</p>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Cuarta ruta: Más allá de la ventana ── */}
        <section className="jr-next" aria-labelledby="jr-route4">
          <div className="mm-wrap">
            <div className="jr-next__head">
              <p className="jr-next__kicker mm-reveal">{fourth.every((m) => m.status === "open") ? t.route4.kickerOpen : t.route4.kicker}</p>
              <Split as="h2" id="jr-route4" html={t.route4.name} className="mm-epoch-title mm-l" />
              <p className="mm-reveal">{t.route4.lead}</p>
            </div>
            <ol className="jr-next__list">
              {fourth.map((m, i) => (
                <li key={m.id} className={`mm-reveal${m.status === "open" ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {m.status === "open" ? (
                    <Link href={roomHref(lang, m)} className="jr-next__link">
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <span className="jr-next__name">{m.name[lang]}</span>
                      <span className="jr-next__soon">{t.enter}</span>
                    </Link>
                  ) : (
                    <>
                      <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <p className="jr-next__name">{m.name[lang]}</p>
                      <p className="jr-next__soon">{t.route4.soon}</p>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Quinta ruta: Las vanguardias del siglo XX ── */}
        <section className="jr-next" aria-labelledby="jr-route5">
          <div className="mm-wrap">
            <div className="jr-next__head">
              <p className="jr-next__kicker mm-reveal">{fifth.every((m) => m.status === "open") ? t.route5.kickerOpen : t.route5.kicker}</p>
              <Split as="h2" id="jr-route5" html={t.route5.name} className="mm-epoch-title mm-l" />
              <p className="mm-reveal">{t.route5.lead}</p>
            </div>
            <ol className="jr-next__list">
              {fifth.map((m, i) => (
                <li key={m.id} className={`mm-reveal${m.status === "open" ? " is-open" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {m.status === "open" && m.work ? (
                    <Link href={roomHref(lang, m)} className="jr-next__link">
                      <Artwork slug={m.work} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      <span className="jr-next__name">{m.name[lang]}</span>
                      <span className="jr-next__soon">{t.enter}</span>
                    </Link>
                  ) : (
                    <>
                      {m.work ? (
                        <Artwork slug={m.work} lang={lang} sizes="(min-width: 1024px) 18vw, 45vw" ratio="3 / 4" caption="none" />
                      ) : (
                        <div className="mm-media" style={{ "--ratio": "3 / 4" } as CSSProperties} aria-hidden="true" />
                      )}
                      <p className="jr-next__name">{m.name[lang]}</p>
                      <p className="jr-next__soon">{t.route5.soon}</p>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mm-wrap jr-close" aria-labelledby="jr-close">
          <Split as="h2" id="jr-close" html={t.close.title} className="mm-epoch-title mm-l" />
          <p className="mm-lead mm-reveal">{t.close.text}</p>
          <Link className="mm-btn mm-btn--secondary mm-reveal" href={href(lang, "movements")}>
            {t.close.cta}
          </Link>
        </section>
      </main>
      <Footer lang={lang} mark={{ work: "turner-barcas", focus: "50% 50%" }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
