import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { artnouveau as c } from "@/content/capsules/artnouveau";
import { movements } from "@/content/movements";
import { route4 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { WhiplashLab } from "@/components/client/WhiplashLab";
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

/** La sala del Art Nouveau y Modernismo: la línea látigo y el arte total de 1900. Cierre de la Ruta 4. */
export function ArtNouveauCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "artnouveau")!;
  const before = getWork(c.before.work);
  const stop = route4.indexOf(self.id) + 1;

  return (
    <>
      {/* ── Entrada: Zodiaco (La Plume) de Alfons Mucha ── */}
      <header className="cap-hero an-hero">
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
          <div className="cap-hero__art an-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 38vw, 85vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: del papel japonés a las calles de 1900 ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="ukiyoe">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 42vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · Ukiyo-e
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: el bulevar convertido en galería (Toulouse-Lautrec) ── */}
      <section className="cap-zoom" aria-labelledby="cap-poster" data-progress="pin" style={v({ "--focus": c.poster.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.poster.work} lang={lang} sizes="100vw" ratio="auto" focus={c.poster.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-poster" html={c.poster.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.poster.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.poster.work).artist[lang]}, <i>{getWork(c.poster.work).title[lang]}</i>,{" "}
                {getWork(c.poster.work).date[lang]} · {museumName(getWork(c.poster.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · La línea látigo: pasos anclados con zoom continuo sobre Mucha ── */}
      <section className="an-line" aria-labelledby="cap-line" data-progress="pin" data-steps={c.line.steps.length} data-step="0">
        <div className="an-line__sticky">
          <div className="mm-wrap an-line__grid">
            <div className="an-line__text">
              <Split as="h2" id="cap-line" html={c.line.title[lang]} className="mm-epoch-title mm-l" />
              <p className="an-line__intro">{c.line.intro[lang]}</p>
              <ol className="an-steps">
                {c.line.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="an-line__stage">
              <div className="an-line__frame">
                <Artwork slug={c.line.work} lang={lang} sizes="(min-width: 1024px) 36vw, 85vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Un solo estilo para toda la vida: galería horizontal ── */}
      <section className="an-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="an-masters__sticky">
          <div className="an-masters__track" data-track>
            <div className="an-masters__row">
              <div className="an-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="an-masters__item" style={v({ "--r": w.ratio })}>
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

      {/* ── V · El laboratorio: La línea látigo ── */}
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
            <WhiplashLab
              painting={labPainting(c.lab.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              curveLabel={c.lab.curveLabel[lang]}
              curveRigid={c.lab.curveRigid[lang]}
              curveOrganic={c.lab.curveOrganic[lang]}
              haloLabel={c.lab.haloLabel[lang]}
              parisLabel={c.lab.palettes.paris[lang]}
              viennaLabel={c.lab.palettes.vienna[lang]}
              tiffanyLabel={c.lab.palettes.tiffany[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · De la curva orgánica al ángulo recto ── */}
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

      {/* ── VII · Cierre de la Ruta 4: volver al recorrido ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="artnouveau" data-fx="drift" href={href(lang, "journey")}>
            <Artwork slug="klimt-mada" lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{c.next.cta[lang]}</span>
              <span className="cap-door__line">{self.line[lang]}</span>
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
              theme="artnouveau"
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
