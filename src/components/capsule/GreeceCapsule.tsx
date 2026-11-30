import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { grecia as c } from "@/content/capsules/grecia";
import { movements } from "@/content/movements";
import { route2 } from "@/content/routes";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { ContrappostoLab } from "@/components/client/ContrappostoLab";
import { PointerSheen } from "@/components/client/PointerSheen";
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
/** Donde descansa la luz de la entrada: arriba a la izquierda, como la de una ventana de taller. */
const HERO_LIGHT: [number, number] = [0.32, 0.22];
const mid = (slug: string) => {
  const w = getWork(slug);
  return (w.sizes.find((s) => s.width >= 640) ?? w.sizes[0]).src;
};

/** La sala de la Grecia clásica: del kurós rígido al contrapposto, las vasijas pintadas y la emoción helenística. */
export function GreeceCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "grecia")!;
  const next = movements.find((m) => m.id === "roma")!;
  const stop = route2.indexOf(self.id) + 1;
  const kouros = getWork("kouros");
  const diad = getWork("diadumeno");

  return (
    <>
      {/* ── Entrada: el Diadúmeno bajo una luz que mueves tú, como en un taller de escultor ── */}
      <header className="cap-hero">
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
          <div className="cap-hero__art gr-hero__art">
            <Artwork
              slug={c.hero.work}
              lang={lang}
              sizes="(min-width: 1024px) 36vw, 80vw"
              caption="credit"
              priority
              overlay={<PointerSheen rest={HERO_LIGHT} />}
            />
            <p className="gr-hero__hint">{c.hero.light[lang]}</p>
          </div>
        </div>
      </header>

      {/* ── I · El kurós: la postura egipcia, en mármol griego ── */}
      <section className="gr-kouros" aria-labelledby="cap-kouros">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-kouros" html={c.kouros.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.kouros.paragraphs} lang={lang} />
          </div>
          <div className="gr-kouros__art" data-progress="view">
            <Artwork slug={c.kouros.work} lang={lang} sizes="(min-width: 1024px) 30vw, 70vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── Zoom anclado: Eros dormido y la emoción helenística ── */}
      <section className="cap-zoom" aria-labelledby="cap-gr-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-gr-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.zoom.work).artist[lang]}, <i>{getWork(c.zoom.work).title[lang]}</i>, {getWork(c.zoom.work).date[lang]} · {museumName(getWork(c.zoom.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · El laboratorio del contrapposto ── */}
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
            <ContrappostoLab
              label={c.lab.label[lang]}
              sliderLabel={c.lab.slider[lang]}
              ends={c.lab.ends[lang] as [string, string]}
              notes={{ shoulders: c.lab.notes.shoulders[lang], hips: c.lab.notes.hips[lang], axis: c.lab.notes.axis[lang] }}
              hint={c.lab.hint[lang]}
              refs={[
                { src: mid("kouros"), alt: `${kouros.title[lang]}, ${kouros.date[lang]}` },
                { src: mid("diadumeno"), alt: `${diad.title[lang]}, ${diad.date[lang]}` },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── III · Las vasijas: figuras negras y figuras rojas, con el scroll ── */}
      <section className="gr-vases" aria-labelledby="cap-vases" data-progress="pin" data-steps={c.vases.steps.length}>
        <div className="gr-vases__sticky">
          <div className="mm-wrap gr-vases__grid">
            <div className="gr-vases__text">
              <Split as="h2" id="cap-vases" html={c.vases.title[lang]} className="mm-epoch-title mm-l" />
              <p className="gr-vases__intro">{c.vases.intro[lang]}</p>
              <ol className="gr-steps">
                {c.vases.steps.map((s) => (
                  <li key={s.work}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="gr-vases__art">
              {c.vases.steps.map((s, i) => {
                const w = getWork(s.work);
                return (
                  <figure key={s.work} className="gr-vase" style={v({ "--i": i })}>
                    <div className="mm-media" style={v({ "--ratio": String(w.ratio), "--media": w.color })}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
                      <img
                        src={w.sizes[w.sizes.length - 1].src}
                        srcSet={w.sizes.map((x) => `${x.src} ${x.width}w`).join(", ")}
                        sizes="(min-width: 1024px) 40vw, 80vw"
                        alt={`${w.title[lang]}, ${w.artist[lang]}, ${w.date[lang]}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="mm-credit mm-credit--below">
                      {w.artist[lang]}, <i>{w.title[lang]}</i>, {w.date[lang]} · {museumName(w, lang)}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · La emoción helenística ── */}
      <section className="gr-hell" aria-labelledby="cap-hell">
        <div className="mm-wrap">
          <div className="gr-hell__head">
            <Split as="h2" id="cap-hell" html={c.hellenistic.title[lang]} className="mm-epoch-title mm-l" />
          </div>
          <div className="gr-hell__grid">
            <div className="gr-hell__eros" data-progress="view">
              <Artwork slug={c.hellenistic.works[0]} lang={lang} sizes="(min-width: 1024px) 58vw, 92vw" caption="credit" className="mm-mask" />
            </div>
            <div className="gr-hell__text">
              <Paras list={c.hellenistic.paragraphs} lang={lang} />
            </div>
            <div className="gr-hell__amazon" data-progress="view">
              <Artwork slug={c.hellenistic.works[1]} lang={lang} sizes="(min-width: 1024px) 24vw, 60vw" caption="credit" className="mm-mask" />
            </div>
          </div>
        </div>
      </section>

      {/* ── V · Lo que viene: Roma ── */}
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

      {/* ── VI · El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="grecia"
              number={`020${stop}`}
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
