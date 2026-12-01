import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SmoothScroll } from "@/components/client/SmoothScroll";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL("https://museomundi.com"),
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: { es: "/es", en: "/en" } },
    openGraph: {
      title: t.title,
      description: t.description,
      siteName: "Museo Mundi",
      locale: lang === "es" ? "es_ES" : "en_US",
      type: "website",
      // Imagen para compartir: la Cueva de las Manos con el titular de la portada (public/og/<idioma>.jpg).
      images: [{ url: `/og/${lang}.jpg`, width: 1200, height: 630, alt: t.title }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [`/og/${lang}.jpg`] },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3eee4" },
    { media: "(prefers-color-scheme: dark)", color: "#13110e" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Con JS, las entradas con scroll empiezan ocultas; sin JS, todo se ve. */}
        {/* .js: hay JavaScript. .mm-seen: la pantalla de carga de la portada ya se vio en esta sesión (no se repite). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('mm:loaded')==='1')document.documentElement.classList.add('mm-seen')}catch(e){}",
          }}
        />
      </head>
      {/* Extensiones como Grammarly añaden atributos al <body> antes de React: no es un error nuestro. */}
      <body suppressHydrationWarning>
        {children}
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
