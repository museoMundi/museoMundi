import { Fragment, type CSSProperties, type ElementType } from "react";

type Seg = { text: string; em: boolean };
type Token = Seg[];

/**
 * Parte un texto de diccionario (con <em> opcional) en palabras, recordando qué trozos van en itálica.
 * La puntuación pegada a una itálica («<em>mirar</em>.») queda en la misma palabra, sin espacio en medio.
 */
function tokenize(html: string): Token[] {
  const out: Token[] = [];
  let glue = false; // el trozo anterior terminó sin espacio: lo siguiente se pega a la última palabra
  for (const part of html.split(/(<em>.*?<\/em>)/g).filter(Boolean)) {
    const em = part.startsWith("<em>");
    const text = em ? part.slice(4, -5) : part;
    text.split(/(\s+)/).forEach((chunk, i) => {
      if (!chunk) return;
      if (/^\s+$/.test(chunk)) {
        glue = false;
        return;
      }
      if (i === 0 && glue && out.length) out[out.length - 1].push({ text: chunk, em });
      else out.push([{ text: chunk, em }]);
      glue = true;
    });
    glue = !/\s$/.test(text);
  }
  return out;
}

type Props = {
  as?: ElementType;
  html: string;
  className?: string;
  /**
   * "rise": cada palabra sube desde una máscara al entrar en pantalla (titulares).
   * "ink": las palabras se entintan una a una según avanza el scroll (manifiesto). Necesita data-progress.
   */
  mode?: "rise" | "ink";
  /** Retraso inicial en ms (para encadenar con otros elementos). */
  delay?: number;
  id?: string;
};

/**
 * Titular partido en palabras para animarlo sin JS de cliente: el servidor genera los spans
 * y el CSS hace el resto. El texto completo queda para lectores de pantalla en aria-label.
 */
export function Split({ as, html, className, mode = "rise", delay = 0, id }: Props) {
  const Tag = (as ?? "p") as ElementType;
  const tokens = tokenize(html);
  const plain = tokens.map((t) => t.map((s) => s.text).join("")).join(" ");
  return (
    <Tag
      id={id}
      className={className}
      aria-label={plain}
      data-split={mode}
      data-progress={mode === "ink" ? "read" : undefined}
      style={{ "--n": tokens.length, "--d": `${delay}ms` } as CSSProperties}
    >
      {tokens.map((t, i) => (
        <Fragment key={i}>
          <span className="sw" aria-hidden="true">
            <span className="sw__i" style={{ "--i": i } as CSSProperties}>
              {t.map((s, j) =>
                s.em ? (
                  <em key={j} className="sw__em">
                    {s.text}
                  </em>
                ) : (
                  <Fragment key={j}>{s.text}</Fragment>
                ),
              )}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
