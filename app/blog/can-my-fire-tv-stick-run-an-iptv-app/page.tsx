import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SITE_URL, whatsappHref } from "@/lib/site";

const title = "Can my Fire TV Stick run the IPTV app I want?";
const path = "/blog/can-my-fire-tv-stick-run-an-iptv-app";
export const metadata: Metadata = {
  title: { absolute: title },
  description: "Check the model and operating system of a Fire TV Stick, find the right player in its store and test it before buying an IPTV plan.",
  alternates: { canonical: SITE_URL + path },
};

export default function CompatibilityGuide() {
  return (
    <>
      <SiteHeader active="guide" />
      <main className="mx-auto max-w-3xl px-5 py-14 md:px-8">
        <Link href="/blog" className="text-[#93c5fd] underline">Fire TV guides</Link>
        <article className="mt-6 space-y-5 text-base leading-7">
          <h1 id="page-heading" className="text-4xl font-medium leading-tight">{title}</h1>
          <p><time dateTime="2026-12-01">December 1, 2026</time></p>
          <p>Search for the player in the app store on the actual stick you plan to use. Two products sold as “Fire TV Stick 4K” can run different operating systems. Before you buy access, confirm that the publisher offers its app for your exact model and that it accepts the sign-in method your service supplies.</p>
          <h2 className="pt-3 text-2xl">How do I identify the stick?</h2>
          <p>Check the About screen in your Fire TV settings or the model on your Amazon order. Write down the complete name, including words such as Select or Max and the generation if shown. A Samsung or LG label on the television identifies the display. Apps installed on an HDMI stick run on the stick.</p>
          <p>Amazon’s device list identifies the Fire TV Stick 4K Select as a Vega OS device. It also lists Fire OS devices. Match the exact model before following an installation guide. An Android APK offered for a Fire OS device does not establish that the same player runs on Vega OS.</p>
          <p><a className="text-[#93c5fd] underline" href="https://developer.amazon.com/docs/device-specs/identify-fire-tv-devices">Identify your model in Amazon’s official Fire TV device list</a>.</p>
          <h2 className="pt-3 text-2xl">What if the app is missing?</h2>
          <p>Check the app publisher’s device list and the name of the publisher shown in the store. If you find only a phone app or a similarly named player, ask for the official Fire TV store listing for your exact model and US account region. If the publisher offers no compatible build, choose a supported player or use another device you already own before spending money on access.</p>
          <h2 className="pt-3 text-2xl">What is worth testing before I subscribe?</h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li>Launch the player and check that you can reach its sign-in screen and move between fields using only your remote.</li>
            <li>Ask support whether the trial and the paid plan use the same app and sign-in method. Confirm any separate player fee and the trial end time.</li>
            <li>Play content you have permission to watch. Change programs, test audio and captions if you use them, then close and reopen the app. Check that playback works again.</li>
          </ol>
          <p><a className="text-[#93c5fd] underline" data-cta="guide" href={whatsappHref("Hi, can you confirm the player and trial options for my exact Fire TV model? Model and city:", "blog-fire-tv-model")}>Ask for a compatible trial for your Fire TV model</a>.</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
