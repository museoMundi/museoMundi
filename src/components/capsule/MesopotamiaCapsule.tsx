import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { mesopotamia as c } from "@/content/capsules/mesopotamia";
import { movements } from "@/content/movements";
import { getWork, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CylinderSealLab } from "@/components/client/CylinderSealLab";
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
 * La sala de Mesopotamia: la escritura nace para llevar cuentas, los orantes rezan con los ojos abiertos,
 * el palacio de Nimrud se lee y el sello cilíndrico repite su escena sin fin.
 */
export function MesopotamiaCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "mesopotamia")!;
  const next = movements.find((m) => m.id === "egipto")!;
  const relief = getWork(c.zoom.work);
  const seal = getWork("meso-sello-lapis");
  const sealSrc = seal.sizes.find((s) => s.width >= 2000) ?? seal.sizes[seal.sizes.length - 1];

  return (
    <>
      {/* ── Entrada: el orante sale de la tierra, como en una excavación ── */}
      <header className="cap-hero mz-hero">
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
          <div className="cap-hero__art mz-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Primero fue una cuenta: la tablilla se «escribe» mientras lees ── */}
      <section className="cap-latour" aria-labelledby="cap-before">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <div className="mz-tablet" data-progress="read">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" ratio="1" zoom={2.25} caption="credit" />
          </div>
        </div>
      </section>

      {/* ── II · Los orantes: se acercan uno tras otro mientras lees ── */}
      <section className="mz-faces" aria-labelledby="cap-faces">
        <div className="mm-wrap mz-faces__grid">
          <div className="mz-faces__text">
            <Split as="h2" id="cap-faces" html={c.faces.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.faces.paragraphs} lang={lang} />
          </div>
          <div className="mz-faces__row" data-progress="read">
            {c.faces.works.map((slug, i) => (
              <div key={slug} className={`mz-face mz-face--${i}`} style={v({ "--i": i })}>
                <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 18vw, 60vw" ratio="3 / 4" caption="credit" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── III · Zoom anclado: la escritura que cruza las túnicas del rey ── */}
      <section className="cap-zoom" aria-labelledby="cap-mz-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-mz-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {relief.artist[lang]}, <i>{relief.title[lang]}</i>, {relief.date[lang]} · {museumName(relief, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · El guardián de cinco patas: avanza mientras pasa ── */}
      <section className="mz-guard" aria-labelledby="cap-guard">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-guard" html={c.guardians.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.guardians.paragraphs} lang={lang} />
            <div className="mz-guard__second mm-reveal">
              <Artwork slug={c.guardians.second} lang={lang} sizes="(min-width: 1024px) 16vw, 50vw" caption="credit" />
            </div>
          </div>
          <div className="mz-guard__art" data-progress="view">
            <Artwork slug={c.guardians.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── El laboratorio: hacer rodar el sello ── */}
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
            <CylinderSealLab
              photo={{
                src: sealSrc.src,
                ratio: seal.ratio,
                color: seal.color,
                // Recortes medidos sobre la foto del Met: el sello a la izquierda, su impresión a la derecha.
                seal: { x: 0.11, y: 0.31, w: 0.152, h: 0.366 },
                print: { x: 0.356, y: 0.222, w: 0.552, h: 0.535 },
                credit: `${seal.artist[lang]}, ${seal.title[lang]}, ${seal.date[lang]} · ${museumName(seal, lang)}`,
                alt: seal.title[lang],
              }}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              sealLabel={c.lab.seal[lang]}
              turnLabel={c.lab.turn[lang]}
              resetLabel={c.lab.reset[lang]}
              progressLabel={c.lab.progress[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── Lo que viene: Egipto, al mismo tiempo ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme={next.theme} data-fx="drift" href={next.status === "open" ? `${href(lang, "movements")}/${next.slug[lang]}` : href(lang, "journey")}>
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
              theme="mesopotamia"
              number="0300"
              work={c.hero.work}
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp="I"
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
