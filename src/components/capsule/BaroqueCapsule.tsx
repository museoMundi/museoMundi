import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { barroco as c } from "@/content/capsules/barroco";
import { movementByTheme, movements } from "@/content/movements";
import { getWork, labPainting } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CandleLab } from "@/components/client/CandleLab";
import { VisitMark } from "@/components/client/VisitMark";
import { PaintingLight } from "@/components/client/PaintingLight";

/** La vela que La Tour pintó, en coordenadas del cuadro: allí descansa la luz cuando no mueves el cursor. */
const LA_TOUR_CANDLE: [number, number] = [0.6, 0.3];

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);

/** La sala del Barroco: una lectura de 4 minutos que va apagando la luz. */
export function BaroqueCapsule({ lang }: { lang: Locale }) {
  const self = movementByTheme("barroco")!;
  const next = movementByTheme("impresionismo")!;
  const before = getWork(c.before.work);
  const stop = String(movements.filter((m) => m.status === "open").indexOf(self) + 1);
  const roman = ["I", "II", "III", "IV", "V"][Number(stop) - 1];

  return (
    <>
      {/* Viñeta: al bajar rápido la sala se oscurece por los bordes; al detenerte vuelve la luz. */}
      <div className="cap-vignette" data-fx="vignette" aria-hidden="true" />

      {/* ── Entrada: el cuadro aparece como cuando los ojos se acostumbran a la oscuridad ── */}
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
          <div className="cap-hero__art">
            <Artwork
              slug={c.hero.work}
              lang={lang}
              sizes="(min-width: 1024px) 45vw, 90vw"
              caption="credit"
              priority
              overlay={<PaintingLight src={labPainting(c.hero.work, lang).src} rest={LA_TOUR_CANDLE} />}
            />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: el Renacimiento se apaga mientras lees ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="renacimiento">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Renacimiento" : "Renaissance"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Caravaggio: el cuadro se acerca hasta quedarse con una cara ── */}
      <section className="cap-zoom" aria-labelledby="cap-carav" data-progress="pin" style={v({ "--focus": c.caravaggio.zoomFocus })}>
        <div className="cap-zoom__sticky">
          {/* Rayos: la luz entra de un solo lado, como por una ventana alta a la izquierda. Se dibujan mientras lees. */}
          <svg className="cap-rays" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="-10,-10 6,-10 70,110 40,110" />
            <polygon points="10,-10 20,-10 95,110 78,110" />
            <polygon points="-10,10 -10,30 30,110 14,110" />
          </svg>
          <div className="cap-zoom__img">
            <Artwork slug={c.caravaggio.work} lang={lang} sizes="100vw" ratio="auto" focus={c.caravaggio.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
            <Split as="h2" id="cap-carav" html={c.caravaggio.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.caravaggio.paragraphs} lang={lang} />
            <p className="mm-credit">
              Caravaggio, <i>{getWork(c.caravaggio.work).title[lang]}</i>, 1597 · The Met
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El laboratorio ── */}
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
            <CandleLab label={c.lab.label[lang]} hint={c.lab.hint[lang]} reachLabel={c.lab.reach[lang]} painting={labPainting("heda-bodegon", lang)} />
          </div>
        </div>
      </section>

      {/* ── IV · La Tour ── */}
      <section className="cap-latour" aria-labelledby="cap-latour">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-latour" html={c.laTour.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.laTour.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.laTour.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" ratio="4 / 5" zoom={1.45} caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── V · Rembrandt: la luz recorre el cuadro en tres pasos ── */}
      <section
        className="cap-light"
        aria-labelledby="cap-rem"
        data-progress="pin"
        data-steps={c.rembrandt.steps.length}
        data-step="0"
        style={v(Object.fromEntries(c.rembrandt.steps.flatMap((s, i) => { const [x, y] = s.at.split(" "); return [[`--x${i}`, x], [`--y${i}`, y]]; })))}
      >
        <div className="cap-light__sticky">
          <div className="mm-wrap cap-light__grid">
            <div className="cap-light__art">
              <div className="cap-light__frame">
                <Artwork slug={c.rembrandt.work} lang={lang} sizes="(min-width: 1024px) 50vw, 90vw" caption="none" />
                <span className="cap-light__veil" aria-hidden="true" />
              </div>
              <p className="mm-credit mm-credit--below">
                Rembrandt, <i>{getWork(c.rembrandt.work).title[lang]}</i>, 1653 · The Met
              </p>
            </div>
            <div className="cap-light__text">
              <Split as="h2" id="cap-rem" html={c.rembrandt.title[lang]} className="mm-epoch-title mm-l" />
              <p className="cap-light__intro">
                {c.rembrandt.intro[lang]} <span className="cap-light__hint">{c.rembrandt.scrollHint[lang]}</span>
              </p>
              <ol className="cap-light__steps">
                {c.rembrandt.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── VI · Velázquez y Vermeer ── */}
      <section className="cap-others" aria-labelledby="cap-others">
        <div className="mm-wrap">
          <Split as="h2" id="cap-others" html={c.others.title[lang]} className="mm-epoch-title mm-l" />
          <div className="cap-others__grid">
            {c.others.items.map((it, i) => (
              <figure key={it.work} className="cap-others__item" style={v({ "--i": i })}>
                <Artwork slug={it.work} lang={lang} sizes="(min-width: 1024px) 38vw, 90vw" caption="credit" className="mm-mask" />
                <p className="mm-reveal">{it.text[lang]}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── VII · Lo que viene: la puerta a la siguiente sala, ya con su luz ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="impresionismo" data-fx="drift" href={`${href(lang, "movements")}/${next.slug[lang]}`}>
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
              theme="barroco"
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
