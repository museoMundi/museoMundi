import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getWork } from "@/lib/works";
import { Artwork } from "@/components/Artwork";

const GITHUB_URL = "https://github.com/museoMundi/museoMundi";

/** Pintura que rellena el nombre gigante del pie: una distinta en cada página. */
export type FooterMark = { work: string; focus?: string };

export function Footer({ lang, mark }: { lang: Locale; mark: FooterMark }) {
  const d = getDictionary(lang);
  const t = d.footer;
  const w = getWork(mark.work);
  return (
    <footer className="mm-footer mm-textured">
      <div className="mm-wrap mm-grid">
        <div className="mm-footer__support">
          <Link className="mm-wordmark" href={href(lang)} style={{ fontSize: 28 }}>
            Museo <i>Mundi</i>
          </Link>
          <p className="mm-body" style={{ margin: 0, color: "var(--ink-muted)" }}>
            {t.support}
          </p>
          <div className="lp-hero__ctas">
            <a className="mm-btn mm-btn--primary" href="#">
              {t.donate}
            </a>
            <span className="mm-btn mm-btn--secondary" aria-disabled="true">
              {t.patrons}
            </span>
          </div>
        </div>
        <div className="mm-footer__cols">
          <div>
            <h3>{t.museum}</h3>
            <ul>
              <li><Link href={href(lang, "movements")}>{d.nav.movements}</Link></li>
              <li><Link href={href(lang, "artists")}>{d.nav.artists}</Link></li>
              <li><Link href={href(lang, "journey")}>{d.nav.journey}</Link></li>
            </ul>
          </div>
          <div>
            <h3>{t.community}</h3>
            <ul>
              <li><a href={GITHUB_URL}>GitHub</a></li>
              <li><a href={GITHUB_URL}>{t.translate}</a></li>
              <li><Link href={href(lang, "about")}>{d.nav.about}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mm-footer__base">
          <span className="mm-meta">{t.base}</span>
          <span className="mm-meta">museomundi.com</span>
        </div>
        {/* Bloque final: un recuadro centrado con una franja larga de una pintura icónica y el nombre del museo encima. Una obra distinta en cada página. */}
        <div className="lp-footmark__frame">
        <div className="lp-footmark mm-reveal" data-fx="drift">
          <Artwork slug={mark.work} lang={lang} sizes="100vw" ratio="auto" focus={mark.focus} caption="none" className="lp-footmark__img" />
          <p className="lp-footmark__name" aria-label="Museo Mundi">
            <span aria-hidden="true">
              Museo <i>Mundi</i>
            </span>
          </p>
        </div>
        <p className="lp-footmark__credit">
          {w.artist[lang]}, <i>{w.title[lang]}</i>, {w.date[lang]} · {w.museum}
        </p>
        </div>
      </div>
    </footer>
  );
}

