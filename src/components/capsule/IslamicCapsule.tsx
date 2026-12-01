import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { islamico as c } from "@/content/capsules/islamico";
import { movements } from "@/content/movements";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { GeometryStarLab } from "@/components/client/GeometryStarLab";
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
 * La sala de Arte islámico: la palabra como imagen en los folios de Corán,
 * el mihrab de mosaico cortado de Isfahán (1354), los mármoles de El Cairo y la cerámica de Iznik,
 * y el laboratorio para construir una estrella solo con compás y regla.
 */
export function IslamicCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "islamico")!;
  const next = movements.find((m) => m.id === "romanico")!;
  const mihrab = getWork(c.zoom.work);

  return (
    <>
      {/* ── Entrada: el mihrab de Isfahán ── */}
      <header className="cap-hero is-hero">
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
          <div className="cap-hero__art is-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 36vw, 84vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Primero fue la palabra: folios de Corán en tinta y oro ── */}
      <section className="is-quran" aria-labelledby="cap-is-before">
        <div className="mm-wrap is-quran__grid">
          <div className="is-quran__text">
            <Split as="h2" id="cap-is-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <div className="is-quran__row" data-progress="read">
            {c.before.works.map((slug, i) => (
              <div key={slug} className={`is-folio is-folio--${i}`} style={v({ "--i": i })}>
                <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 24vw, 80vw" ratio="3 / 4" caption="credit" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── II · Zoom anclado: el mihrab de Isfahán (1354–1355) ── */}
      <section className="cap-zoom" aria-labelledby="cap-is-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-is-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {mihrab.artist[lang]}, <i>{mihrab.title[lang]}</i>, {mihrab.date[lang]} · {museumName(mihrab, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Estrellas de mármol y jardines de Iznik ── */}
      <section className="is-craft" aria-labelledby="cap-is-craft">
        <div className="mm-wrap is-craft__grid">
          <div className="is-craft__side" data-progress="view">
            <div className="is-craft__marble">
              <Artwork slug={c.ceramics.marble} lang={lang} sizes="(min-width: 1024px) 28vw, 84vw" caption="credit" className="mm-mask" />
            </div>
            <div className="is-craft__tile mm-reveal">
              <Artwork slug={c.ceramics.starTile} lang={lang} sizes="(min-width: 1024px) 18vw, 60vw" caption="credit" />
            </div>
          </div>
          <div className="is-craft__text">
            <Split as="h2" id="cap-is-craft" html={c.ceramics.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.ceramics.paragraphs} lang={lang} />
            <div className="is-craft__dishes">
              {c.ceramics.dishes.map((slug, i) => (
                <div key={slug} className="mm-reveal" style={v({ "--i": i })}>
                  <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 24vw, 80vw" ratio="1" caption="credit" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── El laboratorio: construir una estrella con compás y regla ── */}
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
            <GeometryStarLab
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              stepLabels={c.lab.stepLabels.map((s) => s[lang])}
              stepNotes={c.lab.stepNotes.map((s) => s[lang])}
              symmetryLabel={c.lab.symmetryLabel[lang]}
              pointsUnit={c.lab.pointsUnit[lang]}
              showGuidesLabel={c.lab.showGuides[lang]}
              prevLabel={c.lab.prev[lang]}
              nextLabel={c.lab.next[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── Lo que viene: Románico ── */}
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

      {/* ── El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="islamico"
              number="0302"
              work={c.hero.work}
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp="III"
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
