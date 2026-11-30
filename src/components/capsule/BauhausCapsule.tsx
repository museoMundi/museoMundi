import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { bauhaus as c } from "@/content/capsules/bauhaus";
import { movementByTheme } from "@/content/movements";
import { route1 } from "@/content/routes";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { GridLab } from "@/components/client/GridLab";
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
function Layer({ slug, lang, sizes, className, style }: { slug: string; lang: Locale; sizes: string; className?: string; style?: CSSProperties }) {
  const w = getWork(slug);
  const largest = w.sizes[w.sizes.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- los tamaños se generan en pnpm works
    <img
      className={className}
      style={style}
      src={largest.src}
      srcSet={w.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={largest.width}
      height={largest.height}
      alt={`${w.title[lang]}, ${w.artist[lang]}, ${w.date[lang]}`}
      loading="lazy"
      decoding="async"
    />
  );
}

const credit = (slug: string, lang: Locale) => {
  const w = getWork(slug);
  return (
    <>
      {w.artist[lang]}, <i>{w.title[lang]}</i>, {w.date[lang]} · {museumName(w, lang)}
    </>
  );
};

/** La sala de Abstracción y Bauhaus: de las casas de Murnau a una escuela que diseñó el siglo XX. */
export function BauhausCapsule({ lang }: { lang: Locale }) {
  const self = movementByTheme("bauhaus")!;
  const stop = route1.indexOf(self.id) + 1;
  const roman = ["I", "II", "III", "IV", "V"][stop - 1];
  const murnau = getWork(c.before.from);

  return (
    <>
      {/* ── Entrada: la Improvisación y las tres formas de la Bauhaus ── */}
      <header className="cap-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title cap-hero__title--long">{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art bh-hero__art">
            <svg className="bh-shapes" viewBox="0 0 100 100" aria-hidden="true">
              <polygon className="bh-shape bh-shape--t" points="12,24 24,2 36,24" />
              <rect className="bh-shape bh-shape--s" x="86" y="56" width="20" height="20" />
              <circle className="bh-shape bh-shape--c" cx="10" cy="88" r="10" />
            </svg>
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Las casas de Murnau se disuelven en la Improvisación ── */}
      <section className="cap-before" aria-labelledby="cap-before">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="bh-dissolve" data-progress="read">
            <div className="mm-media" style={v({ "--ratio": "1.15", "--media": murnau.color })}>
              <Layer slug={c.before.to} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" className="bh-dissolve__to" />
              <Layer slug={c.before.from} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" className="bh-dissolve__from" />
            </div>
            <figcaption className="bh-dissolve__caps">
              <span className="mm-credit bh-dissolve__cap bh-dissolve__cap--from">{credit(c.before.from, lang)}</span>
              <span className="mm-credit bh-dissolve__cap bh-dissolve__cap--to">{credit(c.before.to, lang)}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Zoom anclado: el edificio de Dessau y «la forma sigue a la función» ── */}
      <section className="cap-zoom" aria-labelledby="cap-bh-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-bh-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">{credit(c.zoom.work, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · Mondrian: tres telas, tres pasos, con el scroll ── */}
      <section className="bh-mondrian" aria-labelledby="cap-mondrian" data-progress="pin" data-steps={c.mondrian.steps.length}>
        <div className="bh-mondrian__sticky">
          <div className="mm-wrap bh-mondrian__grid">
            <div className="bh-mondrian__art">
              {c.mondrian.steps.map((s, i) => {
                const w = getWork(s.work);
                return (
                  <figure key={s.work} className="bh-mondrian__frame" style={v({ "--i": i })}>
                    <div className="mm-media" style={v({ "--ratio": String(w.ratio), "--media": w.color })}>
                      <Layer slug={s.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" />
                    </div>
                    <figcaption className="mm-credit mm-credit--below">{credit(s.work, lang)}</figcaption>
                  </figure>
                );
              })}
            </div>
            <div className="bh-mondrian__text">
              <Split as="h2" id="cap-mondrian" html={c.mondrian.title[lang]} className="mm-epoch-title mm-l" />
              <p className="bh-mondrian__intro">{c.mondrian.intro[lang]}</p>
              <ol className="bh-steps">
                {c.mondrian.steps.map((s) => (
                  <li key={s.work}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El laboratorio de la retícula ── */}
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
            <GridLab
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              toolsLabel={c.lab.tools[lang]}
              splitLabel={c.lab.split[lang]}
              colorLabels={{
                red: c.lab.colors.red[lang],
                yellow: c.lab.colors.yellow[lang],
                blue: c.lab.colors.blue[lang],
                white: c.lab.colors.white[lang],
                black: c.lab.colors.black[lang],
              }}
              resetLabel={c.lab.reset[lang]}
              cellLabel={c.lab.cell[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── IV · La escuela: el cuestionario se rellena mientras lees ── */}
      <section className="bh-school" aria-labelledby="cap-school">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-school" html={c.school.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.school.paragraphs} lang={lang} />
          </div>
          <figure className="bh-quiz" data-progress="read" role="img" aria-label={c.school.shapesLabel[lang]}>
            <div className="bh-quiz__item" style={v({ "--i": 0 })}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <polygon points="50,8 94,88 6,88" />
              </svg>
              <span>{c.school.shapes.triangle[lang]}</span>
            </div>
            <div className="bh-quiz__item" style={v({ "--i": 1 })}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <rect x="10" y="10" width="80" height="80" />
              </svg>
              <span>{c.school.shapes.square[lang]}</span>
            </div>
            <div className="bh-quiz__item" style={v({ "--i": 2 })}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="42" />
              </svg>
              <span>{c.school.shapes.circle[lang]}</span>
            </div>
          </figure>
        </div>
      </section>

      {/* ── V · Dessau: el muro de vidrio y la gente en la azotea ── */}
      <section className="bh-dessau" aria-labelledby="cap-dessau">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-dessau" html={c.dessau.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.dessau.paragraphs} lang={lang} />
          </div>
          <div className="bh-dessau__photos">
            <Artwork slug="bauhaus-dessau" lang={lang} sizes="(min-width: 1024px) 22vw, 45vw" caption="credit" className="mm-mask" />
            <Artwork slug="bauhaus-maestros" lang={lang} sizes="(min-width: 1024px) 22vw, 45vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VI · Fin de la ruta: vuelta al índice, de las cuevas hasta aquí ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-fx="drift" href={href(lang, "movements")}>
            <Artwork slug="cueva-manos" lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.doorLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{c.next.doorName[lang]}</span>
              <span className="cap-door__line">{c.next.doorLine[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── VII · El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="bauhaus"
              number={`000${stop}`}
              work={c.hero.work}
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
