import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { gotico as c } from "@/content/capsules/gotico";
import { movements } from "@/content/movements";
import { route2 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { GlassLab } from "@/components/client/GlassLab";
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

/** Corte de una iglesia en tres pasos: muros gruesos, arco apuntado y arbotantes con la pared hecha vidrio. */
function Section() {
  return (
    <svg className="go-cut" viewBox="0 0 600 420" aria-hidden="true">
      <line className="go-ground" x1="20" y1="400" x2="580" y2="400" />
      {/* 0 · Románico: muros gruesos, bóveda de medio punto, ventanas pequeñas */}
      <g className="go-step go-step--0">
        <path className="go-mass" d="M150 400 V200 H190 V400 Z M410 400 V200 H450 V400 Z" />
        <path className="go-line" d="M190 200 A110 110 0 0 1 410 200" />
        <path className="go-line" d="M150 200 A150 150 0 0 1 450 200" />
        <rect className="go-glass" x="163" y="250" width="14" height="40" rx="7" />
        <rect className="go-glass" x="423" y="250" width="14" height="40" rx="7" />
        <path className="go-push" d="M150 205 h-46 m10 -8 l-10 8 l10 8 M450 205 h46 m-10 -8 l10 8 l-10 8" />
      </g>
      {/* 1 · Arco apuntado: el peso baja por pocos puntos */}
      <g className="go-step go-step--1">
        <path className="go-mass" d="M168 400 V200 H186 V400 Z M414 400 V200 H432 V400 Z" />
        <path className="go-line" d="M186 200 C186 130 240 80 300 52 C360 80 414 130 414 200" />
        <path className="go-line go-line--rib" d="M200 200 C205 140 250 100 300 70 M400 200 C395 140 350 100 300 70" />
        <rect className="go-glass" x="171" y="230" width="12" height="80" rx="6" />
        <rect className="go-glass" x="417" y="230" width="12" height="80" rx="6" />
        <path className="go-push" d="M177 205 v60 m-8 -10 l8 10 l8 -10 M423 205 v60 m-8 -10 l8 10 l8 -10" />
      </g>
      {/* 2 · Arbotantes: la pared se convierte en vidrio */}
      <g className="go-step go-step--2">
        <path className="go-mass" d="M168 400 V200 H186 V400 Z M414 400 V200 H432 V400 Z M70 400 V150 H100 V400 Z M500 400 V150 H530 V400 Z" />
        <path className="go-line" d="M186 200 C186 130 240 80 300 52 C360 80 414 130 414 200" />
        <path className="go-line go-line--fly" d="M100 165 Q140 150 168 192 M100 215 Q140 205 168 238 M500 165 Q460 150 432 192 M500 215 Q460 205 432 238" />
        <rect className="go-glass go-glass--big" x="170" y="208" width="14" height="170" rx="7" />
        <rect className="go-glass go-glass--big" x="416" y="208" width="14" height="170" rx="7" />
        <path className="go-push" d="M168 196 Q130 160 104 172 m8 -9 l-8 9 l11 4 M432 196 Q470 160 496 172 m-8 -9 l8 9 l-11 4" />
      </g>
    </svg>
  );
}

/** La sala del Gótico: la luz entra por los muros. Última parada de la segunda ruta. */
export function GothicCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "gotico")!;
  const next = movements.find((m) => m.id === "renacimiento")!;
  const stop = route2.indexOf(self.id) + 1;
  const glass = getWork(c.lab.glass.work);

  return (
    <>
      {/* ── Entrada: el rosetón amanece ── */}
      <header className="cap-hero go-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className="mm-epoch-title cap-hero__title">{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art go-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 34vw, 80vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Cómo se abre un muro: el corte se construye con el scroll ── */}
      <section className="go-walls" aria-labelledby="cap-walls" data-progress="pin" data-steps={c.walls.steps.length}>
        <div className="go-walls__sticky">
          <div className="mm-wrap go-walls__grid">
            <div className="go-walls__text">
              <Split as="h2" id="cap-walls" html={c.walls.title[lang]} className="mm-epoch-title mm-l" />
              <p className="go-walls__intro">{c.walls.intro[lang]}</p>
              <ol className="go-steps">
                {c.walls.steps.map((s, i) => (
                  <li key={i}>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.text[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="go-walls__art">
              <Section />
            </div>
          </div>
        </div>
      </section>

      {/* ── Zoom anclado: Giotto y el peso humano ── */}
      <section className="cap-zoom" aria-labelledby="cap-go-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-go-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.zoom.work).artist[lang]}, <i>{getWork(c.zoom.work).title[lang]}</i>, {getWork(c.zoom.work).date[lang]} · {museumName(getWork(c.zoom.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · El laboratorio de la vidriera ── */}
      <section className="cap-lab" aria-labelledby="cap-lab">
        <div className="mm-wrap cap-lab__grid">
          <div className="cap-lab__text">
            <Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.lab.intro[lang]}</p>
            <figure className="go-glassref mm-reveal">
              <Artwork slug={c.lab.glass.work} lang={lang} sizes="140px" caption="none" />
              <figcaption>
                <p>{c.lab.glass.text[lang]}</p>
                <p className="mm-credit">
                  <i>{glass.title[lang]}</i>, {glass.date[lang]} · {museumName(glass, lang)}
                </p>
              </figcaption>
            </figure>
          </div>
          <div className="mm-lab cap-lab__lab mm-reveal">
            <div className="mm-lab__head">
              <h3 className="mm-lab__title">{c.lab.labTitle[lang]}</h3>
            </div>
            <GlassLab painting={labPainting(c.hero.work, lang)} label={c.lab.label[lang]} hint={c.lab.hint[lang]} hourLabel={c.lab.hourLabel[lang]} hours={c.lab.hours[lang] as [string, string, string]} />
          </div>
        </div>
      </section>

      {/* ── III · La pintura: Simone Martini y Giotto ── */}
      <section className="go-paint" aria-labelledby="cap-paint">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-paint" html={c.painting.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.painting.paragraphs} lang={lang} />
          </div>
          <div className="go-paint__pair">
            {c.painting.works.map((w, i) => (
              <div key={w} className="go-paint__item" data-progress="view" style={v({ "--i": i })}>
                <Artwork slug={w} lang={lang} sizes="(min-width: 1024px) 24vw, 46vw" caption="credit" className="mm-mask" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IV · Fin de la ruta: la puerta al Renacimiento ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme={next.theme} data-fx="drift" href={`${href(lang, "movements")}/${next.slug[lang]}`}>
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
              <span className="mm-epoch-title cap-door__name">{next.name[lang]}</span>
              <span className="cap-door__line">{next.line[lang]}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── V · El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="gotico"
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
