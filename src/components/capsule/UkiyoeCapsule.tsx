import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { ukiyoe as c } from "@/content/capsules/ukiyoe";
import { movements } from "@/content/movements";
import { route4 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { WoodblockLab } from "@/components/client/WoodblockLab";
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

/** La sala del Ukiyo-e: papel washi, madera de cerezo y el mundo flotante. Cuarta parada de la Ruta 4. */
export function UkiyoeCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "ukiyoe")!;
  const next = movements.find((m) => m.id === "artnouveau")!;
  const before = getWork(c.before.work);
  const stop = route4.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: La gran ola de Kanagawa ── */}
      <header className="cap-hero uk-hero">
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
          <div className="cap-hero__art uk-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: del óleo único europeo al papel de Edo ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="manierismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} ·{" "}
              {lang === "es" ? "Manierismo" : "Mannerism"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: cortar la lluvia en madera (Hiroshige) ── */}
      <section className="cap-zoom" aria-labelledby="cap-rain" data-progress="pin" style={v({ "--focus": c.rain.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.rain.work} lang={lang} sizes="100vw" ratio="auto" focus={c.rain.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-rain" html={c.rain.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.rain.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.rain.work).artist[lang]}, <i>{getWork(c.rain.work).title[lang]}</i>,{" "}
                {getWork(c.rain.work).date[lang]} · {museumName(getWork(c.rain.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Anatomía de una ola: pasos anclados con zoom continuo sobre Hokusai ── */}
      <section className="uk-wave" aria-labelledby="cap-wave" data-progress="pin" data-steps={c.wave.steps.length} data-step="0">
        <div className="uk-wave__sticky">
          <div className="mm-wrap uk-wave__grid">
            <div className="uk-wave__text">
              <Split as="h2" id="cap-wave" html={c.wave.title[lang]} className="mm-epoch-title mm-l" />
              <p className="uk-wave__intro">{c.wave.intro[lang]}</p>
              <ol className="uk-steps">
                {c.wave.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="uk-wave__stage">
              <div className="uk-wave__frame">
                <Artwork slug={c.wave.work} lang={lang} sizes="(min-width: 1024px) 46vw, 90vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Cuatro ventanas del mundo flotante: galería horizontal ── */}
      <section className="uk-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="uk-masters__sticky">
          <div className="uk-masters__track" data-track>
            <div className="uk-masters__row">
              <div className="uk-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="uk-masters__item" style={v({ "--r": w.ratio })}>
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

      {/* ── V · El laboratorio: Las planchas de madera ── */}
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
            <WoodblockLab
              fuji={labPainting(c.lab.fujiWork, lang)}
              wave={labPainting(c.lab.waveWork, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              sumiLabel={c.lab.blocks.sumi[lang]}
              blueLabel={c.lab.blocks.blue[lang]}
              warmLabel={c.lab.blocks.warm[lang]}
              kentoLabel={c.lab.kentoLabel[lang]}
              bokashiLabel={c.lab.bokashiLabel[lang]}
              fujiLabel={c.lab.workSwitch.fuji[lang]}
              waveLabel={c.lab.workSwitch.wave[lang]}
              resetLabel={c.lab.reset[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · El papel que rompió la ventana europea ── */}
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

      {/* ── VII · Puerta hacia Art Nouveau (Parada V de la Ruta 4) ── */}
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
              theme="ukiyoe"
              number={`040${stop}`}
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
