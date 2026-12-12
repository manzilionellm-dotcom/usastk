import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { faqPageNode, breadcrumbNode } from "@/lib/aio";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "IPTV Firestick buffering FAQ — USA",
  description: "How to isolate evening buffering on Fire TV using controlled tests with authorized streams.",
  alternates: { canonical: `${SITE_URL}/faq/buffering` },
};

const QA = [
  { q: "Why does it freeze only after 8pm?", a: "Evening buffering can originate at the source, network route, local Wi-Fi or player. Keep resolution and the authorized stream fixed, compare Wi-Fi with Ethernet if available, and record stall times. A DNS change alone cannot establish the cause." },
  { q: "One channel only?", a: "Compare another authorized stream in the same player and on the same connection. Record which stream failed and when. If only one source fails, contact its authorized provider; do not assume the provider can switch or restore it." },
  { q: "4K Max still buffers?", a: "Check the exact device model, supported codec, app version and connection. Test one supported decoder setting at a time if the app exposes it. The required bandwidth depends on the stream; no adapter or decoder setting guarantees a fix." },
  { q: "Do I need a new Firestick?", a: "Not necessarily. Check app and codec compatibility for your exact model, available storage, and network conditions before replacing hardware. Test with content you are authorized to watch and compare results at the same resolution." },
];

export default function BufferingFaq() {
  const pageUrl = `${SITE_URL}/faq/buffering`;
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          faqPageNode(pageUrl, QA),
          breadcrumbNode([
            { name: "FAQ", path: "/faq" },
            { name: "Buffering FAQ", path: "/faq/buffering" },
          ]),
        ],
      }} />
      <SiteHeader active="faq" />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-12 font-[family-name:var(--font-body)] md:px-8">
        <h1 id="page-heading" tabIndex={-1} className="font-[family-name:var(--font-display)] text-4xl font-medium">Buffering FAQ</h1>
        <section className="mt-8 space-y-6" aria-labelledby="questions-heading">
          <h2 id="questions-heading" className="text-2xl font-medium">Questions</h2>
          {QA.map(({ q, a }) => (
            <article key={q}>
              <h3 className="text-lg font-semibold">{q}</h3>
              <p className="mt-2">{a}</p>
            </article>
          ))}
        </section>
        <p className="mt-6 text-sm">
          <Link className="text-[#25D366]" href="/faq">All FAQ</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
