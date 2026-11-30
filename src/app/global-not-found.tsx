import type { Metadata } from "next";
import { EmptyRoom } from "@/components/EmptyRoom";
import { fontVariables } from "./fonts";
import "./globals.css";
import "@/styles/not-found.css";

// 404 para direcciones que no coinciden con ninguna ruta. Se sirve fuera del layout /[lang], así que el servidor
// no sabe el idioma: un script mínimo pone <html lang> según la URL (/en/… → inglés; sin idioma, el del navegador)
// y el CSS muestra solo ese texto. Sin JavaScript queda en español.

export const metadata: Metadata = {
  title: "404 · Museo Mundi",
  robots: { index: false },
};

const PICK_LANG = `(function(){var p=location.pathname.split("/")[1];document.documentElement.lang=p==="en"||p==="es"?p:((navigator.language||"es").slice(0,2)==="en"?"en":"es");})();`;

export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PICK_LANG }} />
      </head>
      <body suppressHydrationWarning>
        <EmptyRoom />
      </body>
    </html>
  );
}
