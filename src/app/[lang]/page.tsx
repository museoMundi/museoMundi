import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import { EraLabel } from "@/components/client/EraLabel";
import { HomeLoader } from "@/components/client/HomeLoader";
import {
  Close,
  EgyptRoom,
  GothicRoom,
  Hero,
  HowItWorks,
  LoaderArt,
  Manifesto,
  OpenSection,
  Plate,
  RenaissanceRoom,
  Rooms,
  Threshold,
} from "@/components/landing/sections";
// Los laboratorios de las salas que la portada deja probar (sus estilos viven con cada sala).
import "@/styles/egipto.css";
import "@/styles/gotico.css";
import "@/styles/renacimiento.css";
import "@/styles/bauhaus.css";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <div className="mm-page lp-home">
      <HomeLoader>
        <LoaderArt lang={lang} />
      </HomeLoader>
      <SiteHeader lang={lang} t={t.nav} overImage />
      {/* Un paseo por salas, de la más antigua a hoy: cada sección lleva la piel de su época. */}
      <Hero lang={lang} />
      <main>
        <Manifesto lang={lang} />
        <EgyptRoom lang={lang} />
        <Threshold lang={lang} id="gotico" work="rosa-chartres" focus="50% 40%" />
        <GothicRoom lang={lang} />
        <Plate lang={lang} />
        <RenaissanceRoom lang={lang} />
        <Threshold lang={lang} id="barroco" work="caravaggio-musicos" focus="50% 30%" />
        <HowItWorks lang={lang} />
        <Threshold lang={lang} id="impresionismo" work="monet-impresion" focus="50% 55%" />
        <Rooms lang={lang} />
        <Threshold lang={lang} id="bauhaus" work="kandinsky-improvisacion-30" focus="50% 50%" />
        <OpenSection lang={lang} />
        <Close lang={lang} />
      </main>
      <Footer lang={lang} mark={{ work: "hokusai-ola", focus: "50% 64%" }} />
      {/* Al final de la página: arranca cuando todo lo de arriba ya está hidratado. */}
      <EraLabel />
      <Motion />
      <ScrollFX />
    </div>
  );
}
