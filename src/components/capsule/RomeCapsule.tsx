import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { roma as c } from "@/content/capsules/roma";
import { movements } from "@/content/movements";
import { route2 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { MosaicLab } from "@/components/client/MosaicLab";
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
/** La luz de los bustos descansa arriba a la izquierda. */
const BUST_LIGHT: [number, number] = [0.3, 0.2];

/** La sala de Roma: el dormitorio de Boscoreale, retratos que buscan el parecido, mosaicos y los rostros de El Fayum. */
export function RomeCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "roma")!;
  const next = movements.find((m) => m.id === "gotico")!;
  const stop = route2.indexOf(self.id) + 1;
  const room = getWork(c.hero.work);
  const ref = getWork(c.lab.reference.work);

  return (
    <>
      {/* ── Entrada: el dormitorio de Boscoreale; al bajar, entras en él ── */}
      <header className="cap-hero ro-hero" data-progress="exit">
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
          <div className="cap-hero__art ro-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 48vw, 92vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · La pared del fondo: el zoom llega a las ventanas pintadas junto a la real ── */}
      <section className="cap-zoom ro-room" aria-labelledby="cap-room" data-progress="pin" style={v({ "--focus": c.room.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.hero.work} lang={lang} sizes="100vw" ratio="auto" focus={c.room.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-room" html={c.room.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.room.paragraphs} lang={lang} />
              <p className="mm-credit">
                {room.title[lang]}, {room.date[lang]} · {museumName(room, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · Retratos: dos rostros bajo una luz que mueves tú ── */}
      <section className="ro-portraits" aria-labelledby="cap-portraits">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-portraits" html={c.portraits.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.portraits.paragraphs} lang={lang} />
            <p className="ro-hint">{c.portraits.light[lang]}</p>
          </div>
          <div className="ro-busts">
            {c.portraits.works.map((w, i) => (
              <div key={w} className="ro-bust" data-progress="view" style={v({ "--i": i })}>
                <Artwork slug={w} lang={lang} sizes="(min-width: 1024px) 22vw, 45vw" caption="credit" className="mm-mask" overlay={<PointerSheen rest={BUST_LIGHT} />} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── III · El laboratorio del mosaico, con un suelo real al lado ── */}
      <section className="cap-lab" aria-labelledby="cap-lab">
        <div className="mm-wrap cap-lab__grid">
          <div className="cap-lab__text">
            <Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.lab.intro[lang]}</p>
            <figure className="ro-ref mm-reveal">
              <Artwork slug={c.lab.reference.work} lang={lang} sizes="200px" caption="none" />
              <figcaption>
                <p>{c.lab.reference.text[lang]}</p>
                <p className="mm-credit">
                  <i>{ref.title[lang]}</i>, {ref.date[lang]} · {museumName(ref, lang)}
                </p>
              </figcaption>
            </figure>
          </div>
          <div className="mm-lab cap-lab__lab ro-lab mm-reveal">
            <div className="mm-lab__head">
              <h3 className="mm-lab__title">{c.lab.labTitle[lang]}</h3>
            </div>
            <MosaicLab painting={labPainting("fayum-mujer", lang)} label={c.lab.label[lang]} hint={c.lab.hint[lang]} sizeLabel={c.lab.sizeLabel[lang]} countLabel={c.lab.count[lang]} />
          </div>
        </div>
      </section>

      {/* ── IV · El Fayum: tres rostros que aparecen uno a uno ── */}
      <section className="ro-fayum" aria-labelledby="cap-fayum">
        <div className="mm-wrap">
          <div className="ro-fayum__head">
            <Split as="h2" id="cap-fayum" html={c.fayum.title[lang]} className="mm-epoch-title mm-l" />
            <div className="ro-fayum__paras">
              <Paras list={c.fayum.paragraphs} lang={lang} />
            </div>
          </div>
          <div className="ro-fayum__row" data-progress="view">
            {c.fayum.works.map((w, i) => (
              <div key={w} className="ro-face" style={v({ "--i": i })}>
                <Artwork slug={w} lang={lang} sizes="(min-width: 1024px) 26vw, 80vw" caption="credit" className="mm-mask" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── V · Lo que viene: el Gótico ── */}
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
              theme="roma"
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
