import type { Metadata } from "next";
import Link from "next/link";
import { AioCitationHooks } from "@/components/aio-citation-hooks";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { breadcrumbNode, faqPageNode } from "@/lib/aio";
import { GUIDE_PATH, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/blog`;
const GUIDE_FAQ = [
  { q: "How do I check whether a player supports my Fire TV?", a: "Identify the exact device model and software version, then check the Amazon Appstore listing and the app developer’s compatibility requirements." },
  { q: "Does a speed test tell me how much data streaming uses?", a: "No. A speed test measures connection speed. Measure data consumption during a viewing session you are authorized to watch and compare it with your internet plan allowance." },
  { q: "What should I verify before paying for streaming access?", a: "Check the total price, access period, renewal and cancellation terms, device compatibility, and the provider’s distribution authorization in your location. Do not pay if those details cannot be verified." },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: "Firestick IPTV USA — Setup and playback guides" },
  description:
    "Fire TV guides for setup, playback troubleshooting, Smart TV compatibility and streaming data usage.",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

const POSTS = [
  {"href":"/blog/fire-tv-iptv-data-usage","title":"How Much Data Does IPTV Use on Fire TV?","blurb":"Estimate streaming data per hour and month, check your internet allowance and measure one authorized viewing session."},
  {
    "href": "/blog/iptv-app-fire-tv-stick-4k-select",
    "title": "Will My IPTV App Work on a Fire TV Stick 4K Select?",
    "blurb": "Check the exact Fire TV Stick model, find a compatible IPTV player in the Amazon Appstore and test playback before buying a plan."
  },
  {
    href: "/faq/fire-tv-iphone-remote-second-stick",
    title: "When the iPhone remote finds only one Fire TV Stick",
    blurb: "Add the missing Stick in the Fire TV app and confirm which screen responds.",
  },
  {
    href: "/blog/is-iptv-legal-in-the-us",
    title: "Is IPTV legal in the US? Law, penalties and how to check (2026)",
    blurb: "Federal streaming law, copyright damages, the Jetflicks case and a 5-step check.",
  },
  {
    href: "/blog/best-legal-iptv-firestick-usa",
    title: "Best legal IPTV for Firestick (2026): 5 licensed services compared",
    blurb: "YouTube TV, Hulu + Live TV, Fubo, Sling and Philo: prices, DVR, screens, sources.",
  },
  {
    href: GUIDE_PATH,
    title: "Firestick setup USA — 7 MOTION path",
    blurb: "Device setup steps and compatibility checks for Fire TV.",
  },
  {
    href: "/blog/iptv-buffering-firestick",
    title: "Firestick buffering — 7 checks",
    blurb: "Check Wi-Fi, Ethernet and playback settings when diagnosing interruptions.",
  },
  {
    href: "/blog/iptv-smart-tv-usa",
    title: "IPTV on Samsung / LG without a Firestick",
    blurb: "Compare built-in TV apps with an external streaming device.",
  },
  {
    href: "/blog/firestick-24h-trial",
    title: "24-hour access: check payment and access terms",
    blurb: "Check the current total cost, payment conditions and access period before paying.",
  },
];

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-[#0B0E16] font-[family-name:var(--font-body)] text-[#F5F6F8] antialiased">
      <SiteHeader active="guide" neutral />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [faqPageNode(PAGE_URL, GUIDE_FAQ), breadcrumbNode([{ name: "Guides", path: "/blog" }])] }} />
      <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#4F7DFF]">GUIDES</p>
        <h1 id="page-heading" tabIndex={-1} className="mt-4 font-[family-name:var(--font-display)] text-4xl font-normal tracking-tight">Guides</h1>
        <p className="mt-6 text-lg text-[#A8AEBC]">
          Long-form Firestick USA notes. Compact HowTo on{" "}
          <Link href="/firestick" className="text-[#93c5fd] hover:underline">/firestick</Link>.
        </p>
        <ul className="mt-10 space-y-4">
          {POSTS.map((p) => (
            <li key={p.href} className="rounded-2xl border border-[#2A3142] bg-[#141824] p-5">
              <Link href={p.href} className="text-lg font-semibold text-[#93c5fd] hover:underline">
                {p.title}
              </Link>
              <p className="mt-2 text-sm text-[#A8AEBC]">{p.blurb}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-[#A8AEBC]">
          Short answers on night freezes:{" "}
          <Link href="/faq/buffering" className="text-[#93c5fd] hover:underline">
            Buffering FAQ
          </Link>
          . Install steps by device:{" "}
          <Link href="/devices" className="text-[#93c5fd] hover:underline">
            Devices
          </Link>
          .
        </p>
        <AioCitationHooks items={GUIDE_FAQ} title="Questions" />
      </article>
      <SiteFooter neutral />
    </main>
  );
}
