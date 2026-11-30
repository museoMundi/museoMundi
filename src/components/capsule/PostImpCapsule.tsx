import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { postimpresionismo as c } from "@/content/capsules/postimpresionismo";
import { movementByTheme } from "@/content/movements";
import { route1 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { PointillismLab } from "@/components/client/PointillismLab";
import { VisitMark } from "@/components/client/VisitMark";
import { DotsCanvas } from "@/components/client/DotsCanvas";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const Paras = ({ list, lang }: { list: Record<Locale, string>[]; lang: Locale }) => (
  <>
    {list.map((p, i) => (
      <p key={i} className="mm-reveal" style={v({ "--i": i })} dangerouslySetInnerHTML={{ __html: p[lang] }} />
    ))}
  </>
);

/** La sala del Post-Impresionismo: del instante impresionista al color como emoción. */
export function PostImpCapsule({ lang }: { lang: Locale }) {
  const self = movementByTheme("postimpresionismo")!;
  const next = movementByTheme("bauhaus")!;
  const prev = movementByTheme("impresionismo")!;
  const before = getWork(c.before.work);
  const stop = route1.indexOf(self.id) + 1;
  const roman = ["I", "II", "III", "IV", "V"][stop - 1];
  const seurat = getWork(c.seurat.work);

  return (
    <>
      {/* ── Entrada ── */}
      <header className="cap-hero">
        <div className="mm-wrap cap-hero__grid">
          <div className="cap-hero__text">
            <Link className="cap-back" href={href(lang, "movements")}>
              <span aria-hidden="true">←</span> {c.hero.back[lang]}
            </Link>
            <p className="cap-hero__dates">{self.dates[lang]}</p>
            <h1 className={`mm-epoch-title cap-hero__title${self.name[lang].length > 12 ? " cap-hero__title--long" : ""}`}>{self.name[lang]}</h1>
            <p className="cap-hero__line">{c.hero.line[lang]}</p>
            <p className="cap-hero__meta">
              {c.readingMinutes} {c.hero.reading[lang]} <span aria-hidden="true">/</span> {lang === "es" ? "Laboratorio" : "Lab"}: <em>{self.lab?.[lang]}</em>
            </p>
          </div>
          <div className="cap-hero__art">
            <Artwork
              slug={c.hero.work}
              lang={lang}
              sizes="(min-width: 1024px) 45vw, 90vw"
              caption="credit"
              priority
              overlay={<DotsCanvas src={labPainting(c.hero.work, lang).src} mode="resolve" />}
            />
          </div>
        </div>
      </header>

      {/* ── I · De dónde viene: el Impresionismo, con su piel ── */}
      <section className="cap-before" aria-labelledby="cap-before" data-progress="view">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-before" html={c.before.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.before.paragraphs} lang={lang} />
          </div>
          <figure className="cap-before__frame cap-before__frame--soft" data-theme="impresionismo">
            <Artwork slug={c.before.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="none" />
            <figcaption className="mm-credit mm-credit--below">
              {before.artist[lang]}, <i>{before.title[lang]}</i>, {before.date[lang]} · {prev.name[lang]}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── II · Seurat: el cuadro se acerca hasta que aparecen los puntos ── */}
      <section className="cap-zoom" aria-labelledby="cap-seurat" data-progress="pin" style={v({ "--focus": c.seurat.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork
              slug={c.seurat.work}
              lang={lang}
              sizes="100vw"
              ratio="auto"
              focus={c.seurat.zoomFocus}
              caption="none"
              overlay={<DotsCanvas src={labPainting(c.seurat.work, lang).src} focus={c.seurat.zoomFocus} mode="scroll" />}
            />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
            <Split as="h2" id="cap-seurat" html={c.seurat.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.seurat.paragraphs} lang={lang} />
            <p className="mm-credit">
              {seurat.artist[lang]}, <i>{seurat.title[lang]}</i>, {seurat.date[lang]} · {museumName(seurat, lang)}
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── III · El laboratorio de los puntos ── */}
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
            <PointillismLab
              painting={labPainting(c.seurat.work, lang)}
              label={c.lab.label[lang]}
              hint={c.lab.hint[lang]}
              sizeLabel={c.lab.sizeLabel[lang]}
              modeLabel={c.lab.modeLabel[lang]}
              modes={{ mean: c.lab.modes.mean[lang], pure: c.lab.modes.pure[lang] }}
              noGl={c.lab.noGl[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── IV · Van Gogh ── */}
      <section className="cap-latour" aria-labelledby="cap-vangogh">
        <div className="mm-wrap cap-split cap-split--r">
          <div className="cap-split__text">
            <Split as="h2" id="cap-vangogh" html={c.vanGogh.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.vanGogh.paragraphs.slice(0, 1)} lang={lang} />
            {/* Naranja y azul se acercan hasta tocarse: el contraste del que habla el párrafo. */}
            <figure className="cap-pair mm-reveal" aria-label={c.vanGogh.pair[lang]}>
              <span className="cap-pair__a" aria-hidden="true" />
              <span className="cap-pair__b" aria-hidden="true" />
              <figcaption>{c.vanGogh.pair[lang]}</figcaption>
            </figure>
            <Paras list={c.vanGogh.paragraphs.slice(1)} lang={lang} />
          </div>
          <div className="cap-latour__art" data-progress="view">
            <Artwork slug={c.vanGogh.work} lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── V · Cézanne y Gauguin ── */}
      <section className="cap-others" aria-labelledby="cap-others">
        <div className="mm-wrap">
          <Split as="h2" id="cap-others" html={c.others.title[lang]} className="mm-epoch-title mm-l" />
          <div className="cap-others__grid">
            {c.others.items.map((it, i) => (
              <figure key={it.work} className="cap-others__item" style={v({ "--i": i })}>
                <Artwork slug={it.work} lang={lang} sizes="(min-width: 1024px) 38vw, 90vw" caption="credit" className="mm-mask" />
                <p className="mm-reveal">{it.text[lang]}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── VI · Lo que viene: la puerta a la siguiente sala ── */}
      <section className="cap-next" aria-labelledby="cap-next">
        <div className="mm-wrap cap-next__grid">
          <div>
            <Split as="h2" id="cap-next" html={c.next.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.next.text[lang]}</p>
          </div>
          <Link className="cap-door mm-textured mm-reveal" data-theme="bauhaus" data-fx="drift" href={`${href(lang, "movements")}/${next.slug[lang]}`}>
            <Artwork slug={next.work!} lang={lang} sizes="(min-width: 1024px) 34vw, 90vw" ratio="4 / 3" caption="none" />
            <span className="cap-door__text">
              <span className="cap-door__label">{c.next.stopLabel[lang]}</span>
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
              theme="postimpresionismo"
              number={`000${stop}`}
              work={c.hero.work}
              kicker={c.ticket.kicker[lang]}
              title={self.name[lang]}
              line={c.ticket.line[lang]}
              stamp={roman}
              className="cap-ticket__ticket"
              date={<VisitMark movement={self.id} lang={lang} savedLabel={c.ticket.saved[lang]} />}
            />
          </div>
        </div>
      </section>
    </>
  );
}
