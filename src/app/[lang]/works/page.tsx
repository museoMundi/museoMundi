import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { eras, movements } from "@/content/movements";
import { getWork } from "@/lib/works";
import { roomsOf, workOrder, worksOfRoom } from "@/lib/work-rooms";
import { Footer } from "@/components/Footer";
import { Split } from "@/components/Split";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import "@/styles/works.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/works">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).worksPage;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: href(lang, "works"), languages: { es: href("es", "works"), en: href("en", "works") } },
  };
}

/** Una obra colgada a altura fija: el ancho sale de su proporción. Lleva a su página. */
function Hung({ slug, lang }: { slug: string; lang: Locale }) {
  const w = getWork(slug);
  const small = w.sizes.find((s) => s.width >= 640) ?? w.sizes[0];
  return (
    <Link className="wk-hung" href={`${href(lang, "works")}/${slug}`} style={{ "--r": w.ratio, "--media": w.color } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
      <img
        src={small.src}
        srcSet={w.sizes.slice(0, 2).map((s) => `${s.src} ${s.width}w`).join(", ")}
        sizes="(min-width: 1024px) 20vw, 50vw"
        width={small.width}
        height={small.height}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="wk-hung__title">
        <i>{w.title[lang]}</i>
        <span>{w.artist[lang]}, {w.date[lang]}</span>
      </span>
    </Link>
  );
}

/**
 * Todas las obras, sala a sala en orden cronológico, colgadas como en una pared de museo (altura fija).
 * Cada sala lleva su piel. Una obra que cuelga en varias salas aparece solo en la de su época.
 */
export default async function WorksPage({ params }: PageProps<"/[lang]/works">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.worksPage;
  const rooms = [...movements].sort((a, b) => a.start - b.start);
  const groups = rooms
    .map((m) => ({ m, list: worksOfRoom(m.id) }))
    .filter((g) => g.list.length);
  const storage = workOrder.filter((s) => roomsOf(s).length === 0);

  return (
    <div className="mm-page mm-textured wk-index">
      <SiteHeader lang={lang} t={d.nav} />
      <main id="contenido">
        <header className="mm-wrap wk-index__head">
          <Split as="h1" html={t.heading} className="mm-epoch-title mm-xl" />
          <p className="mm-lead mm-reveal">{t.lead}</p>
          <p className="wk-index__count mm-reveal">{t.count.replace("{n}", String(workOrder.length))}</p>
          <nav className="wk-index__eras" aria-label={d.movementsPage.eras}>
            {eras.map((e) => {
              const first = groups.find((g) => g.m.era === e.id);
              return first ? (
                <a key={e.id} href={`#wk-${first.m.id}`}>
                  {e.name[lang]}
                </a>
              ) : null;
            })}
          </nav>
        </header>
        {groups.map(({ m, list }) => (
          <section key={m.id} id={`wk-${m.id}`} className="wk-group mm-textured" data-theme={m.theme} aria-labelledby={`wk-h-${m.id}`}>
            <div className="mm-wrap">
              <div className="wk-group__head">
                <h2 id={`wk-h-${m.id}`} className="mm-epoch-title wk-group__name">
                  <Link href={`${href(lang, "movements")}/${m.slug[lang]}`}>{m.name[lang]}</Link>
                </h2>
                <span className="wk-group__dates">{m.dates[lang]}</span>
              </div>
              <div className="wk-wall">
                {list.map((s) => (
                  <Hung key={s} slug={s} lang={lang} />
                ))}
              </div>
            </div>
          </section>
        ))}
        {storage.length > 0 && (
          <section className="wk-group mm-textured" aria-labelledby="wk-h-storage">
            <div className="mm-wrap">
              <div className="wk-group__head">
                <h2 id="wk-h-storage" className="mm-epoch-title wk-group__name">
                  {t.storage}
                </h2>
                <span className="wk-group__dates">{t.storageLead}</span>
              </div>
              <div className="wk-wall">
                {storage.map((s) => (
                  <Hung key={s} slug={s} lang={lang} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer lang={lang} mark={{ work: "bruegel-segadores", focus: "50% 60%" }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
