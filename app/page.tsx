import type { Metadata } from "next";
import { DeviceShowcase } from "@/components/homepage/DeviceShowcase";
import { HomeFaqAccordion } from "@/components/homepage/HomeFaq";
import { HomeHero } from "@/components/homepage/HomeHero";
import {
  EnigmaSection,
  ExplainedSection,
  FinalCtaSection,
  InstallationSection,
  ProviderSection,
  ReceiverFamiliesSection,
  SubscriptionSection,
  SupportSection,
  WhyUsSection,
} from "@/components/homepage/HomeSections";
import { SITE_URL, faqItems } from "@/components/homepage/home-content";
import { displaySerif } from "@/components/homepage/fonts";
import styles from "@/components/homepage/home.module.css";
import { HomeContainer, InlineLink, SectionHeading } from "@/components/homepage/primitives";
import { PricingTabs } from "@/components/plans/PricingTabs";

const title = "OSCam iCam Anbieter – Einrichtung & Support für Enigma2";
const description =
  "OSCam iCam Anbieter für Enigma2: Einrichtung, Konfiguration und Support für VU+, Dreambox und Zgemma – OSCam Subscription verständlich erklärt.";
const ogImage = "/images/home page/oscam-vu-plus/oscam-vu-plus-uno-4k-se-frontdisplay.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "OSCam iCam Anbieter",
    "OSCam Anbieter",
    "iCam Anbieter",
    "OSCam iCam",
    "OSCam Subscription",
    "OSCam für Enigma2",
    "iCam für Enigma2",
    "OSCam Installation",
    "OSCam Konfiguration",
    "OSCam VU+",
    "OSCam Dreambox",
    "OSCam Zgemma",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: `${SITE_URL}/`,
    siteName: "OSCam-iCam",
    title,
    description,
    images: [
      {
        url: ogImage,
        width: 1920,
        height: 1280,
        alt: "OSCam iCam Anbieter: VU+ Uno 4K SE Enigma2-Receiver mit OSCam im Frontdisplay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      inLanguage: "de-DE",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: encodeURI(`${SITE_URL}${ogImage}`) },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <div className={`${displaySerif.variable} ${styles.root}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />

      <HomeHero />

      {/* Same package table as /oscam-service (PricingTabs → featuredPlans), reused as-is. */}
      <section id="pakete" aria-labelledby="pakete-title" className="scroll-mt-24 pt-4">
        <HomeContainer>
          <SectionHeading id="pakete-title" align="center" title="Service-Pakete im Überblick" />
          <p className="mx-auto mt-5 mb-8 max-w-2xl text-center text-base leading-relaxed text-[#a3a3ab] sm:text-[17px]">
            <InlineLink href="/oscam-icam-kaufen">Leistungsumfang und Preise im Detail</InlineLink>
          </p>
          <PricingTabs />
        </HomeContainer>
      </section>

      <ExplainedSection />
      <ProviderSection />
      <SubscriptionSection />
      <EnigmaSection />
      <DeviceShowcase />
      <ReceiverFamiliesSection />
      <InstallationSection />
      <SupportSection />
      <WhyUsSection />

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 py-20 sm:py-28">
        <HomeContainer className="grid [&>*]:min-w-0 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              index="11"
              title="Häufige Fragen zu OSCam, iCam und Enigma2"
              intro="Kurze, ehrliche Antworten auf die Fragen, die uns am häufigsten gestellt werden."
            />
            <p className="mt-6 text-sm leading-relaxed text-[#8b8b94]">
              Noch mehr Antworten finden Sie in unserer <InlineLink href="/faq">ausführlichen FAQ</InlineLink> oder
              Sie <InlineLink href="/contact">schreiben uns direkt</InlineLink>.
            </p>
          </div>
          <HomeFaqAccordion items={faqItems} />
        </HomeContainer>
      </section>

      <FinalCtaSection />
    </div>
  );
}
