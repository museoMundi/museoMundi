import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { romanticismo as c } from "@/content/capsules/romanticismo";
import { movements } from "@/content/movements";
import { route3 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { SublimeLab } from "@/components/client/SublimeLab";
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

/** Marcas sutiles de escala sobre Dos hombres contemplando la luna. */
function SublimeOverlay() {
  return (
    <svg className="rm-sublime__svg" viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden="true">
      {/* Paso 0: las dos figuras vistas de espaldas */}
      <rect className="rm-svg-figs" x="235" y="275" width="115" height="145" rx="4" />
      {/* Paso 1: la escala de la naturaleza frente a la figura humana */}
      <g className="rm-svg-scale">
        <line x1="48" y1="36" x2="48" y2="444" />
        <line x1="40" y1="36" x2="56" y2="36" />
        <line x1="40" y1="444" x2="56" y2="444" />
        <line x1="362" y1="290" x2="362" y2="416" />
        <line x1="356" y1="290" x2="368" y2="290" />
        <line x1="356" y1="416" x2="368" y2="416" />
      </g>
      {/* Paso 2: la luna creciente en el horizonte */}
      <circle className="rm-svg-moon" cx="272" cy="212" r="34" />
    </svg>
  );
}

/** La sala del Romanticismo: tormentas, emoción y lo sublime. Tercera parada de la Ruta 3. */
export function RomanticismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "romanticismo")!;
  const next = movements.find((m) => m.id === "realismo")!;
  const before = getWork(c.before.work);
  const stop = route3.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: Dos hombres contemplando la luna emergiendo de la noche ── */}
      <header className="cap-hero rm-hero">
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
          <div className="cap-hero__art rm-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: rebelión contra la calma neoclásica ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="neoclasicismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Neoclasicismo" : "Neoclassicism"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: la guerra entre la línea y el color ── */}
      <section className="cap-zoom" aria-labelledby="cap-colour" data-progress="pin" style={v({ "--focus": c.colourWar.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.colourWar.work} lang={lang} sizes="100vw" ratio="auto" focus={c.colourWar.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-colour" html={c.colourWar.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.colourWar.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.colourWar.work).artist[lang]}, <i>{getWork(c.colourWar.work).title[lang]}</i>, {getWork(c.colourWar.work).date[lang]} · {museumName(getWork(c.colourWar.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · Lo sublime: pasos anclados sobre Dos hombres contemplando la luna ── */}
      <section className="rm-sublime" aria-labelledby="cap-sublime" data-progress="pin" data-steps={c.sublime.steps.length} data-step="0">
        <div className="rm-sublime__sticky">
          <div className="mm-wrap rm-sublime__grid">
            <div className="rm-sublime__text">
              <Split as="h2" id="cap-sublime" html={c.sublime.title[lang]} className="mm-epoch-title mm-l" />
              <p className="rm-sublime__intro">{c.sublime.intro[lang]}</p>
              <ol className="rm-steps">
                {c.sublime.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rm-sublime__stage">
              <div className="rm-sublime__frame">
                <Artwork slug={c.sublime.work} lang={lang} sizes="(min-width: 1024px) 46vw, 92vw" caption="credit" />
                <SublimeOverlay />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El cielo se vuelve tormenta: galería horizontal ── */}
      <section className="rm-storm" aria-labelledby="cap-storm" data-progress="pin">
        <div className="rm-storm__sticky">
          <div className="rm-storm__track" data-track>
            <div className="rm-storm__row">
              <div className="rm-storm__intro">
                <Split as="h2" id="cap-storm" html={c.storm.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.storm.intro[lang]}</p>
              </div>
              {c.storm.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="rm-storm__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 36vw, 82vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · El laboratorio: La tormenta y la escala ── */}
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
            <SublimeLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              stormLabel={c.lab.stormLabel[lang]}
              calmEnd={c.lab.calmEnd[lang]}
              stormEnd={c.lab.stormEnd[lang]}
              skyLabel={c.lab.skyLabel[lang]}
              closeEnd={c.lab.closeEnd[lang]}
              vastEnd={c.lab.vastEnd[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── V · Mirar las nubes como un diario ── */}
      <section className="cap-latour" aria-labelledby="cap-nature">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-nature" html={c.nature.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.nature.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.nature.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene después: Realismo ── */}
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
              theme="romanticismo"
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
