import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { expresionismo as c } from "@/content/capsules/expresionismo";
import { movements } from "@/content/movements";
import { route5 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { DistortLab } from "@/components/client/DistortLab";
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

/** La sala del Expresionismo: distorsión emocional, noche y color simbólico. Parada II de la Ruta 5. */
export function ExpressionismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "expresionismo")!;
  const next = movements.find((m) => m.id === "cubismo")!;
  const before = getWork(c.before.work);
  const stop = route5.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: El molino embrujado de Franz Marc ── */}
      <header className="cap-hero ex-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title cap-hero__title--long">{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span>{" "}
              {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art ex-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 40vw, 88vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: del sol de Collioure al grito interior ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="fauvismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} ·{" "}
              {lang === "es" ? "Fauvismo" : "Fauvism"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: pintar lo que no se ve en la noche (Munch) ── */}
      <section className="cap-zoom" aria-labelledby="cap-night" data-progress="pin" style={v({ "--focus": c.night.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.night.work} lang={lang} sizes="100vw" ratio="auto" focus={c.night.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-night" html={c.night.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.night.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.night.work).artist[lang]}, <i>{getWork(c.night.work).title[lang]}</i>,{" "}
                {getWork(c.night.work).date[lang]} · {museumName(getWork(c.night.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Un mundo quebrado por el color: pasos anclados sobre Franz Marc ── */}
      <section className="ex-mill" aria-labelledby="cap-mill" data-progress="pin" data-steps={c.mill.steps.length} data-step="0">
        <div className="ex-mill__sticky">
          <div className="mm-wrap ex-mill__grid">
            <div className="ex-mill__text">
              <Split as="h2" id="cap-mill" html={c.mill.title[lang]} className="mm-epoch-title mm-l" />
              <p className="ex-mill__intro">{c.mill.intro[lang]}</p>
              <ol className="ex-steps">
                {c.mill.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="ex-mill__stage">
              <div className="ex-mill__frame">
                <Artwork slug={c.mill.work} lang={lang} sizes="(min-width: 1024px) 40vw, 88vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Cuatro rostros del vértigo: galería horizontal ── */}
      <section className="ex-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="ex-masters__sticky">
          <div className="ex-masters__track" data-track>
            <div className="ex-masters__row">
              <div className="ex-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="ex-masters__item" style={v({ "--r": w.ratio })}>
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

      {/* ── V · El laboratorio: La mirada que deforma ── */}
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
            <DistortLab
              marc={labPainting(c.lab.marcWork, lang)}
              munch={labPainting(c.lab.munchWork, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              warpLabel={c.lab.warpLabel[lang]}
              warpCalm={c.lab.warpCalm[lang]}
              warpIntense={c.lab.warpIntense[lang]}
              woodcutLabel={c.lab.woodcutLabel[lang]}
              originalLabel={c.lab.moods.original[lang]}
              screamLabel={c.lab.moods.scream[lang]}
              riderLabel={c.lab.moods.rider[lang]}
              marcLabel={c.lab.workSwitch.marc[lang]}
              munchLabel={c.lab.workSwitch.munch[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · Del lienzo al cine y la herida del siglo ── */}
      <section className="cap-latour" aria-labelledby="cap-legacy">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-legacy" html={c.legacy.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.legacy.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.legacy.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VII · Puerta hacia Cubismo (Parada III de la Ruta 5) ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link
            className="cap-door mm-textured mm-reveal"
            data-theme={next.theme ?? "expresionismo"}
            data-fx="drift"
            href={next.status === "open" ? `${href(lang, "movements")}/${next.slug[lang]}` : href(lang, "journey")}
          >
            {next.work ? (
              <Artwork slug={next.work} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            ) : (
              <Artwork slug="cezanne-manzanas" lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            )}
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
              theme="expresionismo"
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
