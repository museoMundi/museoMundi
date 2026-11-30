import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { rupestre as c } from "@/content/capsules/rupestre";
import { movements } from "@/content/movements";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CandleLab } from "@/components/client/CandleLab";
import { PaintingLight } from "@/components/client/PaintingLight";
import { SprayReveal } from "@/components/client/SprayReveal";
import { VisitMark } from "@/components/client/VisitMark";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);

/** La sala del arte rupestre: manos, antorchas y las primeras imágenes. Primera parada de la segunda ruta. */
export function CaveCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "rupestre")!;
  const next = movements.find((m) => m.id === "egipto")!;
  const lascaux = getWork(c.torch.work);
  const altamira = getWork(c.altamira.work);
  const hands = getWork(c.hands.work);

  return (
    <>
      {/* ── Entrada: la pared de las manos sale de la oscuridad ── */}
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
          <div className="cap-hero__art rp-hero__art">
            <Artwork
              slug={c.hero.work}
              lang={lang}
              sizes="(min-width: 1024px) 45vw, 90vw"
              caption="credit"
              priority
              overlay={<SprayReveal origin={[0.42, 0.52]} />}
            />
          </div>
        </div>
      </header>

      {/* ── I · Las manos: el scroll se acerca a la pared hasta quedar frente a una sola mano ── */}
      <section className="cap-zoom rp-hands" aria-labelledby="cap-hands" data-progress="pin" style={v({ "--focus": c.hands.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.hands.work} lang={lang} sizes="100vw" ratio="auto" focus={c.hands.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-hands" html={c.hands.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.hands.paragraphs} lang={lang} />
              <p className="mm-credit">
                {hands.title[lang]}, {hands.date[lang]} · {museumName(hands, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · A la luz de la antorcha: la llama recorre Lascaux con el scroll ── */}
      <section className="rp-torch" aria-labelledby="cap-torch" data-progress="pin" data-steps={c.torch.paragraphs.length}>
        <div className="rp-torch__sticky">
          <div className="rp-torch__wall" style={v({ "--media": lascaux.color })}>
            {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
            <img
              src={lascaux.sizes[lascaux.sizes.length - 1].src}
              srcSet={lascaux.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
              sizes="100vw"
              alt={`${lascaux.title[lang]}, ${lascaux.date[lang]}`}
              loading="lazy"
              decoding="async"
            />
            <span className="rp-torch__dark" aria-hidden="true" />
            <span className="rp-torch__glow" aria-hidden="true" />
          </div>
          <div className="mm-wrap rp-torch__text">
            <div className="rp-torch__card">
              <Split as="h2" id="cap-torch" html={c.torch.title[lang]} className="mm-epoch-title mm-l" />
              <div className="rp-torch__paras">
                {c.torch.paragraphs.map((p, i) => (
                  <p key={i} style={v({ "--i": i })}>
                    {p[lang]}
                  </p>
                ))}
              </div>
              <p className="mm-credit">
                {lascaux.title[lang]}, {lascaux.date[lang]} · {museumName(lascaux, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · Altamira y su paleta de cuatro minerales ── */}
      <section className="rp-altamira" aria-labelledby="cap-altamira">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-altamira" html={c.altamira.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.altamira.paragraphs} lang={lang} />
            <figure className="rp-palette" data-progress="read" aria-label={c.altamira.palette.label[lang]}>
              <ul>
                {c.altamira.palette.items.map((it, i) => (
                  <li key={it.color} style={v({ "--i": i, "--c": it.color })}>
                    <span className="rp-palette__chip" aria-hidden="true" />
                    <span className="rp-palette__name">{it.name[lang]}</span>
                    <span className="rp-palette__note">{it.note[lang]}</span>
                  </li>
                ))}
              </ul>
              <figcaption>{c.altamira.palette.label[lang]}</figcaption>
            </figure>
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.altamira.work} lang={lang} sizes="(min-width: 1024px) 44vw, 90vw" caption="none" className="mm-mask" />
            <p className="mm-credit mm-credit--below">
              {altamira.title[lang]}, {altamira.date[lang]} · {museumName(altamira, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* ── IV · El laboratorio: la antorcha sobre el bisonte ── */}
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
            <CandleLab
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              reachLabel={c.lab.reach[lang]}
              painting={labPainting(c.altamira.work, lang)}
              initial={{ x: 0.28, y: 0.4, reach: 0.5 }}
            />
          </div>
        </div>
      </section>

      {/* ── V · Chauvet: leones y caballos de hace más de 30 000 años ── */}
      <section className="rp-chauvet" aria-labelledby="cap-chauvet">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-chauvet" html={c.chauvet.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.chauvet.paragraphs} lang={lang} />
          </div>
          <div className="rp-chauvet__pair">
            {c.chauvet.works.map((w, i) => {
              const work = getWork(w);
              return (
                <figure key={w} className="rp-chauvet__item">
                  <Artwork
                    slug={w}
                    lang={lang}
                    sizes="(min-width: 1024px) 24vw, 46vw"
                    caption="none"
                    className="mm-mask"
                    overlay={i === 0 ? <PaintingLight src={labPainting(w, lang).src} rest={[0.5, 0.45]} /> : undefined}
                  />
                  <figcaption className="mm-credit mm-credit--below">
                    {work.title[lang]} · {museumName(work, lang)}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene: Egipto, en preparación ── */}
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

      {/* ── VII · El ticket ── */}
      <section className="cap-ticket" aria-labelledby="cap-ticket">
        <div className="mm-wrap cap-ticket__grid">
          <div>
            <Split as="h2" id="cap-ticket" html={c.ticket.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.ticket.text[lang]}</p>
          </div>
          <div className="cap-ticket__wrap mm-reveal">
            <Ticket
              lang={lang}
              theme="rupestre"
              number="0201"
              work={c.hands.work}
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

