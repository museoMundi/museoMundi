import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { impresionismo as c, haystacks } from "@/content/capsules/impresionismo";
import { movementByTheme } from "@/content/movements";
import { route1 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { MagnifierLab } from "@/components/client/MagnifierLab";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);

/** Una obra sin <figure> ni cartela: para las capas que se funden entre sí. */
function Layer({ slug, lang, sizes, eager }: { slug: string; lang: Locale; sizes: string; eager?: boolean }) {
  const w = getWork(slug);
  const largest = w.sizes[w.sizes.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- los tamaños se generan en pnpm works
    <img
      src={largest.src}
      srcSet={w.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={largest.width}
      height={largest.height}
      alt={`${w.title[lang]}, ${w.artist[lang]}, ${w.date[lang]}`}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={{ objectPosition: w.focus }}
    />
  );
}

/** La sala del Impresionismo: salir del taller para pintar la luz de un instante. */
export function ImpressionismCapsule({ lang }: { lang: Locale }) {
  const self = movementByTheme("impresionismo")!;
  const next = movementByTheme("postimpresionismo")!;
  const prev = movementByTheme("barroco")!;
  const before = getWork(c.before.work);
  const sunrise = getWork("monet-impresion");
  const lilies = getWork("monet-nenufares");
  const stop = route1.indexOf(self.id) + 1;
  const roman = ["I", "II", "III", "IV", "V"][stop - 1];

  return (
    <>
      {/* ── Entrada: el mismo almiar pasa por cuatro luces, como Monet frente a sus telas ── */}
      <header className="cap-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className={`mm-epoch-title cap-hero__title${self.name[lang].length > 12 ? " cap-hero__title--long" : ""}`}>{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <figure className="imp-hours">
            <div className="mm-media imp-hours__media" style={v({ "--ratio": "3 / 2", "--media": getWork(haystacks[0].work).color })}>
              {haystacks.map((h, i) => (
                <div key={h.work} className="imp-hours__layer" style={v({ "--i": i })}>
                  <Layer slug={h.work} lang={lang} sizes="(min-width: 1024px) 48vw, 92vw" eager={i === 0} />
                </div>
              ))}
            </div>
            <figcaption className="imp-hours__caption">
              <span className="imp-hours__labels" aria-hidden="true">
                {haystacks.map((h, i) => (
                  <span key={h.work} style={v({ "--i": i })}>
                    {h.light[lang]}
                  </span>
                ))}
              </span>
              <span className="mm-credit">{c.hero.series[lang]} · Art Institute of Chicago</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* ── I · De dónde viene: la luz de taller se apaga al bajar ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame imp-before__frame" data-theme="barroco">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {prev.name[lang]}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · La serie: las telas apiladas se cuelgan en fila, como en la galería Durand-Ruel en 1891 ── */}
      <section className="imp-wall" aria-labelledby="cap-series" data-progress="pin">
        <div className="imp-wall__sticky">
          <div className="mm-wrap imp-wall__head">
            <Split as="h2" id="cap-series" html={c.series.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal" dangerouslySetInnerHTML={{ __html: c.series.paragraphs[0][lang] }} />
          </div>
          <ol className="imp-wall__stage">
            {haystacks.map((h, i) => {
              const w = getWork(h.work);
              return (
                <li key={h.work} className="imp-wall__item" style={v({ "--i": i, "--r": w.ratio })}>
                  <div className="mm-media" style={v({ "--ratio": String(w.ratio), "--media": w.color })}>
                    <Layer slug={h.work} lang={lang} sizes="(min-width: 1024px) 24vw, 46vw" />
                  </div>
                  <span className="imp-wall__label">{h.light[lang]}</span>
                </li>
              );
            })}
          </ol>
          <p className="mm-wrap imp-wall__foot" dangerouslySetInnerHTML={{ __html: c.series.paragraphs[1][lang] }} />
        </div>
      </section>

      {/* ── III · El nombre: la bruma de Impresión, sol naciente se aclara con el scroll ── */}
      <section className="imp-name" aria-labelledby="cap-name" data-progress="read">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-name" html={c.name.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.name.text[lang]}</p>
          </div>
          <figure className="imp-name__art">
            <div className="mm-media" style={v({ "--ratio": String(sunrise.ratio), "--media": sunrise.color })}>
              <Layer slug="monet-impresion" lang={lang} sizes="(min-width: 1024px) 46vw, 92vw" />
            </div>
            <figcaption className="mm-credit mm-credit--below">
              {sunrise.artist[lang]}, <i>{sunrise.title[lang]}</i>, {sunrise.date[lang]} ·{" "}
              <a href={sunrise.url} target="_blank" rel="noopener noreferrer">
                {museumName(sunrise, lang)}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── IV · La vida moderna: la ciudad pasa de lado, como desde la ventanilla de un tren ── */}
      <section className="imp-modern" aria-labelledby="cap-modern" data-progress="pin">
        <div className="imp-modern__sticky">
          <div className="imp-modern__track" data-track>
            <div className="imp-modern__row">
            <div className="imp-modern__intro">
              <Split as="h2" id="cap-modern" html={c.modern.title[lang]} className="mm-epoch-title mm-l" />
              <p className="mm-reveal">{c.modern.intro[lang]}</p>
            </div>
            {c.modern.items.map((it, i) => (
              <figure key={it.work} className="imp-modern__item" style={v({ "--i": i, "--r": getWork(it.work).ratio })}>
                <Artwork slug={it.work} lang={lang} sizes="(min-width: 1024px) 56vw, 88vw" caption="credit" />
                <p>{it.text[lang]}</p>
              </figure>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── V · El laboratorio de la lupa ── */}
      <section className="cap-lab" aria-labelledby="cap-lab">
        <div className="mm-wrap cap-lab__grid">
          <div className="cap-lab__text">
            <Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.lab.intro[lang]}</p>
          </div>
          <div className="mm-lab cap-lab__lab mm-reveal">
            <div className="mm-lab__head">
              <h3 className="mm-lab__title">{c.lab.labTitle[lang]}</h3>
            </div>
            <MagnifierLab
              painting={labPainting("monet-nenufares", lang)}
              large={lilies.sizes[lilies.sizes.length - 1].src}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              zoomLabel={c.lab.zoomLabel[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · Berthe Morisot ── */}
      <section className="cap-latour" aria-labelledby="cap-morisot">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-morisot" html={c.morisot.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.morisot.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.morisot.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VII · Lo que viene: la puerta a la siguiente sala ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="postimpresionismo" data-fx="drift" href={`${href(lang, "movements")}/${next.slug[lang]}`}>
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{next.name[lang]}</span>
              <span className="cap-door__line">{next.line[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── VIII · El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="impresionismo"
              number={`000${stop}`}
              work="monet-almiares"
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp={roman}
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
