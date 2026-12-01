import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type CSSProperties } from "react";
import { hasLocale, href, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getWork, museumName } from "@/lib/works";
import { artistOf, homeOf, roomsOf, workOrder, worksOfRoom } from "@/lib/work-rooms";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/client/SiteHeader";
import { WorkViewer } from "@/components/client/WorkViewer";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import "@/styles/works.css";

const workHref = (lang: Locale, slug: string) => `${href(lang, "works")}/${slug}`;

export function generateStaticParams() {
  return locales.flatMap((lang) => workOrder.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/works/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !workOrder.includes(slug)) return {};
  const w = getWork(slug);
  const image = w.sizes.find((s) => s.width >= 1280) ?? w.sizes[w.sizes.length - 1];
  const title = `${w.title[lang]} · ${w.artist[lang]}`;
  return {
    title: `${title} · Museo Mundi`,
    description: `${w.title[lang]}, ${w.date[lang]}. ${w.artist[lang]}. ${museumName(w, lang)}.`,
    alternates: { canonical: workHref(lang, slug), languages: { es: workHref("es", slug), en: workHref("en", slug) } },
    openGraph: { title, images: [{ url: image.src, width: image.width, height: image.height }] },
  };
}

/** Una obra pequeña, colgada a altura fija, que lleva a su propia página. */
function Thumb({ slug, lang, label }: { slug: string; lang: Locale; label?: string }) {
  const w = getWork(slug);
  const small = w.sizes[0];
  return (
    <Link className="wk-thumb" href={workHref(lang, slug)} style={{ "--r": w.ratio, "--media": w.color } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
      <img src={small.src} width={small.width} height={small.height} alt="" loading="lazy" decoding="async" />
      <span className="wk-thumb__text">
        {label && <span className="wk-thumb__label">{label}</span>}
        <i>{w.title[lang]}</i>
        <span>{w.date[lang]}</span>
      </span>
    </Link>
  );
}

export default function WorkPage({ params }: PageProps<"/[lang]/works/[slug]">) {
  return (
    <Suspense fallback={<div className="mm-page" style={{ minHeight: "100svh" }} />}>
      <Work params={params} />
    </Suspense>
  );
}

async function Work({ params }: { params: PageProps<"/[lang]/works/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !workOrder.includes(slug)) notFound();
  const d = getDictionary(lang);
  const t = d.workPage;
  const w = getWork(slug);
  const rooms = roomsOf(slug);
  const home = homeOf(slug);
  const artist = artistOf(slug);
  const i = workOrder.indexOf(slug);
  const prev = workOrder[i - 1];
  const next = workOrder[i + 1];
  // Solo obras de la misma época: las que la sala cuelga como comparación no cuentan.
  const same = home ? worksOfRoom(home.id).filter((s) => s !== slug).slice(0, 8) : [];
  const license = w.license === "Dominio público" ? d.artwork.publicDomain : w.license;
  const alt = `${w.title[lang]}, ${w.artist[lang]}, ${w.date[lang]}`;

  return (
    // La página toma la piel de la sala de su época.
    <div className="mm-page mm-textured wk" data-theme={home?.theme}>
      <SiteHeader lang={lang} t={d.nav} alternates={{ es: workHref("es", slug), en: workHref("en", slug) }} />
      <main id="contenido" className="mm-wrap wk-main">
        <Link className="wk-back" href={href(lang, "works")}>
          {t.all}
        </Link>
        <div className="wk-grid">
          <WorkViewer
            sizes={w.sizes}
            alt={alt}
            color={w.color}
            ratio={w.ratio}
            labels={{ zoomIn: t.zoomIn, zoomOut: t.zoomOut, hint: t.hint, hintTouch: t.hintTouch, viewer: t.viewer }}
          />
          <aside className="wk-cartela">
            <p className="wk-cartela__artist">{w.artist[lang]}</p>
            <h1 className="mm-epoch-title wk-cartela__title">{w.title[lang]}</h1>
            <p className="wk-cartela__date">{w.date[lang]}</p>
            <dl className="wk-cartela__meta">
              <div>
                <dt>{t.collection}</dt>
                <dd>
                  {museumName(w, lang)}.{" "}
                  <a href={w.url} target="_blank" rel="noopener noreferrer">
                    {t.source} {new URL(w.url).hostname.replace(/^www\./, "")}
                  </a>
                </dd>
              </div>
              {w.photographer && (
                <div>
                  <dt>{t.photo}</dt>
                  <dd>{w.photographer}, Wikimedia Commons</dd>
                </div>
              )}
              <div>
                <dt>{t.license}</dt>
                <dd>{license}</dd>
              </div>
            </dl>
            {rooms.length > 0 && (
              <div className="wk-rooms">
                <p className="wk-rooms__label">{t.inRooms}</p>
                <ul>
                  {rooms.map((m) => (
                    <li key={m.id} data-theme={m.theme} className="wk-room mm-textured">
                      <Link href={`${href(lang, "movements")}/${m.slug[lang]}`}>
                        <span className="wk-room__name">{m.name[lang]}</span>
                        <span className="wk-room__dates">{m.dates[lang]}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {artist && (
              <Link className="mm-btn mm-btn--text" href={`${href(lang, "artists")}#ar-${artist.movement}`}>
                {t.artistLink}: {artist.name}
              </Link>
            )}
          </aside>
        </div>

        {same.length > 0 && home && (
          <section className="wk-same" aria-labelledby="wk-same">
            <h2 id="wk-same" className="mm-epoch-title wk-same__title">
              {t.sameRoom}: {home.name[lang]}
            </h2>
            <div className="wk-same__row">
              {same.map((s) => (
                <Thumb key={s} slug={s} lang={lang} />
              ))}
            </div>
          </section>
        )}

        <nav className="wk-pager" aria-label={t.all}>
          {prev ? <Thumb slug={prev} lang={lang} label={t.prev} /> : <span />}
          {next ? <Thumb slug={next} lang={lang} label={t.next} /> : <span />}
        </nav>
      </main>
      <Footer lang={lang} mark={{ work: slug, focus: w.focus }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
