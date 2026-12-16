import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { OG_IMAGE, SITE_URL } from "@/lib/site";

const title = "Will My IPTV App Work on a Fire TV Stick 4K Select?";
const description = "Check the exact Fire TV Stick model, find a compatible IPTV player in the Amazon Appstore and test playback before buying a plan.";
const url = SITE_URL + "/blog/iptv-app-fire-tv-stick-4k-select";

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { type: "article", url, title, description, images: [OG_IMAGE] },
};

export default function Guide() {
  return (
    <main className="min-h-screen bg-[#0B0E16] text-[#F5F6F8]">
      <SiteHeader active="guide" />
      <article className="mx-auto max-w-3xl px-5 py-14 md:px-8">
          <h1 id="page-heading" className="text-4xl leading-tight">{title}</h1>
          <p className="mt-6 text-lg">{"Check the exact model and the player listing before you buy a pass. Amazon identifies the Fire TV Stick 4K Select as a Vega OS device. A tutorial for an older Fire OS stick, or an Android APK offered by a provider, does not establish that the same app will run on a 4K Select."}</p>
          <h2 className="mt-8 text-xl font-semibold">{"Find the model before asking for installation steps"}</h2>
          <p className="mt-3 leading-7">{"On the stick, open Settings and look under My Fire TV or Device & Software, then About. Write down the full device name, including words such as Select, Max or Plus. If the screen only gives you a model identifier, compare it with Amazon’s official device table. The box label or Amazon device record can help when the names look similar."}</p>
          <p className="mt-3 leading-7">{"An order description that says “4K” tells you too little. It describes a video capability and appears on different models. Give support the complete model name and the name of the proposed player."}</p>
          <h2 id="vega-player" className="mt-8 scroll-mt-24 text-xl font-semibold">Check the player on Vega OS</h2>
          <p className="mt-3 leading-7">Look for 7 MOTION on your Vega OS stick before paying. An Android APK cannot run on Vega OS. If there is no compatible listing, ask for a supported alternative.</p>
          <p className="mt-3 leading-7">{"Search for the player in the Amazon Appstore using the stick you plan to watch on. Match the publisher and look at the compatible devices in the listing. If the player is missing, ask its publisher whether a US version exists for your exact model. Keep your pass unused while you wait for that answer."}</p>
          <p className="mt-3 leading-7">{"If the app is available, open it and check which sign-in method it accepts. A provider login, a playlist address and an app-store account are different things. Ask for the instructions for that player without sharing passwords or playlist links in a public post."}</p>
          <h2 className="mt-8 text-xl font-semibold">{"Run one short test before a longer subscription"}</h2>
          <p className="mt-3 leading-7">{"Ask when the pass starts. Once the player is ready, test an authorized stream on the same TV and Wi-Fi you usually watch. Check sound, remote navigation and reopening the app after leaving it. If you only get an offer of an Android APK for your Vega OS stick, ask for the name of a compatible published player before paying."}</p>
          <h2 className="mt-8 text-xl font-semibold">Sources</h2>
          <ul><li><a href="https://developer.amazon.com/docs/device-specs/identify-fire-tv-devices.html" className="text-blue-300 underline">{"Amazon's Fire TV model and operating system table"}</a></li><li><a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=G201640900" className="text-blue-300 underline">{"Amazon device identification and app compatibility"}</a></li></ul>
          <p className="mt-3 leading-7"><a href="https://wa.me/447307410512?text=Hi%20Firestick%20USA%2C%20please%20confirm%20a%20compatible%20player%20and%20day%20pass%20for%20my%20exact%20Fire%20TV%20model%3A" className="text-blue-300 underline">{"Ask about a day pass for my Fire TV model"}</a></p>
      </article>
      <SiteFooter />
    </main>
  );
}
