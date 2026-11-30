import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { hasLocale, href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { movements, type Movement } from "@/content/movements";
import { artists } from "@/content/artists";
import { getWork, museumName } from "@/lib/works";
import { Footer } from "@/components/Footer";
import { Split } from "@/components/Split";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import "@/styles/artists.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/artists">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).artistsPage;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: href(lang, "artists"), languages: { es: href("es", "artists"), en: href("en", "artists") } },
  };
}

const roomHref = (lang: Locale, m: Movement) => `${href(lang, "movements")}/${m.slug[lang]}`;

/** Una obra colgada a altura fija: el ancho sale de su proporción. Lleva a su ficha en el museo de origen. */
function Hung({ slug, lang }: { slug: string; lang: Locale }) {
  const w = getWork(slug);
  const small = w.sizes.find((s) => s.width >= 640) ?? w.sizes[0];
  return (
    <a className="ar-work" href={w.url} target="_blank" rel="noopener noreferrer" style={{ "--r": w.ratio, "--media": w.color } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
      <img
        src={small.src}
        srcSet={w.sizes.slice(0, 2).map((s) => `${s.src} ${s.width}w`).join(", ")}
        sizes="(min-width: 1024px) 18vw, 40vw"
        width={small.width}
        height={small.height}
        alt={`${w.title[lang]}, ${w.date[lang]} · ${museumName(w, lang)}`}
        loading="lazy"
        decoding="async"
      />
      <span className="ar-work__title">
        <i>{w.title[lang]}</i>, {w.date[lang]}
      </span>
    </a>
  );
}

export default async function ArtistsPage({ params }: PageProps<"/[lang]/artists">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.artistsPage;
  const groups = movements.map((m) => ({ m, list: artists.filter((a) => a.movement === m.id) })).filter((g) => g.list.length);

  return (
    <div className="mm-page">
      <SiteHeader lang={lang} t={d.nav} />
      <main className="ar" id="contenido">
        <header className="mm-wrap ar-intro">
          <Split as="h1" html={t.heading} className="mm-epoch-title mm-xl ar-intro__title" />
          <p className="mm-lead mm-reveal ar-intro__lead">{t.lead(artists.length)}</p>
        </header>

        {groups.map(({ m, list }) => (
          <section key={m.id} className="ar-group" aria-labelledby={`ar-${m.id}`}>
            <div className="mm-wrap">
              <header className="ar-group__head">
                <h2 id={`ar-${m.id}`} className="ar-group__name" data-theme={m.theme}>
                  <span className={m.theme ? "mm-epoch-title" : undefined}>{m.name[lang]}</span>
                </h2>
                <p className="ar-group__dates">{m.dates[lang]}</p>
                {m.status === "open" ? (
                  <Link className="mm-btn mm-btn--text ar-group__room" href={roomHref(lang, m)}>
                    {t.room}
                  </Link>
                ) : (
                  <p className="ar-group__soon">{t.soon}</p>
                )}
              </header>
              <ol className="ar-list">
                {list.map((a) => (
                  <li key={a.id} className="ar-artist">
                    <div className="ar-artist__text mm-reveal">
                      <p className="ar-artist__life">{a.life[lang]}</p>
                      <h3 className="ar-artist__name">{a.name}</h3>
                      <p className="ar-artist__line">{a.line[lang]}</p>
                      <p className="ar-artist__count">{t.works(a.works.length)}</p>
                    </div>
                    <div className="ar-artist__works">
                      {a.works.map((w) => (
                        <Hung key={w} slug={w} lang={lang} />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </main>
      <Footer lang={lang} mark={{ work: "renoir-remeros", focus: "50% 40%" }} />
      <Motion />
      <ScrollFX />
    </div>
  );
}
