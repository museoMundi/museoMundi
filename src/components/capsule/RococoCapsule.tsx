import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { rococo as c } from "@/content/capsules/rococo";
import { movements } from "@/content/movements";
import { route3 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { PastelLab } from "@/components/client/PastelLab";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);
const ROMAN = ["I", "II", "III", "IV", "V"];

/** Líneas de composición sobre El tocador de Venus: del eje recto a la curva en S y las espirales. */
function CurveOverlay() {
  return (
    <svg className="ro-curve__svg" viewBox="0 0 400 506" preserveAspectRatio="none" aria-hidden="true">
      {/* Paso 0: ejes rígidos de la composición clásica */}
      <g className="ro-svg-grid">
        <line x1="200" y1="24" x2="200" y2="482" />
        <line x1="36" y1="253" x2="364" y2="253" />
        <rect x="36" y="24" width="328" height="458" />
      </g>
      {/* Paso 1: la línea de la belleza (curva en S que recorre a Venus y las cortinas) */}
      <path
        className="ro-svg-s"
        pathLength={1}
        d="M 285 48 C 190 95, 130 165, 205 248 C 280 330, 240 415, 135 468"
      />
      {/* Paso 2: arcos asimétricos de cortinas, querubines y telas */}
      <g className="ro-svg-arcs">
        <path pathLength={1} d="M 48 92 C 130 48, 255 68, 354 148" />
        <path pathLength={1} d="M 58 395 C 145 452, 275 438, 346 340" />
        <path pathLength={1} d="M 118 220 C 165 162, 260 175, 295 258" />
      </g>
    </svg>
  );
}

/** La sala del Rococó: ligereza, curva y colores de pastel. Primera parada de la Ruta 3. */
export function RococoCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "rococo")!;
  const next = movements.find((m) => m.id === "neoclasicismo")!;
  const before = getWork(c.before.work);
  const stop = route3.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: medallón de salón con La carta de amor ── */}
      <header className="cap-hero ro-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title">{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art ro-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 38vw, 85vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: del Barroco al salón íntimo ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="barroco">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Barroco" : "Baroque"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: la intimidad y la pincelada rápida de Fragonard ── */}
      <section className="cap-zoom" aria-labelledby="cap-intimacy" data-progress="pin" style={v({ "--focus": c.intimacy.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.intimacy.work} lang={lang} sizes="100vw" ratio="auto" focus={c.intimacy.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-intimacy" html={c.intimacy.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.intimacy.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.intimacy.work).artist[lang]}, <i>{getWork(c.intimacy.work).title[lang]}</i>, {getWork(c.intimacy.work).date[lang]} · {museumName(getWork(c.intimacy.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · La curva en S: pasos anclados sobre El tocador de Venus ── */}
      <section className="ro-curve" aria-labelledby="cap-curve" data-progress="pin" data-steps={c.curve.steps.length} data-step="0">
        <div className="ro-curve__sticky">
          <div className="mm-wrap ro-curve__grid">
            <div className="ro-curve__text">
              <Split as="h2" id="cap-curve" html={c.curve.title[lang]} className="mm-epoch-title mm-l" />
              <p className="ro-curve__intro">{c.curve.intro[lang]}</p>
              <ol className="ro-steps">
                {c.curve.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="ro-curve__stage">
              <div className="ro-curve__frame">
                <Artwork slug={c.curve.work} lang={lang} sizes="(min-width: 1024px) 36vw, 85vw" caption="credit" />
                <CurveOverlay />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El salón y la fiesta: galería horizontal con el scroll ── */}
      <section className="ro-salon" aria-labelledby="cap-salon" data-progress="pin">
        <div className="ro-salon__sticky">
          <div className="ro-salon__track" data-track>
            <div className="ro-salon__row">
              <div className="ro-salon__intro">
                <Split as="h2" id="cap-salon" html={c.salon.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.salon.intro[lang]}</p>
              </div>
              {c.salon.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="ro-salon__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · El laboratorio: la paleta pastel ── */}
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
            <PastelLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              mixLabel={c.lab.mixLabel[lang]}
              baroqueEnd={c.lab.baroqueEnd[lang]}
              rococoEnd={c.lab.rococoEnd[lang]}
              allLabel={c.lab.allLabel[lang]}
              swatches={c.lab.swatches.map((s) => ({ id: s.id, name: s.name[lang], hex: s.hex }))}
            />
          </div>
        </div>
      </section>

      {/* ── V · De París a Venecia: el estilo total ── */}
      <section className="cap-latour" aria-labelledby="cap-europe">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-europe" html={c.europe.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.europe.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.europe.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene después: Neoclasicismo ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link
            className="cap-door mm-textured mm-reveal"
            data-theme={next.theme}
            data-fx="drift"
            href={next.status === "open" ? `${href(lang, "movements")}/${next.slug[lang]}` : href(lang, "journey")}
          >
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{next.status === "open" ? c.next.stopOpen[lang] : c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{next.name[lang]}</span>
              <span className="cap-door__line">{next.line[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── VI · Ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="rococo"
              number={`030${stop}`}
              work={c.hero.work}
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp={ROMAN[stop - 1]}
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
