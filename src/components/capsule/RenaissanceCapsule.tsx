import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { renacimiento as c } from "@/content/capsules/renacimiento";
import { movementByTheme } from "@/content/movements";
import { route1 } from "@/content/routes";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { PerspectiveLab } from "@/components/client/PerspectiveLab";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);

/**
 * Líneas de fuga reales de La ciudad ideal: rectas que salen del borde del cuadro, pasan por una cornisa, una base
 * o una junta del suelo, y terminan en el punto de fuga. Puntos medidos sobre la obra (fracciones de ancho y alto).
 */
const ORTHOGONALS: [number, number][] = [
  [0.275, 0.311], // cornisa del palacio rosado
  [0.209, 0.602], // forjado del primer piso del palacio de la izquierda
  [0.209, 0.881], // basas de sus columnas
  [0.393, 0.991], // junta del pavimento, a la izquierda
  [0.611, 0.991], // junta del pavimento, a la derecha
];

/** Prolonga la recta punto de fuga → p hasta el borde del rectángulo [0, w] × [0, h]. */
function toEdge(vp: [number, number], p: [number, number], w: number, h: number): [number, number] {
  const dx = p[0] - vp[0];
  const dy = p[1] - vp[1];
  const ts = [dx > 0 ? (w - vp[0]) / dx : dx < 0 ? -vp[0] / dx : Infinity, dy > 0 ? (h - vp[1]) / dy : dy < 0 ? -vp[1] / dy : Infinity];
  const t = Math.min(...ts);
  return [vp[0] + dx * t, vp[1] + dy * t];
}

/** La sala del Renacimiento: del fondo de oro a la ventana abierta de la perspectiva. */
export function RenaissanceCapsule({ lang }: { lang: Locale }) {
  const self = movementByTheme("renacimiento")!;
  const next = movementByTheme("barroco")!;
  const before = getWork(c.before.work);
  const city = getWork(c.window.work);
  const carnevale = getWork(c.hero.work);
  const bruegel = getWork(c.bruegel.work);
  const stop = route1.indexOf(self.id) + 1;
  const roman = ["I", "II", "III", "IV", "V"][stop - 1];

  // La obra en unidades del SVG: 1000 de alto, el ancho según su proporción.
  const VH = 1000;
  const VW = Math.round(VH * city.ratio);
  const vp: [number, number] = [c.window.vp[0] * VW, c.window.vp[1] * VH];
  const rays = ORTHOGONALS.map(([x, y]) => toEdge(vp, [x * VW, y * VH], VW, VH));

  return (
    <>
      {/* ── Entrada: la obra se abre bajo un arco, como una ventana ── */}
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
          <div className="cap-hero__art ren-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" priority mediaClassName="ren-arch" />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: el fondo de oro ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame ren-gold">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {museumName(before, lang)}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · La ventana: las líneas de la Ciudad ideal se trazan con el scroll, paso a paso ── */}
      <section className="ren-window" aria-labelledby="cap-window">
        <div className="mm-wrap ren-window__head">
          <Split as="h2" id="cap-window" html={c.window.title[lang]} className="mm-epoch-title mm-l" />
          <p className="mm-reveal">{c.window.intro[lang]}</p>
        </div>
        <div className="ren-pin" data-progress="pin" data-steps={c.window.steps.length}>
          <div className="ren-pin__sticky">
            <figure className="mm-wrap ren-city">
              <div className="mm-media ren-city__media" style={v({ "--ratio": String(city.ratio), "--media": city.color })}>
                {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
                <img
                  src={city.sizes[city.sizes.length - 1].src}
                  srcSet={city.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
                  sizes="(min-width: 1440px) 1300px, 92vw"
                  alt={`${city.title[lang]}, ${city.artist[lang]}, ${city.date[lang]}`}
                  loading="lazy"
                  decoding="async"
                />
                <svg className="ren-city__lines" viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" aria-hidden="true">
                  <line className="ren-city__horizon" x1={0} y1={vp[1]} x2={VW} y2={vp[1]} pathLength={1} />
                  {rays.map(([x, y], i) => (
                    <line key={i} className="ren-city__ray" x1={x} y1={y} x2={vp[0]} y2={vp[1]} pathLength={1} style={v({ "--i": i })} />
                  ))}
                  <circle className="ren-city__vp" cx={vp[0]} cy={vp[1]} r={18} />
                </svg>
              </div>
              <figcaption className="mm-credit mm-credit--below">
                {city.artist[lang]}, <i>{city.title[lang]}</i>, {city.date[lang]} ·{" "}
                <a href={city.url} target="_blank" rel="noopener noreferrer">
                  {museumName(city, lang)}
                </a>
              </figcaption>
            </figure>
            <ol className="mm-wrap ren-steps">
              {c.window.steps.map((s, i) => (
                <li key={i}>
                  <h3>{s.title[lang]}</h3>
                  <p>{s.text[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="mm-wrap ren-window__note mm-reveal">{c.window.note[lang]}</p>
      </section>

      {/* ── III · El laboratorio de las líneas de fuga ── */}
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
            <PerspectiveLab
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              depthLabel={c.lab.depthLabel[lang]}
              linesLabel={c.lab.linesLabel[lang]}
              pointLabel={c.lab.point[lang]}
              horizonLabel={c.lab.horizon[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── IV · Fra Carnevale: dos detalles del mismo cuadro, el nacimiento al fondo y las damas delante ── */}
      <section className="ren-carnevale" aria-labelledby="cap-carnevale">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-carnevale" html={c.carnevale.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.carnevale.paragraphs} lang={lang} />
            <p className="mm-credit">
              {carnevale.artist[lang]}, <i>{carnevale.title[lang]}</i>, {carnevale.date[lang]} · {museumName(carnevale, lang)}
            </p>
          </div>
          <div className="ren-details">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 22vw, 45vw" ratio="3 / 4" zoom={2.6} focus="50% 66%" caption="none" className="mm-mask" />
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 22vw, 45vw" ratio="3 / 4" zoom={2.1} focus="58% 88%" caption="none" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── V · Bruegel: el cuadro se acerca al fondo azul ── */}
      <section className="cap-zoom" aria-labelledby="cap-bruegel" data-progress="pin" style={v({ "--focus": c.bruegel.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.bruegel.work} lang={lang} sizes="100vw" ratio="auto" focus={c.bruegel.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-bruegel" html={c.bruegel.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.bruegel.paragraphs} lang={lang} />
              <p className="mm-credit">
                {bruegel.artist[lang]}, <i>{bruegel.title[lang]}</i>, {bruegel.date[lang]} · {museumName(bruegel, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene: la puerta a la siguiente sala ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="barroco" data-fx="drift" href={`${href(lang, "movements")}/${next.slug[lang]}`}>
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{next.name[lang]}</span>
              <span className="cap-door__line">{next.line[lang]}</span>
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
              theme="renacimiento"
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
