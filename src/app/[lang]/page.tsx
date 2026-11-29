import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SiteHeader } from "@/components/client/SiteHeader";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/client/Motion";
import { ScrollFX } from "@/components/client/ScrollFX";
import { Close, Hero, HowItWorks, Manifesto, Marquee, OpenSection, Plate, Route, Thread } from "@/components/landing/sections";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <div className="mm-page">
      <SiteHeader lang={lang} t={t.nav} overImage />
      <Hero lang={lang} />
      <main>
        <Manifesto lang={lang} />
        <Marquee lang={lang} />
        <Plate lang={lang} />
        <Thread lang={lang} />
        <HowItWorks lang={lang} />
        <Route lang={lang} />
        <OpenSection lang={lang} />
        <Close lang={lang} />
      </main>
      <Footer lang={lang} mark={{ work: "hokusai-ola", focus: "50% 64%" }} />
      {/* Al final de la página: arranca cuando todo lo de arriba ya está hidratado. */}
      <Motion />
      <ScrollFX />
    </div>
  );
}
