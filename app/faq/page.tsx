import type { Metadata } from "next";
import Link from "next/link";
import { AioCitationHooks } from "@/components/aio-citation-hooks";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader, WhatsAppCard } from "@/components/site-chrome";
import { productGraph } from "@/lib/aio";
import { jsonLdInnerHtml } from "@/lib/json-ld";
import { FAQ_BANK, FAQ_H1, FAQ_META, FAQ_TITLE } from "@/lib/faq-bank";
import {
  SITE_NAME,
  SITE_URL,
  WA_PREFILL,
  whatsappHref,
} from "@/lib/site";

const PAGE_PATH = "/faq";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const TITLE = FAQ_TITLE;
const META = FAQ_META;
const H1 = FAQ_H1;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: TITLE },
  description: META,
  keywords: [
    "iptv firestick usa faq",
    "iptv firestick trial",
    "firestick iptv setup",
    "7 motion tv firestick",
    "iptv vs cable usa",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: META,
    images: [
      {
        url: `${PAGE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: META,
    images: [`${PAGE_URL}/twitter-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const faq = [
  {
    "q": "Which IPTV is best for a Fire TV Stick in 2026?",
    "a": "Start with the exact Fire TV model. Amazon lists Fire OS and Vega OS devices under the Fire TV Stick name. Find a compatible player in the store on that device, confirm local rights to the stream and test it at the resolution and time you normally watch."
  },
  {
    "q": "Is there a Firestick IPTV service that never freezes?",
    "a": "A website can load while its video stalls. For each provider, time the first moving picture and log pauses on a one-hour authorized stream. Repeat during evening viewing with the same device, feed, resolution and connection. This page has no matched playback logs establishing a winning service."
  },
  {
    "q": "Can I compare a US Firestick test with a Canadian recommendation?",
    "a": "Use the US result as a record for that city, network and device. For a Canadian household, repeat the same test on the Canadian connection and verify program rights there. A result on Fire OS also needs a separate check before applying it to a Vega OS device."
  },
  {
    "q": "Is IPTV legal on a Fire TV in the United States?",
    "a": "IPTV is a way to deliver video. The copyright owner generally controls public performance of copyrighted audiovisual works, subject to legal exceptions. Ask who authorizes the particular program in the United States. Installing an app or paying for a day pass does not establish that permission."
  },
  ...FAQ_BANK,
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en-US",
  url: PAGE_URL,
  name: TITLE,
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "FAQ", item: PAGE_URL },
  ],
};

const wa = whatsappHref(WA_PREFILL.faq);

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#0B0E16] font-[family-name:var(--font-body)] text-[#F5F6F8] antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdInnerHtml(faqSchema),
        }}
      />
      <JsonLd data={productGraph()} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader active="faq" />

      <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#6E7585]">
          <Link href="/" className="hover:text-[#F5F6F8]">
            {SITE_NAME}
          </Link>
          <span className="mx-2">›</span>
          <span>FAQ</span>
        </nav>

        <p className="text-xs font-semibold tracking-[0.16em] text-[#4F7DFF]">
          FAQ · TRIAL · FIRESTICK · 7 MOTION · WHATSAPP
        </p>
        <h1 id="page-heading" tabIndex={-1} className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal leading-tight tracking-tight md:text-5xl">
          {H1}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[#A8AEBC]">
          Check your Fire TV model first, then test startup, interruptions and recovery on the connection you use at home.
        </p>

        <div className="mt-8">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            data-event="cta_primary"
            data-surface="faq-hero"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1FB855]"
          >
            Ask on WhatsApp — city + device
          </a>
        </div>

        <section aria-labelledby="firestick-comparison" className="mt-12 space-y-4">
          <h2 className="text-2xl font-medium" id="firestick-comparison">Firestick playback comparison</h2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Look up your model under Settings, My Fire TV, About. Check the supported operating system in <a className="underline" href="https://developer.amazon.com/docs/device-specs/identify-fire-tv-devices.html">Amazon’s device specifications</a>.</li>
            <li>Use one stream resolution and one player version. Test two services at similar evening times and reverse their order on a second night.</li>
            <li>Record every failed start and interruption. A webpage availability check cannot measure your TV’s rendered picture.</li>
          </ol>
          <table className="w-full text-left">
            <caption className="py-2 text-left font-medium">What to compare on each stick</caption>
            <thead><tr><th scope="col">Test</th><th scope="col">Write down</th></tr></thead>
            <tbody>
              <tr><th scope="row">Start</th><td>Seconds from selecting a stream to the first moving frame.</td></tr>
              <tr><th scope="row">Watch</th><td>Stall count and total seconds stalled in one hour.</td></tr>
              <tr><th scope="row">Reconnect</th><td>After a 15-second Wi-Fi interruption, seconds to recovery and whether Play was needed.</td></tr>
            </tbody>
          </table>
          <p>One screen costs USD 5 for 24 hours, USD 15 for one month or USD 65 for one year. <Link className="underline" href="/free-trial">Check the USD 5 day pass</Link>.</p>
          <p>U.S. rights reference: <a className="underline" href="https://www.copyright.gov/title17/92chap1.html#106">Copyright Act, section 106</a>.</p>
        </section>

        <AioCitationHooks className="mt-14" title="Questions" items={faq} />

        <div className="mt-12">
          <WhatsAppCard prefill={WA_PREFILL.faq} surface="faq-contact" />
        </div>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium">
            Related
          </h2>
          <ul className="mt-4 space-y-2 text-[#93c5fd]">
            <li>
              <Link href="/faq/playback-stability">Compare Fire TV playback, plan prices and evidence</Link>
            </li>
            <li>
              <Link href="/faq/buffering" className="hover:underline">
                → Buffering FAQ — freezes after 8pm
              </Link>
            </li>
            <li>
              <Link href="/firestick" className="hover:underline">
                → IPTV on Firestick — 7 MOTION TV
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:underline">
                → Home — IPTV For Firestick USA
              </Link>
            </li>
            <li>
              <a
                href={wa}
                className="hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                → WhatsApp — city + device
              </a>
            </li>
          </ul>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
