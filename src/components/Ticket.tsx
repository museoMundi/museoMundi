import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { Artwork } from "@/components/Artwork";

type Props = {
  lang: Locale;
  theme: string;
  number: string;
  work: string;
  kicker: string;
  title: string;
  line: string;
  /** Numeral del sello (la parada de la ruta). */
  stamp: string;
  className?: string;
  /** Campo "Fecha": lo rellena el cliente con la fecha de la visita. */
  date?: ReactNode;
};

const L = {
  es: { label: "Ticket de museo", visit: "Visita", admits: "Admite", admitsValue: "1 mirada", date: "Fecha", seen: "Visto" },
  en: { label: "Museum ticket", visit: "Visit", admits: "Admits", admitsValue: "1 pair of eyes", date: "Date", seen: "Seen" },
};

/** Entrada de museo con la piel de su época. Mide todo en cqi: el mismo marcado sirve a 1080 px (para compartir) o a 440 px en la página. */
export function Ticket({ lang, theme, number, work, kicker, title, line, stamp, className, date }: Props) {
  const t = L[lang];
  return (
    <article className={["mm-ticket", className].filter(Boolean).join(" ")} data-theme={theme} aria-label={t.label}>
      <div className="mm-ticket__top">
        <span className="mm-ticket__brand">
          Museo <i>Mundi</i>
        </span>
        <span className="mm-ticket__no">N.º {number}</span>
      </div>
      <div className="mm-ticket__art">
        <Artwork slug={work} lang={lang} sizes="440px" ratio="auto" caption="none" />
      </div>
      <div className="mm-ticket__body">
        <span className="mm-ticket__kicker">{kicker}</span>
        <p className="mm-ticket__title">{title}</p>
        <p className="mm-ticket__line">{line}</p>
      </div>
      <div className="mm-ticket__perf" aria-hidden="true" />
      <dl className="mm-ticket__stub">
        {date !== undefined ? (
          <div className="mm-ticket__field">
            <dt>{t.date}</dt>
            <dd>{date}</dd>
          </div>
        ) : (
          <div className="mm-ticket__field">
            <dt>{t.visit}</dt>
            <dd>4 min</dd>
          </div>
        )}
        <div className="mm-ticket__field">
          <dt>{t.admits}</dt>
          <dd>{t.admitsValue}</dd>
        </div>
        <div className="mm-ticket__stamp lp-ticket__stamp" aria-hidden="true">
          <span>
            {t.seen}
            <b>{stamp}</b>
          </span>
        </div>
      </dl>
    </article>
  );
}
