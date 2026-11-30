import Link from "next/link";
import type { CSSProperties } from "react";
import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getWork, labPainting } from "@/lib/works";
import { movementByTheme } from "@/content/movements";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CandleLab } from "@/components/client/CandleLab";
import { HeroTorch } from "@/components/client/HeroTorch";
import { HeroRelief } from "@/components/client/HeroRelief";
import { RouteLine } from "@/components/client/RouteLine";

type P = { lang: Locale };
const Arrow = () => (
  <span className="mm-arrow" aria-hidden="true">
    →
  </span>
);
const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ───────── Hero: la primera firma ───────── */
export function Hero({ lang }: P) {
  const t = getDictionary(lang).hero;
  const cave = getWork("cueva-manos");
  return (
    <header className="lp-hero" data-progress="exit">
      <div className="lp-hero__img">
        <Artwork slug="cueva-manos" lang={lang} sizes="100vw" ratio="auto" caption="none" priority />
        {/* WebGL2: la antorcha ilumina el relieve de la roca. Sin WebGL2, queda la foto con la antorcha en CSS. */}
        <HeroRelief src={cave.sizes[cave.sizes.length - 1].src} focus={cave.focus} />
      </div>
      <HeroTorch />
      <p className="lp-hero__hint" aria-hidden="true">
        {t.torch}
      </p>
      <div className="lp-hero__copy mm-wrap">
        <Split as="h1" html={t.title} className="mm-epoch-title mm-xxl lp-hero__title" delay={200} />
        <div className="lp-hero__foot">
          <p className="mm-lead">{t.lead}</p>
          <div className="lp-hero__ctas">
            <Link className="mm-btn mm-btn--primary" href={href(lang, "journey")}>
              {t.primary} <Arrow />
            </Link>
            <Link className="mm-btn mm-btn--on-image" href={href(lang, "movements")}>
              {t.secondary}
            </Link>
          </div>
        </div>
      </div>
      <p className="mm-credit lp-hero__credit">
        {cave.title[lang]} · {cave.date[lang]}
        <br />
        {t.photo}:{" "}
        <a href={cave.url} target="_blank" rel="noopener noreferrer">
          {cave.photographer}
        </a>
        , Wikimedia Commons
      </p>
    </header>
  );
}

/* ───────── El porqué: el texto se entinta al leerlo ───────── */
export function Manifesto({ lang }: P) {
  const t = getDictionary(lang).manifesto;
  const frags: { slug: string; zoom?: number; ratio: string; shape?: string; speed: number }[] = [
    { slug: "cueva-manos-pared", ratio: "4 / 5", shape: "arch", speed: -1 },
    { slug: "la-tour-magdalena", ratio: "4 / 5", zoom: 1.6, speed: 1 },
    { slug: "seurat-grande-jatte", ratio: "1", zoom: 2.1, shape: "round", speed: -1 },
    { slug: "figura-cicladica", ratio: "3 / 4", speed: 1 },
  ];
  return (
    <section className="lp-section lp-manifesto-sec mm-textured" aria-labelledby="why" id="contenido">
      <div className="mm-wrap">
        <h2 className="mm-sr" id="why">
          {t.kicker}
        </h2>
        <div className="lp-manifesto">
          {t.lines.map((line, i) => {
            const f = frags[i];
            return (
              <div key={i} className={`lp-manifesto__row${i % 2 ? " lp-manifesto__row--r" : ""}`}>
                <Split html={line} mode="ink" className="mm-epoch-title" />
                <div className="lp-frag" data-progress="view" style={v({ "--speed": f.speed })}>
                  <Artwork
                    slug={f.slug}
                    lang={lang}
                    sizes="(min-width: 1024px) 320px, 60vw"
                    ratio={f.ratio}
                    zoom={f.zoom}
                    caption="credit"
                    className={`mm-mask${f.shape ? ` lp-shape--${f.shape}` : ""}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Cinta: las épocas pasan con el scroll ───────── */
export function Marquee({ lang }: P) {
  const names = getDictionary(lang).thread.items.slice(0, 6).map((i) => i.name);
  const run = [...names, ...names];
  return (
    <div className="lp-marquee" data-progress="view" aria-hidden="true">
      <div className="lp-marquee__row" data-fx="lean">
        {run.map((n, i) => (
          <span key={i} className={i % 2 ? "lp-marquee__em" : undefined}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Lámina I: la obra se abre hasta ocupar toda la pantalla ───────── */
export function Plate({ lang }: P) {
  const d = getDictionary(lang);
  const t = d.plate;
  const w = getWork("bruegel-segadores");
  const labels = lang === "es" ? { technique: "Técnica", museum: "Museo" } : { technique: "Medium", museum: "Museum" };
  return (
    <section className="lp-plate" aria-labelledby="plate">
      <div className="lp-plate__stage" data-progress="view">
        <Artwork slug="bruegel-segadores" lang={lang} sizes="100vw" ratio="auto" caption="none" className="lp-plate__media" />
      </div>
      <div className="mm-wrap lp-plate__text">
        <div className="lp-plate__head">
          <Split as="h2" id="plate" html={t.title} className="mm-epoch-title mm-l" />
        </div>
        <div className="lp-plate__aside">
          <p className="mm-body mm-reveal">{t.body}</p>
          <div className="mm-cartela mm-reveal" style={v({ "--i": 1 })}>
            <p className="mm-cartela__artist">{w.artist[lang]}</p>
            <p className="mm-cartela__title">
              {w.title[lang]}, <span>{w.date[lang]}</span>
            </p>
            <dl className="mm-cartela__meta mm-meta">
              <div>
                <dt>{labels.technique}</dt>
                <dd>{lang === "es" ? "Óleo sobre tabla" : "Oil on wood"}</dd>
              </div>
              <div>
                <dt>{labels.museum}</dt>
                <dd>
                  <a href={w.url} target="_blank" rel="noopener noreferrer">
                    The Met, New York
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mm-meta lp-pd">{d.artwork.publicDomain}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── El hilo: se recorre en horizontal mientras bajas ───────── */
export function Thread({ lang }: P) {
  const t = getDictionary(lang).thread;
  const thumbs = ["cueva-manos-pared", "kouros", "carnevale-nacimiento", "caravaggio-musicos", "monet-almiares", "kandinsky-improvisacion-30", null];
  return (
    <section className="lp-thread-sec" aria-labelledby="thread" data-progress="pin">
      <div className="lp-thread-sec__sticky">
        <div className="mm-wrap lp-thread-sec__head">
          <Split as="h2" id="thread" html={t.title} className="mm-epoch-title mm-l" />
        </div>
        <div className="lp-thread" data-track tabIndex={0} aria-label={t.hint}>
          <ol className="lp-thread__list">
            {t.items.map((item, i) => {
              const slug = thumbs[i];
              return (
                <li key={item.name} className={`lp-tl${slug ? "" : " lp-tl--you"}`} style={v({ "--i": i })}>
                  {slug ? (
                    <Artwork slug={slug} lang={lang} sizes="(min-width: 1024px) 26vw, 70vw" ratio={i % 2 ? "3 / 4" : "4 / 5"} caption="none" className="lp-tl__img" />
                  ) : (
                    <div className="lp-tl__img lp-tl__you" aria-hidden="true">
                      <span>{lang === "es" ? "Tu turno" : "Your turn"}</span>
                    </div>
                  )}
                  <div className="lp-tl__text">
                    <span className="mm-meta">{item.dates}</span>
                    <h3 className="lp-tl__name">{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                  {i === 0 && <span className="lp-tl__gap mm-meta">{t.gap} →</span>}
                </li>
              );
            })}
          </ol>
          <div className="lp-thread__bar" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Cómo funciona: tres pasos que se suceden mientras bajas ───────── */
export function HowItWorks({ lang }: P) {
  const t = getDictionary(lang).how;
  const cards = ["carnevale-nacimiento", "seurat-grande-jatte", "monet-almiares"];
  const tk = t.ticket;
  return (
    <section className="lp-how mm-textured" aria-labelledby="how" data-progress="pin" data-steps="3" data-step="0">
      <div className="lp-how__sticky">
        <div className="mm-wrap lp-how__grid">
          <div className="lp-how__copy">
            <Split as="h2" id="how" html={t.title} className="mm-epoch-title mm-l" />
            <ol className="lp-how__steps">
              {t.steps.map((s, i) => (
                <li key={s.title} className="lp-how__step" style={v({ "--i": i })}>
                  <span className="lp-how__num">{["I", "II", "III"][i]}</span>
                  <div>
                    <span className="mm-meta">{s.meta}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lp-how__stage">
            {/* I · Cápsula: tres obras en abanico y el tiempo de lectura */}
            <div className="lp-how__panel lp-how__panel--capsule">
              <div className="lp-capsule">
                {cards.map((slug, i) => (
                  <Artwork key={slug} slug={slug} lang={lang} sizes="(min-width: 1024px) 22vw, 50vw" ratio="4 / 5" caption="none" className={`lp-capsule__card lp-capsule__card--${i}`} />
                ))}
                <div className="lp-capsule__clock" aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" className="lp-capsule__track" />
                    <circle cx="60" cy="60" r="54" className="lp-capsule__fill" pathLength={1} />
                  </svg>
                  <span>
                    <b>4</b> {t.capsule.minutes}
                    <small>{t.capsule.reading}</small>
                  </span>
                </div>
              </div>
            </div>

            {/* II · Laboratorio: la vela del Barroco, funcionando */}
            <div className="lp-how__panel lp-how__panel--lab mm-textured" data-theme="barroco">
              <div className="mm-lab">
                <div className="mm-lab__head">
                  <h3 className="mm-lab__title">{t.lab.title}</h3>
                  <span className="mm-meta">{t.lab.meta}</span>
                </div>
                <CandleLab label={t.lab.label} hint={t.lab.hint} reachLabel={t.lab.reach} painting={labPainting("heda-bodegon", lang)} />
              </div>
            </div>

            {/* III · Ticket: la entrada sellada */}
            <div className="lp-how__panel lp-how__panel--ticket">
              <Ticket lang={lang} theme="barroco" number="0002" work="la-tour-magdalena" kicker={tk.kicker} title={tk.title} line={tk.line} stamp="II" className="lp-ticket" />
            </div>
          </div>
        </div>
        <div className="mm-wrap lp-how__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}

/* ───────── Empieza aquí: una ruta, no un calendario ───────── */
const COVER_WORK: Record<string, string> = {
  renacimiento: "carnevale-nacimiento",
  barroco: "la-tour-magdalena",
  impresionismo: "monet-almiares",
  postimpresionismo: "van-gogh-trigal",
  bauhaus: "kandinsky-improvisacion-30",
};

export function Route({ lang }: P) {
  const t = getDictionary(lang).expo;
  const numerals = ["I", "II", "III", "IV", "V"];
  return (
    <section className="lp-section lp-route-sec" aria-labelledby="expo" style={{ background: "var(--surface)" }}>
      <div className="mm-wrap">
        <div className="lp-head lp-route-sec__head">
          <div>
            <Split as="h2" id="expo" html={t.title} className="mm-epoch-title mm-l" />
          </div>
          <div className="lp-route-sec__aside mm-reveal">
            <p className="mm-lead">{t.lead}</p>
            <Link className="mm-btn mm-btn--text" href={href(lang, "movements")}>
              {t.all} <Arrow />
            </Link>
          </div>
        </div>
        <div className="lp-expo-wrap" data-progress="view">
          <RouteLine />
          <div className="lp-expo">
          {t.covers.map((c, i) => (
            <Link
              key={c.theme}
              className={`mm-cover mm-textured mm-reveal lp-cover lp-cover--${c.theme}${i === 4 ? " mm-cover--wide" : ""}`}
              data-theme={c.theme}
              href={`${href(lang, "movements")}/${movementByTheme(c.theme)?.slug[lang] ?? ""}`}
            >
              <span className="lp-cover__pin" data-stop aria-hidden="true" />
              <div className="lp-cover__frame" data-fx="drift">
                <Artwork slug={COVER_WORK[c.theme]} lang={lang} sizes="(min-width: 1024px) 50vw, 100vw" ratio={i === 4 ? "16 / 10" : "4 / 3"} caption="none" />
              </div>
              <div className="mm-cover__text">
                <div className="mm-cover__row">
                  <span className="lp-cover__day">
                    {t.stop} {numerals[i]}
                  </span>
                  <span className="mm-meta">{c.dates}</span>
                </div>
                <h3 className="mm-epoch-title mm-cover__title">{c.name}</h3>
                <p>{c.text}</p>
                <span className="mm-meta lp-cover__lab">
                  {t.labPrefix}: {c.lab} <Arrow />
                </span>
              </div>
            </Link>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ───────── Gratis y abierto: las promesas junto a una obra que las prueba ───────── */
export function OpenSection({ lang }: P) {
  const t = getDictionary(lang).open;
  return (
    <section className="lp-section mm-textured" aria-labelledby="open">
      <div className="mm-wrap lp-open2">
        <div className="lp-open2__copy">
          <Split as="h2" id="open" html={t.title} className="mm-epoch-title mm-l" />
          <ul className="lp-open2__list">
            {t.items.map((it, i) => (
              <li key={it.title} className="mm-reveal" style={v({ "--i": i })}>
                <strong>{it.title}</strong>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
          <div className="lp-hero__ctas mm-reveal">
            <a className="mm-btn mm-btn--secondary" href="#">
              {t.support}
            </a>
            <a className="mm-btn mm-btn--text" href="https://github.com/museoMundi/museoMundi">
              {t.github} <Arrow />
            </a>
          </div>
        </div>
        <div className="lp-open2__art" data-progress="view">
          <Artwork slug="cueva-manos-pared" lang={lang} sizes="(min-width: 1024px) 40vw, 90vw" ratio="4 / 5" caption="none" className="mm-mask" />
          <p className="mm-credit mm-credit--below">{t.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Cierre: collage con parallax ───────── */
export function Close({ lang }: P) {
  const t = getDictionary(lang).close;
  return (
    <section className="mm-wrap lp-close" aria-label={t.cta}>
      <div className="lp-close__grid">
        <div className="lp-close__copy">
          <Split as="h2" html={t.title} className="mm-epoch-title mm-xl" />
          <div className="mm-reveal">
            <Link className="mm-btn mm-btn--primary" href={href(lang, "journey")}>
              {t.cta} <Arrow />
            </Link>
          </div>
        </div>
        <div className="lp-close__collage" data-progress="view">
          <Artwork slug="rembrandt-aristoteles" lang={lang} sizes="(min-width: 1024px) 26vw, 66vw" ratio="4 / 5" caption="credit" className="lp-close__a mm-mask" />
          <Artwork slug="van-gogh-autorretrato" lang={lang} sizes="(min-width: 1024px) 20vw, 50vw" ratio="4 / 5" caption="credit" className="lp-close__b mm-mask lp-shape--arch" />
          <Artwork slug="mondrian-rombo" lang={lang} sizes="(min-width: 1024px) 12vw, 30vw" ratio="1" caption="none" className="lp-close__c mm-mask" />
        </div>
      </div>
    </section>
  );
}

