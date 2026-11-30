import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { neoclasicismo as c } from "@/content/capsules/neoclasicismo";
import { movements } from "@/content/movements";
import { route3 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { LineLab } from "@/components/client/LineLab";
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

/** Líneas de relieve sobre La muerte de Sócrates: muro paralelo, triángulo central y bloques laterales. */
function FriezeOverlay() {
  return (
    <svg className="neo-frieze__svg" viewBox="0 0 600 395" preserveAspectRatio="none" aria-hidden="true">
      {/* Paso 0: el muro paralelo y el plano frontal de relieve */}
      <g className="neo-svg-wall">
        <line x1="28" y1="86" x2="572" y2="86" />
        <line x1="28" y1="322" x2="572" y2="322" />
        <line x1="150" y1="44" x2="150" y2="348" />
        <line x1="450" y1="44" x2="450" y2="348" />
      </g>
      {/* Paso 1: eje vertical de Sócrates y triángulo moral hacia la copa */}
      <path className="neo-svg-tri" pathLength={1} d="M 300 72 L 185 322 L 420 322 Z" />
      {/* Paso 2: bloques de equilibrio izquierda (Platón) y derecha (discípulos) */}
      <g className="neo-svg-split">
        <rect x="34" y="138" width="136" height="184" />
        <rect x="430" y="138" width="136" height="184" />
      </g>
    </svg>
  );
}

/** La sala del Neoclasicismo: orden, virtud y línea. Segunda parada de la Ruta 3. */
export function NeoclassicismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "neoclasicismo")!;
  const next = movements.find((m) => m.id === "romanticismo")!;
  const before = getWork(c.before.work);
  const stop = route3.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: La muerte de Sócrates en doble filete clásico ── */}
      <header className="cap-hero neo-hero">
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
          <div className="cap-hero__art neo-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: reacción contra el Rococó + Pompeya ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="rococo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Rococó" : "Rococo"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: la luz de la razón en Lavoisier ── */}
      <section className="cap-zoom" aria-labelledby="cap-reason" data-progress="pin" style={v({ "--focus": c.reason.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.reason.work} lang={lang} sizes="100vw" ratio="auto" focus={c.reason.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-reason" html={c.reason.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.reason.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.reason.work).artist[lang]}, <i>{getWork(c.reason.work).title[lang]}</i>, {getWork(c.reason.work).date[lang]} · {museumName(getWork(c.reason.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · El friso de piedra: pasos anclados sobre La muerte de Sócrates ── */}
      <section className="neo-frieze" aria-labelledby="cap-frieze" data-progress="pin" data-steps={c.frieze.steps.length} data-step="0">
        <div className="neo-frieze__sticky">
          <div className="mm-wrap neo-frieze__grid">
            <div className="neo-frieze__text">
              <Split as="h2" id="cap-frieze" html={c.frieze.title[lang]} className="mm-epoch-title mm-l" />
              <p className="neo-frieze__intro">{c.frieze.intro[lang]}</p>
              <ol className="neo-steps">
                {c.frieze.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="neo-frieze__stage">
              <div className="neo-frieze__frame">
                <Artwork slug={c.frieze.work} lang={lang} sizes="(min-width: 1024px) 48vw, 92vw" caption="credit" />
                <FriezeOverlay />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El ideal en cuatro formas: galería horizontal ── */}
      <section className="neo-ideals" aria-labelledby="cap-ideals" data-progress="pin">
        <div className="neo-ideals__sticky">
          <div className="neo-ideals__track" data-track>
            <div className="neo-ideals__row">
              <div className="neo-ideals__intro">
                <Split as="h2" id="cap-ideals" html={c.ideals.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.ideals.intro[lang]}</p>
              </div>
              {c.ideals.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="neo-ideals__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · El laboratorio: El dibujo manda ── */}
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
            <LineLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              mixLabel={c.lab.mixLabel[lang]}
              drawingEnd={c.lab.drawingEnd[lang]}
              oilEnd={c.lab.oilEnd[lang]}
              gridLabel={c.lab.gridLabel[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── V · El mito del mármol blanco ── */}
      <section className="cap-latour" aria-labelledby="cap-marble">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-marble" html={c.marble.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.marble.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.marble.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene después: Romanticismo ── */}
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
              theme="neoclasicismo"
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
