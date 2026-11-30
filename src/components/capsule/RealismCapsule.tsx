import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { realismo as c } from "@/content/capsules/realismo";
import { movements } from "@/content/movements";
import { route3 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { FrameLab } from "@/components/client/FrameLab";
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

/** La sala del Realismo: pintar lo que se ve, sin idealizar. Cuarta parada de la Ruta 3. */
export function RealismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "realismo")!;
  const next = movements.find((m) => m.id === "simbolismo")!;
  const before = getWork(c.before.work);
  const stop = route3.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: El vagón de tercera clase en encuadre de carbón ── */}
      <header className="cap-hero rl-hero">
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
          <div className="cap-hero__art rl-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: bajar de las tormentas al suelo ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="romanticismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {lang === "es" ? "Romanticismo" : "Romanticism"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: el escándalo del Pabellón del Realismo ── */}
      <section className="cap-zoom" aria-labelledby="cap-scandal" data-progress="pin" style={v({ "--focus": c.scandal.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.scandal.work} lang={lang} sizes="100vw" ratio="auto" focus={c.scandal.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-scandal" html={c.scandal.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.scandal.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.scandal.work).artist[lang]}, <i>{getWork(c.scandal.work).title[lang]}</i>, {getWork(c.scandal.work).date[lang]} · {museumName(getWork(c.scandal.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · Dignidad en lo cotidiano: pasos anclados sobre El vagón de tercera clase ── */}
      <section className="rl-train" aria-labelledby="cap-train" data-progress="pin" data-steps={c.train.steps.length} data-step="0">
        <div className="rl-train__sticky">
          <div className="mm-wrap rl-train__grid">
            <div className="rl-train__text">
              <Split as="h2" id="cap-train" html={c.train.title[lang]} className="mm-epoch-title mm-l" />
              <p className="rl-train__intro">{c.train.intro[lang]}</p>
              <ol className="rl-steps">
                {c.train.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rl-train__stage">
              <div className="rl-train__frame">
                <Artwork slug={c.train.work} lang={lang} sizes="(min-width: 1024px) 48vw, 92vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El mundo tal como es: galería horizontal ── */}
      <section className="rl-work" aria-labelledby="cap-work" data-progress="pin">
        <div className="rl-work__sticky">
          <div className="rl-work__track" data-track>
            <div className="rl-work__row">
              <div className="rl-work__intro">
                <Split as="h2" id="cap-work" html={c.work.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.work.intro[lang]}</p>
              </div>
              {c.work.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="rl-work__item" style={v({ "--r": w.ratio })}>
                    <Artwork slug={item.work} lang={lang} sizes="(min-width: 1024px) 42vw, 82vw" ratio={String(w.ratio)} caption="credit" />
                    <p>{item.text[lang]}</p>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · El laboratorio: El visor realista ── */}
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
            <FrameLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              views={c.lab.views.map((vw) => ({
                id: vw.id,
                name: vw.name[lang],
                x: vw.x,
                y: vw.y,
                zoom: vw.zoom,
                note: vw.note[lang],
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── V · Cuando la cámara entró en el taller ── */}
      <section className="cap-latour" aria-labelledby="cap-camera">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-camera" html={c.camera.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.camera.paragraphs} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.camera.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene después: Simbolismo ── */}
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
              theme="realismo"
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
