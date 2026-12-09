import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { breadcrumbNode } from "@/lib/aio";
import { SITE_URL } from "@/lib/site";

const PATH = "/blog/firestick-24h-trial";
const TITLE = "24-hour Fire TV access: what to check before paying";
const DESCRIPTION =
  "The listed 24-hour day pass costs USD 5 upfront for one screen. Confirm the app, local availability, and the start and end times before paying.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const STEPS = [
  { t: "Find your exact Fire TV model", d: "Open Settings, then My Fire TV and About. Note the model name and software version. Check whether it runs Fire OS or Vega OS before choosing a player." },
  { t: "Check the player on the device", d: "Look in the Amazon Appstore on that Fire TV and consult the player publisher's compatibility information. An Android APK is not a Vega OS app." },
  { t: "Confirm the total and viewing terms", d: "The listed day pass is prepaid at USD 5 for one screen. Confirm when the 24 hours starts and ends, whether the provider is authorized to offer the content in your location, and whether the app works on your exact device." },
  { t: "Test with authorized content first", d: "Try a short stream you are allowed to watch, using the device and network you plan to use. Check startup, audio and playback. A short test does not guarantee availability of particular channels or events." },
];

export default function TrialGuide() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumbNode([{ name: "Guides", path: "/blog" }, { name: TITLE, path: PATH }])] }} />
      <SiteHeader active="guide" neutral />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-12 font-[family-name:var(--font-body)] md:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#4F7DFF]">GUIDE · UPDATED 9 DEC 2026</p>
        <h1 id="page-heading" tabIndex={-1} className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium">{TITLE}</h1>
        <p className="mt-4 text-lg text-[#A8AEBC]">{DESCRIPTION}</p>
        <ol className="mt-10 space-y-4">
          {STEPS.map((c, i) => (
            <li id={`step-${i + 1}`} key={c.t} className="rounded-2xl border border-[#2A3142] bg-[#141824] p-5">
              <h2 className="text-base font-semibold">{i + 1}. {c.t}</h2>
              <p className="mt-2 text-sm text-[#A8AEBC]">{c.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm">
          <a className="text-[#25D366]" href="https://developer.amazon.com/docs/device-specs/identify-fire-tv-devices">Amazon’s Fire TV model and OS list</a>
          {" · "}
          <Link className="text-[#25D366]" href="/faq/buffering">Buffering FAQ</Link>

          {" · "}
          <Link className="text-[#25D366]" href="/faq">FAQ</Link>
          {" · "}
          <Link className="text-[#25D366]" href="/blog">All guides</Link>
          {" · "}
          <Link className="text-[#25D366]" href="/blog/firestick-setup-usa">Firestick setup USA</Link>
          {" · "}
          <Link className="text-[#25D366]" href="/devices">Devices</Link>
        </p>
      </main>
      <SiteFooter neutral />
    </>
  );
}
