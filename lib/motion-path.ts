import { SITE_NAME, SITE_URL, WHATSAPP_E164, WHATSAPP_HREF_BASE } from "@/lib/site";

/** Canonical 7 MOTION path — visible copy and HowTo schema must stay in sync. */
export const MOTION_STEPS = [
  {
    name: "Message WhatsApp",
    text: "Open Settings, My Fire TV, About. Include your exact model, operating system and city when you ask about player compatibility.",
  },
  {
    name: "Check the 24-hour options",
    text: "Ask whether a trial is available. The separate prepaid day pass costs USD 5 for one screen. Confirm the start and end times before payment.",
  },
  {
    name: "Prep the Firestick",
    text: "Put the Firestick on 5 GHz Wi-Fi, or a short Ethernet adapter if you have one. Lite is fine at 1080p; 4K Max is calmer for sport.",
  },
  {
    name: "Check 7 MOTION on your device",
    text: "Use 7 MOTION only if the Amazon Appstore on your stick lists it for your model and the publisher matches. On Vega OS, use a compatible Vega app. Android APKs cannot run on Vega OS.",
  },
  {
    name: "Enter the chat details",
    text: "Start data stays on WhatsApp. Do not hunt a public playlist file on the open web.",
  },
  {
    name: "Check a night at home",
    text: "A game or a show on your own screen. If it holds, then you pick a duration — not before.",
  },
  {
    name: "Choose a duration if it holds",
    text: "If the night at home holds, pick a duration on the same WhatsApp thread. Login details stay in that chat.",
  },
] as const;

export const MOTION_HOWTO_NAME =
  "How to set up Firestick IPTV USA with 7 MOTION (7 steps)";
export const MOTION_HOWTO_DESCRIPTION =
  "Identify your Fire TV system, verify the player and publisher in the Amazon Appstore, then confirm access and test playback.";

export function motionHowToSchema(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${pageUrl}#howto`,
    name: MOTION_HOWTO_NAME,
    description: MOTION_HOWTO_DESCRIPTION,
    totalTime: "PT10M",
    inLanguage: "en-US",
    tool: [
      { "@type": "HowToTool", name: "Amazon Firestick" },
      { "@type": "HowToTool", name: "7 MOTION" },
    ],
    supply: [
      {
        "@type": "HowToSupply",
        name: "WhatsApp chat with city + device (no public playlist file)",
      },
    ],
    step: MOTION_STEPS.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${pageUrl}#step-${i + 1}`,
    })),
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "IPTV For Firestick USA — WhatsApp setup for Amazon Firestick in the United States. Prefers 7 MOTION. Private 24-hour trial on +44 7307 410512.",
    areaServed: { "@type": "Country", name: "United States" },
    knowsLanguage: ["en-US", "es", "fr"],
    // app/icon.tsx is a static metadata route (prerendered PNG at /icon).
    logo: { "@type": "ImageObject", url: `${SITE_URL}/icon` },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: WHATSAPP_HREF_BASE,
      telephone: `+${WHATSAPP_E164}`,
      availableLanguage: ["English", "Spanish", "French"],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    dateModified: "2026-12-18",
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Firestick IPTV USA: 7 MOTION setup and a 24-hour trial on WhatsApp.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}
