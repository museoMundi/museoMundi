import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getWork, labPainting, museumName } from "@/lib/works";
import { movements } from "@/content/movements";
import { Artwork } from "@/components/Artwork";
import { Split } from "@/components/Split";
import { Ticket } from "@/components/Ticket";
import { CandleLab } from "@/components/client/CandleLab";
import { HeroTorch } from "@/components/client/HeroTorch";
import { HeroRelief } from "@/components/client/HeroRelief";
import { SprayReveal } from "@/components/client/SprayReveal";
import { HomeProgress } from "@/components/client/HomeProgress";
import { CanonLab } from "@/components/client/CanonLab";
import { GlassLab } from "@/components/client/GlassLab";
import { PerspectiveLab } from "@/components/client/PerspectiveLab";
import { GridLab } from "@/components/client/GridLab";
import { egipto } from "@/content/capsules/egipto";
import { gotico } from "@/content/capsules/gotico";
import { renacimiento } from "@/content/capsules/renacimiento";
import { bauhaus } from "@/content/capsules/bauhaus";

type P = { lang: Locale };
const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const roomName = (lang: Locale, id: string) => movements.find((x) => x.id === id)!.name[lang];
const roomHref = (lang: Locale, id: string) => {
  const m = movements.find((x) => x.id === id)!;
  return `${href(lang, "movements")}/${m.slug[lang]}`;
};

/**
 * Cada sección de la portada es una sala de una época: lleva su piel (data-theme) y el nombre y las fechas de su
 * movimiento, que muestra la cartela fija (EraLabel). Sin movimiento, la piel base del museo: hoy.
 */
function era(lang: Locale, id?: string) {
  if (!id) {
    const today = getDictionary(lang).thread.items[6];
    return { "data-era": today.name, "data-era-dates": today.dates };
  }
  const m = movements.find((x) => x.id === id)!;
  return { "data-era": m.name[lang], "data-era-dates": m.dates[lang], "data-theme": m.theme };
}

/* ───────── Entrada: la cueva ─────────
   Una pared a oscuras que se ilumina con la antorcha. Al bajar se camina hacia el fondo de la cueva, cada pared más
   antigua que la anterior, y al final se sale a la luz del día. Ver «Entrada: la cueva» en landing.css. */
const CAVE_WALLS = ["cueva-manos", "altamira-bisonte", "lascaux-uros", "chauvet-leones"];

export function Hero({ lang }: P) {
  const t = getDictionary(lang).hero;
  const first = getWork(CAVE_WALLS[0]);
  return (
    <header className="lp-cave" data-progress="pin" data-header-over>
      <div className="lp-cave__stage" data-torch>
        <div className="lp-cave__track">
          {CAVE_WALLS.map((slug, i) => (
            <Artwork
              key={slug}
              slug={slug}
              lang={lang}
              sizes="100vw"
              ratio="auto"
              caption="none"
              priority={i === 0}
              eager
              className="lp-cave__wall"
              /* WebGL2: en la primera pared la antorcha ilumina el relieve de la roca. Sin WebGL2, queda la antorcha en CSS. */
              overlay={i === 0 ? <HeroRelief src={first.sizes[first.sizes.length - 1].src} focus={first.focus} /> : undefined}
              style={v({ "--i": i })}
            />
          ))}
        </div>
        <HeroTorch />
        <h1 className="lp-cave__title">
          {t.title.map((line, i) => (
            <span key={line} style={v({ "--l": i })}>
              {line}
            </span>
          ))}
        </h1>
        <p className="lp-cave__hint" aria-hidden="true">
          <span className="lp-cave__hint-mouse">{t.hint}</span>
          <span className="lp-cave__hint-touch">{t.hintTouch}</span>
        </p>
        {/* Para quien no quiere el paseo: directo al museo. */}
        <a className="lp-cave__skip" href="#contenido">
          {t.skip}
        </a>
        <ol className="lp-cave__labels">
          {CAVE_WALLS.map((slug, i) => {
            const w = getWork(slug);
            const place = museumName(w, lang).replace(/\s*\((foto|photo): Wikimedia Commons\)/, "");
            return (
              <li key={slug} className="lp-cave__label" style={v({ "--i": i })}>
                {/* La primera pared ya la cuenta el titular: su frase entra al empezar a caminar. */}
                <p className="lp-cave__line">{t.walls[i]}</p>
                <p className="lp-cave__credit">
                  {w.title[lang]}, {w.date[lang]}.{" "}
                  {place !== "Wikimedia Commons" && `${place}. `}
                  {t.photo}:{" "}
                  <a href={w.url} target="_blank" rel="noopener noreferrer">
                    {w.photographer}
                  </a>
                  , Wikimedia Commons
                </p>
              </li>
            );
          })}
        </ol>
        {/* Regla del tiempo: cuanto más adentro de la cueva, más atrás en el tiempo. */}
        <div className="lp-cave__depth" aria-hidden="true">
          <p className="lp-cave__depth-title">{t.deeper}</p>
          <ol>
            {CAVE_WALLS.map((slug, i) => (
              <li key={slug} style={v({ "--i": i })}>
                {getWork(slug).date[lang]}
              </li>
            ))}
          </ol>
        </div>
        <div className="lp-cave__day">
          <div className="mm-wrap lp-cave__day-inner">
            <p className="lp-cave__lead">{t.lead}</p>
            <div className="lp-hero__ctas">
              <Link className="mm-btn mm-btn--primary" href={href(lang, "journey")}>
                {t.primary}
              </Link>
              <Link className="mm-btn mm-btn--secondary" href={href(lang, "movements")}>
                {t.secondary}
              </Link>
            </div>
            <HomeProgress
              rooms={movements.filter((m) => m.status === "open").map((m) => ({ id: m.id, name: m.name[lang], href: roomHref(lang, m.id) }))}
              backLabel={t.progressBack}
              countLabel={t.progressCount}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

/* ───────── El porqué: el texto se entinta al leerlo ───────── */
export function Manifesto({ lang }: P) {
  const t = getDictionary(lang).manifesto;
  const frags: { slug: string; zoom?: number; ratio: string; shape?: string; speed: number }[] = [
    { slug: "cueva-manos-pared", ratio: "4 / 5", shape: "arch", speed: -1 },
    { slug: "hatshepsut", ratio: "4 / 5", speed: 1 },
    { slug: "menna-cosecha", ratio: "1", zoom: 1.8, shape: "round", speed: -1 },
    { slug: "kouros", ratio: "3 / 4", speed: 1 },
  ];
  return (
    <section className="lp-section lp-manifesto-sec mm-textured" aria-labelledby="why" id="contenido" {...era(lang, "egipto")}>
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

/* ───────── Lámina I: la obra se abre hasta ocupar toda la pantalla ───────── */
export function Plate({ lang }: P) {
  const d = getDictionary(lang);
  const t = d.plate;
  const w = getWork("bruegel-segadores");
  const labels = lang === "es" ? { technique: "Técnica", museum: "Museo" } : { technique: "Medium", museum: "Museum" };
  return (
    <section className="lp-plate mm-textured" aria-labelledby="plate" {...era(lang, "renacimiento")}>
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

/* ───────── Cómo funciona: tres pasos que se suceden mientras bajas ───────── */
export function HowItWorks({ lang }: P) {
  const t = getDictionary(lang).how;
  // Tres obras barrocas colgadas en la pared oscura de la sala, con marco dorado.
  const cards = ["rembrandt-aristoteles", "la-tour-magdalena", "vermeer-jarra"];
  const tk = t.ticket;
  return (
    <section className="lp-how mm-textured" aria-labelledby="how" data-progress="pin" data-steps="3" data-step="0" {...era(lang, "barroco")}>
      <div className="lp-how__sticky">
        <div className="mm-wrap lp-how__grid">
          <div className="lp-how__copy">
            <Split as="h2" id="how" html={t.title} className="mm-epoch-title mm-l" />
            <ol className="lp-how__steps">
              {t.steps.map((s, i) => (
                <li key={s.title} className="lp-how__step" style={v({ "--i": i })}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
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
              </div>
            </div>

            {/* II · Laboratorio: la vela del Barroco, funcionando */}
            <div className="lp-how__panel lp-how__panel--lab mm-textured" data-theme="barroco">
              <div className="mm-lab">
                <div className="mm-lab__head">
                  <h3 className="mm-lab__title">{t.lab.title}</h3>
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

/* ───────── Todas las salas: un pasillo de puertas, de la cueva al Surrealismo ─────────
   Sale del catálogo (content/movements.ts): cada sala abierta es una puerta con su propia piel de época.
   En escritorio el pasillo se recorre en horizontal mientras bajas; en móvil, con el dedo. */
export function Rooms({ lang }: P) {
  const t = getDictionary(lang).rooms;
  const open = movements.filter((m) => m.status === "open" && m.work);
  return (
    <section className="lp-rooms mm-textured" aria-labelledby="rooms" data-progress="pin" {...era(lang, "impresionismo")}>
      <div className="lp-rooms__sticky">
        <div className="mm-wrap lp-rooms__head">
          <Split as="h2" id="rooms" html={t.title.replace("{n}", String(open.length))} className="mm-epoch-title mm-l" />
          <div className="lp-rooms__aside">
            <p>{t.lead}</p>
            <div className="lp-hero__ctas">
              <Link className="mm-btn mm-btn--secondary" href={href(lang, "journey")}>
                {t.journey}
              </Link>
              <Link className="mm-btn mm-btn--text" href={href(lang, "movements")}>
                {t.all}
              </Link>
            </div>
          </div>
        </div>
        <div className="lp-rooms__rail" data-track>
          <ol className="lp-rooms__list">
            {open.map((m, i) => (
              <li key={m.id} className="lp-door mm-textured" data-theme={m.theme} data-room={m.id} data-visited-label={t.visited} style={v({ "--i": i })}>
                <Link className="lp-door__link" href={`${href(lang, "movements")}/${m.slug[lang]}`}>
                  <Artwork slug={m.work!} lang={lang} sizes="(min-width: 1024px) 16vw, 56vw" ratio="3 / 4" caption="none" eager className="lp-door__img" />
                  <span className="lp-door__dates">{m.dates[lang]}</span>
                  <span className="lp-door__name">{m.name[lang]}</span>
                  <span className="lp-door__line">{m.line[lang]}</span>
                  {m.lab && (
                    <span className="lp-door__lab">
                      {t.lab}: {m.lab[lang]}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── Gratis y abierto: las promesas junto a una obra que las prueba ───────── */
export function OpenSection({ lang }: P) {
  const t = getDictionary(lang).open;
  return (
    <section className="lp-section lp-open-sec mm-textured" aria-labelledby="open" {...era(lang, "bauhaus")}>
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
            <a className="mm-btn mm-btn--secondary" href="https://github.com/museoMundi/museoMundi" target="_blank" rel="noopener noreferrer">
              {t.github}
            </a>
          </div>
        </div>
        {/* La sala Bauhaus se prueba: componer con primarios, como en su laboratorio. */}
        <div className="lp-open2__art mm-lab">
          <div className="mm-lab__head">
            <h3 className="mm-lab__title">{bauhaus.lab.labTitle[lang]}</h3>
          </div>
          <GridLab
            label={bauhaus.lab.label[lang]}
            hint={bauhaus.lab.hint[lang]}
            toolsLabel={bauhaus.lab.tools[lang]}
            splitLabel={bauhaus.lab.split[lang]}
            colorLabels={{
              red: bauhaus.lab.colors.red[lang],
              yellow: bauhaus.lab.colors.yellow[lang],
              blue: bauhaus.lab.colors.blue[lang],
              white: bauhaus.lab.colors.white[lang],
              black: bauhaus.lab.colors.black[lang],
            }}
            resetLabel={bauhaus.lab.reset[lang]}
            cellLabel={bauhaus.lab.cell[lang]}
          />
          <Link className="mm-btn mm-btn--text lp-roomlab__enter" href={roomHref(lang, "bauhaus")}>
            {getDictionary(lang).rooms.enter}: {roomName(lang, "bauhaus")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── Cierre: collage con parallax ───────── */
export function Close({ lang }: P) {
  const t = getDictionary(lang).close;
  return (
    <section className="lp-close-sec" aria-label={t.cta} {...era(lang)}>
      <div className="mm-wrap lp-close">
      <div className="lp-close__grid">
        <div className="lp-close__copy">
          <Split as="h2" html={t.title} className="mm-epoch-title mm-xl" />
          <div className="mm-reveal">
            <Link className="mm-btn mm-btn--primary" href={href(lang, "journey")}>
              {t.cta}
            </Link>
          </div>
        </div>
        <div className="lp-close__collage" data-progress="view">
          <Artwork slug="rembrandt-aristoteles" lang={lang} sizes="(min-width: 1024px) 26vw, 66vw" ratio="4 / 5" caption="credit" className="lp-close__a mm-mask" />
          <Artwork slug="van-gogh-autorretrato" lang={lang} sizes="(min-width: 1024px) 20vw, 50vw" ratio="4 / 5" caption="credit" className="lp-close__b mm-mask lp-shape--arch" />
          <Artwork slug="mondrian-rombo" lang={lang} sizes="(min-width: 1024px) 12vw, 30vw" ratio="1" caption="none" className="lp-close__c mm-mask" />
        </div>
      </div>
      </div>
    </section>
  );
}


/* ───────── Umbral entre salas ─────────
   Antes de cada sala, una franja ancha de una de sus obras con el nombre de la época: se cruza como una puerta.
   La obra se desplaza un poco dentro del marco (data-fx="drift") y la franja se abre al entrar en pantalla. */
export function Threshold({ lang, id, work, focus }: P & { id: string; work: string; focus?: string }) {
  const m = movements.find((x) => x.id === id)!;
  return (
    <div className="lp-threshold" aria-hidden="true" data-progress="view" {...era(lang, id)}>
      <div className="lp-threshold__frame" data-fx="drift">
        <Artwork slug={work} lang={lang} sizes="100vw" ratio="auto" focus={focus} caption="none" />
      </div>
      <p className="lp-threshold__name">
        <span>{m.name[lang]}</span>
        <small>{m.dates[lang]}</small>
      </p>
    </div>
  );
}

/* ───────── Sala con laboratorio ─────────
   Texto a un lado y el laboratorio de la sala al otro: la portada deja probar cada época, no solo mirarla.
   Los textos salen de la cápsula de la sala, así que la portada y la sala dicen lo mismo. */
function RoomLab({ lang, id, title, intro, labTitle, children }: P & { id: string; title: string; intro: string; labTitle: string; children: ReactNode }) {
  return (
    <section className={`lp-roomlab lp-roomlab--${id} mm-textured`} aria-labelledby={`lab-${id}`} {...era(lang, id)}>
      <div className="mm-wrap lp-roomlab__grid">
        <div className="lp-roomlab__copy">
          <Split as="h2" id={`lab-${id}`} html={title} className="mm-epoch-title mm-l" />
          <p className="mm-body mm-reveal">{intro}</p>
          <Link className="mm-btn mm-btn--text mm-reveal" href={roomHref(lang, id)}>
            {getDictionary(lang).rooms.enter}: {roomName(lang, id)}
          </Link>
        </div>
        <div className="mm-lab lp-roomlab__lab mm-reveal">
          <div className="mm-lab__head">
            <h3 className="mm-lab__title">{labTitle}</h3>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

export function EgyptRoom({ lang }: P) {
  const c = egipto.lab;
  return (
    <RoomLab lang={lang} id="egipto" title={c.title[lang]} intro={c.intro[lang]} labTitle={c.labTitle[lang]}>
      <CanonLab
        painting={labPainting(egipto.hero.work, lang)}
        label={c.label[lang]}
        gridLabel={c.gridLabel[lang]}
        partsLabel={c.partsLabel[lang]}
        parts={c.parts.map((p) => ({ id: p.id, name: p.name[lang], text: p.text[lang], shape: p.shape }))}
        gridText={c.gridText[lang]}
      />
    </RoomLab>
  );
}

export function GothicRoom({ lang }: P) {
  const c = gotico.lab;
  return (
    <RoomLab lang={lang} id="gotico" title={c.title[lang]} intro={c.intro[lang]} labTitle={c.labTitle[lang]}>
      <GlassLab painting={labPainting(gotico.hero.work, lang)} label={c.label[lang]} hint={c.hint[lang]} hourLabel={c.hourLabel[lang]} hours={c.hours[lang] as [string, string, string]} />
    </RoomLab>
  );
}

export function RenaissanceRoom({ lang }: P) {
  const c = renacimiento.lab;
  return (
    <RoomLab lang={lang} id="renacimiento" title={c.title[lang]} intro={c.intro[lang]} labTitle={c.labTitle[lang]}>
      <PerspectiveLab
        label={c.label[lang]}
        hint={c.hint[lang]}
        depthLabel={c.depthLabel[lang]}
        linesLabel={c.linesLabel[lang]}
        pointLabel={c.point[lang]}
        horizonLabel={c.horizon[lang]}
      />
    </RoomLab>
  );
}

/* ───────── Pantalla de carga: una mano real, soplada en la oscuridad ───────── */
export function LoaderArt({ lang }: P) {
  const t = getDictionary(lang).hero;
  return (
    <div className="lp-loader__inner">
      <Artwork
        slug="cueva-manos-pared"
        lang={lang}
        sizes="240px"
        ratio="1"
        zoom={2.4}
        focus="38% 42%"
        caption="none"
        priority
        className="lp-loader__hand"
        overlay={<SprayReveal origin={[0.5, 0.55]} color="#0d0906" duration={1500} />}
      />
      <p className="lp-loader__brand">
        Museo <i>Mundi</i>
      </p>
      <p className="lp-loader__line">{t.loading}</p>
      <p className="lp-loader__credit">{t.loadingCredit}</p>
    </div>
  );
}
