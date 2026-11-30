import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { fauvismo as c } from "@/content/capsules/fauvismo";
import { movements } from "@/content/movements";
import { route5 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { FauveLab } from "@/components/client/FauveLab";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/** La sala del Fauvismo: el color salvaje de Collioure 1905. Primera parada de la Ruta 5. */
export function FauvismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "fauvismo")!;
  const next = movements.find((m) => m.id === "expresionismo")!;
  const before = getWork(c.before.work);
  const stop = route5.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: La ventana abierta, Collioure de Matisse ── */}
      <header className="cap-hero fv-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title">{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span>{" "}
              {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art fv-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 38vw, 85vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: la jaula de las fieras ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="postimpresionismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} ·{" "}
              {lang === "es" ? "Post-Impresionismo" : "Post-Impressionism"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: un verano que incendió la pintura (Derain) ── */}
      <section className="cap-zoom" aria-labelledby="cap-collioure" data-progress="pin" style={v({ "--focus": c.collioure.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.collioure.work} lang={lang} sizes="100vw" ratio="auto" focus={c.collioure.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-collioure" html={c.collioure.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.collioure.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.collioure.work).artist[lang]}, <i>{getWork(c.collioure.work).title[lang]}</i>,{" "}
                {getWork(c.collioure.work).date[lang]} · {museumName(getWork(c.collioure.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El color sin pedir permiso: pasos anclados con zoom continuo sobre Matisse ── */}
      <section className="fv-window" aria-labelledby="cap-window" data-progress="pin" data-steps={c.window.steps.length} data-step="0">
        <div className="fv-window__sticky">
          <div className="mm-wrap fv-window__grid">
            <div className="fv-window__text">
              <Split as="h2" id="cap-window" html={c.window.title[lang]} className="mm-epoch-title mm-l" />
              <p className="fv-window__intro">{c.window.intro[lang]}</p>
              <ol className="fv-steps">
                {c.window.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="fv-window__stage">
              <div className="fv-window__frame">
                <Artwork slug={c.window.work} lang={lang} sizes="(min-width: 1024px) 36vw, 85vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Cuatro fieras del Salón de Otoño: galería horizontal ── */}
      <section className="fv-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="fv-masters__sticky">
          <div className="fv-masters__track" data-track>
            <div className="fv-masters__row">
              <div className="fv-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="fv-masters__item" style={v({ "--r": w.ratio })}>
                    <Artwork
                      slug={item.work}
                      lang={lang}
                      sizes="(min-width: 1024px) 38vw, 82vw"
                      ratio={String(w.ratio)}
                      caption="credit"
                    />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── V · El laboratorio: El tubo sin mezclar ── */}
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
            <FauveLab
              derain={labPainting(c.lab.derainWork, lang)}
              matisse={labPainting(c.lab.matisseWork, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              intensityLabel={c.lab.intensityLabel[lang]}
              intensityLow={c.lab.intensityLow[lang]}
              intensityHigh={c.lab.intensityHigh[lang]}
              hueLabel={c.lab.hueLabel[lang]}
              derainLabel={c.lab.workSwitch.derain[lang]}
              matisseLabel={c.lab.workSwitch.matisse[lang]}
              resetLabel={c.lab.reset[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · Tres años que abrieron el siglo XX ── */}
      <section className="cap-latour" aria-labelledby="cap-legacy">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-legacy" html={c.legacy.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.legacy.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.legacy.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VII · Puerta hacia Expresionismo (Parada II de la Ruta 5) ── */}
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

      {/* ── VIII · Ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="fauvismo"
              number={`050${stop}`}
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
