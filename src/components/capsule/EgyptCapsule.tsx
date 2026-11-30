import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { egipto as c } from "@/content/capsules/egipto";
import { movements } from "@/content/movements";
import { route2 } from "@/content/routes";
import { getWork, labPainting, museumName } from "@/lib/works";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CanonLab } from "@/components/client/CanonLab";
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

/**
 * La estatua partida en fragmentos (5 × 7) que vuelven a su sitio con el scroll (--p del contenedor).
 * Cada fragmento lleva su desplazamiento, giro y retardo fijos (calculados, no aleatorios: igual en servidor y cliente).
 */
function Shards({ src }: { src: string }) {
  const cols = 5;
  const rows = 7;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const i = r * cols + col;
      const n = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const m = (Math.sin(i * 78.233) * 12345.6789) % 1;
      tiles.push(
        <span
          key={i}
          style={v({
            "--x": `${(col / (cols - 1)) * 100}%`,
            "--y": `${(r / (rows - 1)) * 100}%`,
            "--l": `${(col / cols) * 100}%`,
            "--t": `${(r / rows) * 100}%`,
            "--dx": `${((col - 2) * 40 + n * 60).toFixed(1)}px`,
            "--dy": `${((r - 3) * 30 + m * 70 + 40).toFixed(1)}px`,
            "--rot": `${(n * 40).toFixed(1)}deg`,
            "--d": (Math.abs(m) * 0.25).toFixed(3),
          })}
        />,
      );
    }
  }
  return (
    <span className="eg-shards__set" style={v({ "--src": `url(${src})`, "--cols": cols, "--rows": rows })} aria-hidden="true">
      {tiles}
    </span>
  );
}

/** La sala del Antiguo Egipto: imágenes para la eternidad, el canon de la cuadrícula y el papiro del viaje. */
export function EgyptCapsule({ lang }: { lang: Locale }) {
  const self = movements.find((m) => m.id === "egipto")!;
  const next = movements.find((m) => m.id === "grecia")!;
  const stop = route2.indexOf(self.id) + 1;
  const papyrus = getWork(c.papyrus.work);
  const sketch = getWork(c.lab.sketch.work);
  const statue = getWork(c.eternity.work);

  return (
    <>
      {/* ── Entrada: la pintura de Menna se abre de lado a lado, como una pared que se descubre ── */}
      <header className="cap-hero eg-hero">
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
          <div className="cap-hero__art eg-hero__art">
            <Artwork slug={c.hero.work} lang={lang} sizes="(min-width: 1024px) 50vw, 92vw" caption="credit" priority />
          </div>
        </div>
      </header>

      {/* ── I · Para la eternidad: Hatshepsut ── */}
      <section className="cap-latour" aria-labelledby="cap-eternity">
        <div className="mm-wrap cap-split">
          <div className="cap-split__text">
            <Split as="h2" id="cap-eternity" html={c.eternity.title[lang]} className="mm-epoch-title mm-l" />
            <Paras list={c.eternity.paragraphs} lang={lang} />
          </div>
          {/* La estatua se recompone con el scroll, como se recompuso a partir de fragmentos. */}
          <div className="eg-statue" data-progress="read">
            <Artwork
              slug={c.eternity.work}
              lang={lang}
              sizes="(min-width: 1024px) 34vw, 80vw"
              caption="credit"
              mediaClassName="eg-shards"
              overlay={<Shards src={statue.sizes.find((x) => x.width >= 1280)?.src ?? statue.sizes[0].src} />}
            />
          </div>
        </div>
      </section>

      {/* ── Zoom anclado: música y vida en la tumba de Najt ── */}
      <section className="cap-zoom" aria-labelledby="cap-eg-zoom" data-progress="pin" style={v({ "--focus": c.zoom.zoomFocus })}>
        <div className="cap-zoom__sticky">
          <div className="cap-zoom__img">
            <Artwork slug={c.zoom.work} lang={lang} sizes="100vw" ratio="auto" focus={c.zoom.zoomFocus} caption="none" />
          </div>
          <div className="mm-wrap cap-zoom__text">
            <div className="cap-zoom__card">
              <Split as="h2" id="cap-eg-zoom" html={c.zoom.title[lang]} className="mm-epoch-title mm-l" />
              <Paras list={c.zoom.paragraphs} lang={lang} />
              <p className="mm-credit">
                {getWork(c.zoom.work).artist[lang]}, <i>{getWork(c.zoom.work).title[lang]}</i>, {getWork(c.zoom.work).date[lang]} · {museumName(getWork(c.zoom.work), lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── II · El laboratorio del canon, con el boceto real como prueba ── */}
      <section className="cap-lab" aria-labelledby="cap-lab">
        <div className="mm-wrap cap-lab__grid">
          <div className="cap-lab__text">
            <Split as="h2" id="cap-lab" html={c.lab.title[lang]} className="mm-epoch-title mm-l" />
            <p className="mm-reveal">{c.lab.intro[lang]}</p>
            <figure className="eg-sketch mm-reveal">
              <Artwork slug={c.lab.sketch.work} lang={lang} sizes="160px" caption="none" />
              <figcaption>
                <p>{c.lab.sketch.text[lang]}</p>
                <p className="mm-credit">
                  <i>{sketch.title[lang]}</i>, {sketch.date[lang]} · {museumName(sketch, lang)}
                </p>
              </figcaption>
            </figure>
          </div>
          <div className="mm-lab cap-lab__lab mm-reveal">
            <div className="mm-lab__head">
              <h3 className="mm-lab__title">{c.lab.labTitle[lang]}</h3>
            </div>
            <CanonLab
              painting={labPainting(c.hero.work, lang)}
              label={c.lab.label[lang]}
              gridLabel={c.lab.gridLabel[lang]}
              partsLabel={c.lab.partsLabel[lang]}
              parts={c.lab.parts.map((p) => ({ id: p.id, name: p.name[lang], text: p.text[lang], shape: p.shape }))}
              gridText={c.lab.gridText[lang]}
            />
          </div>
        </div>
      </section>

      {/* ── III · El papiro se desenrolla de lado mientras bajas ── */}
      <section className="eg-papyrus" aria-labelledby="cap-papyrus" data-progress="pin">
        <div className="eg-papyrus__sticky">
          <div className="mm-wrap eg-papyrus__head">
            <Split as="h2" id="cap-papyrus" html={c.papyrus.title[lang]} className="mm-epoch-title mm-l" />
            <div className="eg-papyrus__paras">
              <Paras list={c.papyrus.paragraphs} lang={lang} />
            </div>
          </div>
          <div className="eg-papyrus__track" data-track>
            <div className="eg-papyrus__roll" style={v({ "--r": papyrus.ratio, "--media": papyrus.color })}>
              {/* eslint-disable-next-line @next/next/no-img-element -- tamaños generados en pnpm works */}
              <img
                src={papyrus.sizes[papyrus.sizes.length - 1].src}
                srcSet={papyrus.sizes.map((s) => `${s.src} ${s.width}w`).join(", ")}
                sizes="300vw"
                alt={`${papyrus.title[lang]}, ${papyrus.date[lang]}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <p className="mm-wrap mm-credit eg-papyrus__credit">
            <i>{papyrus.title[lang]}</i>, {papyrus.date[lang]} · {museumName(papyrus, lang)}
          </p>
        </div>
      </section>

      {/* ── IV · La vida de todos los días: registros y maquetas ── */}
      <section className="eg-life" aria-labelledby="cap-life">
        <div className="mm-wrap">
          <div className="eg-life__head">
            <Split as="h2" id="cap-life" html={c.life.title[lang]} className="mm-epoch-title mm-l" />
            <div className="eg-life__paras">
              <Paras list={c.life.paragraphs} lang={lang} />
            </div>
          </div>
          <div className="eg-life__works">
            {/* Los registros se leen uno a uno, como renglones, mientras bajas. */}
            <div className="eg-registers" data-progress="view">
              <Artwork
                slug={c.life.works[0]}
                lang={lang}
                sizes="(min-width: 1024px) 60vw, 92vw"
                caption="credit"
                className="mm-mask"
                overlay={
                  <>
                    <span className="eg-registers__band eg-registers__band--top" aria-hidden="true" />
                    <span className="eg-registers__band eg-registers__band--bottom" aria-hidden="true" />
                  </>
                }
              />
              <ol className="eg-registers__labels">
                {c.life.registers.map((r, i) => (
                  <li key={i}>{r[lang]}</li>
                ))}
              </ol>
            </div>
            <Artwork slug={c.life.works[1]} lang={lang} sizes="(min-width: 1024px) 30vw, 92vw" caption="credit" className="mm-mask" />
          </div>
        </div>
      </section>

      {/* ── V · Lo que viene: Grecia, en preparación ── */}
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
              theme="egipto"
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
