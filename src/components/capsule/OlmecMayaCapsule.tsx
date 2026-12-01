import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { olmecamaya as c } from "@/content/capsules/olmecamaya";
import { movements } from "@/content/movements";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { VaseUnrollLab } from "@/components/client/VaseUnrollLab";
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
 * La sala de Olmeca y maya: de la jadeíta olmeca al relieve firmado por Chakalte’,
 * la madera y los vasos cilíndricos mayas que se leen girándolos en las manos.
 */
export function OlmecMayaCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "olmecamaya")!;
  const next = movements.find((m) => m.id === "grecia")!;
  const relief = getWork(c.zoom.work);
  const rollout = getWork("maya-vaso-despliegue");
  const rolloutSrc = rollout.sizes.find((s) => s.width >= 2000) ?? rollout.sizes[rollout.sizes.length - 1];

  return (
    <>
      {/* ── Entrada: el rostro de jadeíta olmeca emerge de la piedra ── */}
      <header className="cap-hero om-hero">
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
          <div className="cap-hero__art om-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 36vw, 82vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Los olmecas y la piedra verde: las tres piezas suben al ritmo de la lectura ── */}
      <section className="om-jade" aria-labelledby="cap-om-before">
        <div className="mm-wrap om-jade__grid">
          <div className="om-jade__text">
            <Split as="h2" id="cap-om-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <div className="om-jade__row" data-progress="read">
            {c.before.works.map((slug, i) => (
              <div key={slug} className={`om-piece om-piece--${i}`} style={v({ "--i": i })}>
                <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 18vw, 60vw" ratio="3 / 4" caption="credit" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── II · Zoom anclado: el relieve firmado por Chakalte’ (770) ── */}
      <section className="cap-zoom" aria-labelledby="cap-om-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-om-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {relief.artist[lang]}, <i>{relief.title[lang]}</i>, {relief.date[lang]} · {museumName(relief, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · La corte pintada y tallada: madera y vaso policromo ── */}
      <section className="om-court" aria-labelledby="cap-om-court">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-om-court" html={c.court.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.court.paragraphs} lang={lang} />
            <div className="om-court__wood mm-reveal">
              <Artwork slug={c.court.wood} lang={lang} sizes="(min-width: 1024px) 18vw, 56vw" caption="credit" />
            </div>
          </div>
          <div className="om-court__vessel" data-progress="view">
            <Artwork slug={c.court.vessel} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── El laboratorio: desenrollar un vaso cilíndrico maya ── */}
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
            <VaseUnrollLab
              photo={{
                src: rolloutSrc.src,
                ratio: rollout.ratio,
                color: rollout.color,
                // Período exacto de 360° medido sobre el despliegue del Met (el resto es el solapamiento arqueológico).
                period: 0.785,
                credit: `${rollout.artist[lang]}, ${rollout.title[lang]}, ${rollout.date[lang]} · ${museumName(rollout, lang)}`,
                alt: rollout.title[lang],
              }}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              vesselLabel={c.lab.vesselLabel[lang]}
              rolloutLabel={c.lab.rolloutLabel[lang]}
              angleLabel={c.lab.angleLabel[lang]}
              resetLabel={c.lab.reset[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── Lo que viene: Grecia clásica, al otro lado del mar ── */}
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
              theme="olmecamaya"
              number="0301"
              work={c.hero.work}
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp="II"
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
