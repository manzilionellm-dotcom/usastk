import type { Metadata } from "next";
import Link from "next/link";
import { AioCitationHooks } from "@/components/aio-citation-hooks";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { faqItems, salesGraph } from "@/lib/aio";
import { DEVICES } from "@/lib/devices";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Install IPTV — Firestick, Smart TV, Android, iPhone",
  description: "Check which player works with your Fire TV Stick, Samsung or LG TV, Android phone, iPhone or iPad before choosing a plan in the US.",
  alternates: { canonical: `${SITE_URL}/devices` },
};

export default function DevicesIndex() {
  return (
    <>
      <JsonLd
        data={salesGraph(`${SITE_URL}/devices`, undefined, [{ name: "Devices", path: "/devices" }])}
      />
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 pb-28 pt-12 font-[family-name:var(--font-body)] md:px-8">
        <h1 id="page-heading" tabIndex={-1} className="font-[family-name:var(--font-display)] text-4xl font-medium">Which player works on your device?</h1>
        <p className="mt-3 text-[#A8AEBC]">Start with the device you use to watch. If a Fire TV Stick is connected by HDMI to a Samsung or LG television, check the stick’s software. For an app opened directly from the TV menu, check the television itself.</p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {DEVICES.map((d) => (
            <li key={d.slug}>
              <Link
                href={d.path}
                className="block rounded-2xl border border-[#2A3142] bg-[#141824] p-5 hover:border-[#25D366]"
              >
                <h2 className="text-lg font-semibold">{d.name}</h2>
                <p className="mt-2 text-sm text-[#A8AEBC]">{d.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <section className="mt-8 text-[#A8AEBC]">
          <h2 className="text-xl font-semibold text-white">How do I identify my Fire TV Stick?</h2>
          <p className="mt-3">
            Open Settings, then My Fire TV or Device &amp; Software, and select About.
            Match the full model name and generation to{" "}
            <a className="text-[#25D366] underline" href="https://developer.amazon.com/docs/device-specs/device-specifications-fire-tv-streaming-media-player">Amazon’s Fire TV specifications</a>.
            Two boxes marked 4K can run different systems. For a 4K Select, see the{" "}
            <Link className="text-[#25D366] underline" href="/blog/iptv-app-fire-tv-stick-4k-select">Vega OS compatibility guide</Link>.
          </p>
          <p className="mt-2 text-sm">Amazon documentation checked <time dateTime="2026-12-14">December 14, 2026</time>. Confirm app availability on your own device.</p>
        </section>
        <p className="mt-8 text-sm text-[#A8AEBC]">
          If the picture freezes at night, start with the{" "}
          <Link className="text-[#25D366]" href="/faq/buffering">
            buffering FAQ
          </Link>{" "}
          and the{" "}
          <Link className="text-[#25D366]" href="/blog">
            Firestick USA guides
          </Link>
          .
        </p>
        <AioCitationHooks items={faqItems()} title="Questions" />
      </main>
      <SiteFooter />
    </>
  );
}
