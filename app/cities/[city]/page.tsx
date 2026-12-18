import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AioCitationHooks } from "@/components/aio-citation-hooks";
import { JsonLd } from "@/components/json-ld-script";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { faqItems, salesGraph } from "@/lib/aio";
import { CITIES, cityBySlug } from "@/lib/cities";
import { SITE_URL, whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = cityBySlug(city);
  if (!c) return {};
  const title = `IPTV Firestick ${c.name} — 24h trial from USD 15/mo`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: `Firestick trial in ${c.name}, ${c.state}. No card. WhatsApp activation. ${c.note}`,
    alternates: { canonical: `${SITE_URL}/cities/${c.slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const c = cityBySlug(city);
  if (!c) notFound();

  const href = whatsappHref(
    `Hi — 24h trial IPTV Firestick USA. City: ${c.name}, ${c.state}. Device:`,
    `city-${c.slug}`,
  );

  const pageUrl = `${SITE_URL}/cities/${c.slug}`;

  return (
    <>
      <JsonLd
        data={salesGraph(pageUrl, undefined, [
          { name: "US cities", path: "/cities" },
          { name: `Firestick IPTV in ${c.name}`, path: `/cities/${c.slug}` },
        ])}
      />
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-12 font-[family-name:var(--font-body)] md:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#6E7585]">
          {c.state} · Firestick
        </p>
        <h1 id="page-heading" tabIndex={-1} className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium">
          Firestick IPTV in {c.name}
        </h1>
        <p className="mt-4 text-lg text-[#A8AEBC]">{c.note}</p>
        <p className="mt-4 text-[#A8AEBC]">
          Same plans as the rest of the US: USD 5 / 15 / 65. 24h trial, no card. Login stays private.
        </p>
        <a
          className="mt-8 inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="city"
        >
          24h trial — I am in {c.name}
        </a>
        <section className="mt-8">
          <h2 className="text-xl font-medium">Which Fire TV player will work in {c.name}?</h2>
          <p className="mt-2 text-[#A8AEBC]">
            Check the model and software under Settings → My Fire TV → About. If you have a{" "}
            <Link href="/blog/iptv-app-fire-tv-stick-4k-select" className="text-[#25D366]">
              Fire TV Stick 4K Select
            </Link>
            , look for a player built for Vega OS in the Appstore on that stick. Before paying, confirm
            that the programs you want are available in your ZIP code.
          </p>
        </section>
        <AioCitationHooks items={faqItems()} title="Questions" />
        <p className="mt-8 text-sm text-[#6E7585]">
          <Link href="/firestick" className="text-[#25D366]">
            Fire TV Stick setup guide
          </Link>
          {" · "}
          <Link href="/faq/buffering" className="text-[#25D366]">
            Troubleshoot playback
          </Link>
          {" · "}
          <Link href="/cities" className="text-[#25D366]">
            All cities
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
