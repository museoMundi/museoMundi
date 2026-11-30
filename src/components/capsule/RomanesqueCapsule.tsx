import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { romanico as c } from "@/content/capsules/romanico";
import { movements } from "@/content/movements";
import { route4 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { StoryWallLab } from "@/components/client/StoryWallLab";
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

/** La sala del Románico: piedra, fresco y muros que enseñan con imágenes. Segunda parada de la Ruta 4. */
export function RomanesqueCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "romanico")!;
  const next = movements.find((m) => m.id === "manierismo")!;
  const before = getWork(c.before.work);
  const stop = route4.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: Pantocrátor de Taüll en arco de medio punto ── */}
      <header className="cap-hero rn-hero">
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
          <div className="cap-hero__art rn-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 38vw, 85vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: de las cúpulas bizantinas a la piedra ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="bizantino">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Arte bizantino" : "Byzantine art"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: el Tapiz de Bayeux ── */}
      <section className="cap-zoom" aria-labelledby="cap-tapestry" data-progress="pin" style={v({ "--focus": c.tapestry.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.tapestry.work} lang={lang} sizes="100vw" ratio="auto" focus={c.tapestry.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-tapestry" html={c.tapestry.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.tapestry.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.tapestry.work).artist[lang]}, <i>{getWork(c.tapestry.work).title[lang]}</i>, {getWork(c.tapestry.work).date[lang]} · {museumName(getWork(c.tapestry.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Leer un ábside: pasos anclados con zoom continuo suave sobre Taüll ── */}
      <section className="rn-apse" aria-labelledby="cap-apse" data-progress="pin" data-steps={c.apse.steps.length} data-step="0">
        <div className="rn-apse__sticky">
          <div className="mm-wrap rn-apse__grid">
            <div className="rn-apse__text">
              <Split as="h2" id="cap-apse" html={c.apse.title[lang]} className="mm-epoch-title mm-l" />
              <p className="rn-apse__intro">{c.apse.intro[lang]}</p>
              <ol className="rn-steps">
                {c.apse.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rn-apse__stage">
              <div className="rn-apse__frame">
                <Artwork slug={c.apse.work} lang={lang} sizes="(min-width: 1024px) 36vw, 85vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Paredes que cuentan historias: galería horizontal ── */}
      <section className="rn-stories" aria-labelledby="cap-stories" data-progress="pin">
        <div className="rn-stories__sticky">
          <div className="rn-stories__track" data-track>
            <div className="rn-stories__row">
              <div className="rn-stories__intro">
                <Split as="h2" id="cap-stories" html={c.stories.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.stories.intro[lang]}</p>
              </div>
              {c.stories.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="rn-stories__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 38vw, 82vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── V · El laboratorio: El muro narrativo ── */}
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
            <StoryWallLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              allLabel={c.lab.allLabel[lang]}
              allNote={c.lab.allNote[lang]}
              panels={c.lab.panels.map((p) => ({
                id: p.id,
                name: p.name[lang],
                x: p.x,
                y: p.y,
                note: p.note[lang],
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── VI · El primer estilo que cruzó Europa ── */}
      <section className="cap-latour" aria-labelledby="cap-pilgrimage">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-pilgrimage" html={c.pilgrimage.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.pilgrimage.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.pilgrimage.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VII · Puerta hacia Manierismo (Parada III de la Ruta 4) ── */}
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
              theme="romanico"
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
