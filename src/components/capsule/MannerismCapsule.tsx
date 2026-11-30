import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { manierismo as c } from "@/content/capsules/manierismo";
import { movements } from "@/content/movements";
import { route4 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { MannerLab } from "@/components/client/MannerLab";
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

/** La sala del Manierismo: elegancia extraña, espiral y artificio. Tercera parada de la Ruta 4. */
export function MannerismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "manierismo")!;
  const next = movements.find((m) => m.id === "ukiyoe")!;
  const before = getWork(c.before.work);
  const stop = route4.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: Retrato de un joven de Bronzino ── */}
      <header className="cap-hero mn-hero">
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
          <div className="cap-hero__art mn-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 38vw, 85vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: después del equilibrio del Renacimiento ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="renacimiento">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Renacimiento" : "Renaissance"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: cuerpos como llamas en El Greco ── */}
      <section className="cap-zoom" aria-labelledby="cap-flames" data-progress="pin" style={v({ "--focus": c.flames.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.flames.work} lang={lang} sizes="100vw" ratio="auto" focus={c.flames.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-flames" html={c.flames.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.flames.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.flames.work).artist[lang]}, <i>{getWork(c.flames.work).title[lang]}</i>, {getWork(c.flames.work).date[lang]} · {museumName(getWork(c.flames.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Elegancia extraña: pasos anclados con zoom continuo sobre Bronzino ── */}
      <section className="mn-pose" aria-labelledby="cap-pose" data-progress="pin" data-steps={c.pose.steps.length} data-step="0">
        <div className="mn-pose__sticky">
          <div className="mm-wrap mn-pose__grid">
            <div className="mn-pose__text">
              <Split as="h2" id="cap-pose" html={c.pose.title[lang]} className="mm-epoch-title mm-l" />
              <p className="mn-pose__intro">{c.pose.intro[lang]}</p>
              <ol className="mn-steps">
                {c.pose.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mn-pose__stage">
              <div className="mn-pose__frame">
                <Artwork slug={c.pose.work} lang={lang} sizes="(min-width: 1024px) 36vw, 85vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Tensión, espiral y artificio: galería horizontal ── */}
      <section className="mn-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="mn-masters__sticky">
          <div className="mn-masters__track" data-track>
            <div className="mn-masters__row">
              <div className="mn-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="mn-masters__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 38vw, 82vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── V · El laboratorio: El canon elástico ── */}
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
            <MannerLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              stretchLabel={c.lab.stretchLabel[lang]}
              classicEnd={c.lab.classicEnd[lang]}
              mannerEnd={c.lab.mannerEnd[lang]}
              colourLabel={c.lab.colourLabel[lang]}
              warmEnd={c.lab.warmEnd[lang]}
              acidEnd={c.lab.acidEnd[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · No era un error: era libertad ── */}
      <section className="cap-latour" aria-labelledby="cap-legacy">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-legacy" html={c.legacy.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.legacy.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.legacy.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VII · Puerta hacia Ukiyo-e (Parada IV de la Ruta 4) ── */}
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
              theme="manierismo"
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
