import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { surrealismo as c } from "@/content/capsules/surrealismo";
import { movements } from "@/content/movements";
import { route5 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { ExquisiteLab } from "@/components/client/ExquisiteLab";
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

/** La sala del Surrealismo: sueños, inconsciente y cadáver exquisito. Cierre de la Ruta 5 y sala 26/26. */
export function SurrealismCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "surrealismo")!;
  const before = getWork(c.before.work);
  const stop = route5.indexOf(self.id) + 1;

  const slices = [
    {
      id: "klee-senecio",
      painting: labPainting("klee-senecio", lang),
      pos: "50% 35%",
      phrase: { es: "La máscara dorada", en: "The golden mask" },
    },
    {
      id: "klee-maquina",
      painting: labPainting("klee-maquina", lang),
      pos: "50% 45%",
      phrase: { es: "El pájaro de alambre", en: "The wire bird" },
    },
    {
      id: "klee-magia",
      painting: labPainting("klee-magia", lang),
      pos: "50% 50%",
      phrase: { es: "El pez nocturno", en: "The midnight fish" },
    },
    {
      id: "rousseau-gitana",
      painting: labPainting("rousseau-gitana", lang),
      pos: "50% 50%",
      phrase: { es: "El león silencioso", en: "The silent lion" },
    },
    {
      id: "rousseau-sueno",
      painting: labPainting("rousseau-sueno", lang),
      pos: "50% 52%",
      phrase: { es: "El sofá dormido", en: "The sleeping sofa" },
    },
  ];

  return (
    <>
      {/* ── Entrada: Magia de los peces de Paul Klee ── */}
      <header className="cap-hero sr-hero">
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
          <div className="cap-hero__art sr-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: de la risa dadá a la puerta del sueño ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame" data-theme="dada">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} ·{" "}
              {lang === "es" ? "Dadá" : "Dada"}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Zoom anclado: la calma imposible de un sueño (Henri Rousseau) ── */}
      <section className="cap-zoom" aria-labelledby="cap-gypsy" data-progress="pin" style={v({ "--focus": c.gypsy.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.gypsy.work} lang={lang} sizes="100vw" ratio="auto" focus={c.gypsy.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-gypsy" html={c.gypsy.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.gypsy.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.gypsy.work).artist[lang]}, <i>{getWork(c.gypsy.work).title[lang]}</i>,{" "}
                {getWork(c.gypsy.work).date[lang]} · {museumName(getWork(c.gypsy.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El universo a media noche: pasos anclados sobre Magia de los peces ── */}
      <section className="sr-dream" aria-labelledby="cap-dream" data-progress="pin" data-steps={c.dream.steps.length} data-step="0">
        <div className="sr-dream__sticky">
          <div className="mm-wrap sr-dream__grid">
            <div className="sr-dream__text">
              <Split as="h2" id="cap-dream" html={c.dream.title[lang]} className="mm-epoch-title mm-l" />
              <p className="sr-dream__intro">{c.dream.intro[lang]}</p>
              <ol className="sr-steps">
                {c.dream.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sr-dream__stage">
              <div className="sr-dream__frame">
                <Artwork slug={c.dream.work} lang={lang} sizes="(min-width: 1024px) 46vw, 90vw" caption="credit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IV · Cuatro puertas al inconsciente: galería horizontal ── */}
      <section className="sr-masters" aria-labelledby="cap-masters" data-progress="pin">
        <div className="sr-masters__sticky">
          <div className="sr-masters__track" data-track>
            <div className="sr-masters__row">
              <div className="sr-masters__intro">
                <Split as="h2" id="cap-masters" html={c.masters.title[lang]} className="mm-epoch-title mm-l" />
                <p>{c.masters.intro[lang]}</p>
              </div>
              {c.masters.items.map((item) => {
                const w = getWork(item.work);
                return (
                  <figure key={item.work} className="sr-masters__item" style={v({ "--r": w.ratio })}>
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

      {/* ── V · El laboratorio: El cadáver exquisito ── */}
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
            <ExquisiteLab
              lang={lang}
              slices={slices}
              label={c.lab.label[lang]}
              unfoldBtn={c.lab.unfoldBtn[lang]}
              foldsBtn={c.lab.foldsBtn[lang]}
              headLabel={c.lab.bands.head[lang]}
              torsoLabel={c.lab.bands.torso[lang]}
              baseLabel={c.lab.bands.base[lang]}
              prevLabel={c.lab.prev[lang]}
              nextLabel={c.lab.next[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── VI · Un viaje de treinta mil años ── */}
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

      {/* ── VII · Cierre del museo: todas las salas abiertas ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="surrealismo" data-fx="drift" href={href(lang, "journey")}>
            <Artwork slug="rousseau-gitana" lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{c.next.cta[lang]}</span>
              <span className="cap-door__line">{self.line[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── VIII · Ticket final ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="surrealismo"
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
