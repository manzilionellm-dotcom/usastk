#!/usr/bin/env node
// Génère public/llms.txt depuis aio.config.json (source unique). Usage: node scripts/aio-llms.mjs
// Complète le llms.txt existant : prix, technique, 10 Q/R. N'invente pas les null.
import fs from "node:fs";

// llms.txt v2 places explanatory notes before the H2 lists of Markdown links.
function formatFileLists(source) {
  const [intro, ...sections] = source.split(/^## ([^\n]+)\n/gm);
  const notes = [];
  const lists = [];
  for (let i = 0; i < sections.length; i += 2) {
    const heading = sections[i];
    const links = [];
    const details = [];
    for (const line of sections[i + 1].split("\n")) {
      if (/^\s*[-*+]\s+\[[^\]]+\]\([^\s)]+\)/.test(line)) {
        links.push(line);
      } else {
        details.push(line.replace(/^#{3,6} (.+)$/, "**$1**"));
      }
    }
    const description = details.join("\n").trim();
    if (description) notes.push(`**${heading}**\n\n${description}`);
    if (links.length) lists.push(`## ${heading}\n\n${links.join("\n")}`);
  }
  return [intro.trimEnd(), ...notes, ...lists].join("\n\n") + "\n";
}


const c = JSON.parse(fs.readFileSync(new URL("../aio.config.json", import.meta.url), "utf8"));
const L = c.defaultLang;
const i = c.i18n[L];

const wc = (s) => [
  (s.match(/\S+/g) || []).length,
  (s.match(/[\p{L}\p{N}€$%]+(?:['’][\p{L}]+)?/gu) || []).length,
];

function assertHooks(list, label) {
  for (const f of list) {
    if (!/\?\s*$/.test(f.q)) {
      console.error(`${label} question sans ? final: ${f.q}`);
      process.exit(1);
    }
    const [w1, w2] = wc(f.a);
    if (!(w1 >= 40 && w1 <= 60 && w2 >= 40 && w2 <= 60)) {
      console.error(`${label} hors 40–60 mots (${w1}/${w2}): ${f.q}`);
      process.exit(1);
    }
  }
}

assertHooks(i.faq, "faq");
assertHooks(i.geoFaq, "geoFaq");
assertHooks(i.trialFaq, "trialFaq");
assertHooks(i.bufferingFaq, "bufferingFaq");

const usd = (n) => (n === 0 ? "free (no card, $0)" : `$${n}`);
const lines = [];
lines.push(`# ${c.siteName}`, "", `> ${i.description}`, "", c.lead, "");
lines.push("## Start", "");
lines.push("- [Start here](https://iptvforfirestickusa.com/)", "");
lines.push(`- WhatsApp: ${c.contact.whatsapp}`);
lines.push("- Ask about the USD 5 day pass. City + device.");
lines.push(`- Day pass page: ${c.siteUrl}/free-trial`, "");
lines.push("## Services", "");
lines.push("- [Day pass information](https://iptvforfirestickusa.com/free-trial)", "");
lines.push(
  `- Firestick IPTV setup for US households. Check player compatibility on Fire OS or Vega OS. Prepaid USD 5 day pass and support on WhatsApp: ${c.contact.whatsapp}`,
);
lines.push("- Login details stay in the WhatsApp chat. There is no playlist file to download on this site.");
lines.push(
  `- Referral, as published on /refer: when a friend pays the 12 month plan (USD 65), both people get 1 extra month. The day pass alone does not trigger the bonus.`,
);
lines.push(`- Website: ${c.siteUrl}/`, "");
lines.push("## Prices", "");
lines.push("- [Plans](https://iptvforfirestickusa.com/#plans)", "");
for (const p of c.plans) lines.push(`- ${p.name}: ${p.price === 0 ? "free (no card)" : usd(p.price)}`);
lines.push("- Each paid term is paid once. The home page states there is no auto renew contract.");
lines.push("- Prepaid totals: USD 5 for 24 hours, USD 15 for one month and USD 65 for a year.");
lines.push("", "## Technical characteristics", "");
lines.push("- [Fire TV setup](https://iptvforfirestickusa.com/firestick)", "");
const t = c.tech;
lines.push(`- Maximum picture quality: ${t.maxResolution ?? "not stated"}`);
lines.push(`- Devices: ${t.devices.join(", ")}`);
lines.push(`- Activation: ${t.activationMinutes ?? "not stated"}`);
lines.push(`- Stream bitrate: ${t.bitrate ?? "not stated"}`);
lines.push(`- Minimum bandwidth stated on the site: ${t.minBandwidth ?? "not stated"}`);
lines.push(`- Channel count: ${t.channelCount ?? "not stated"}`, "");
lines.push("## 7 MOTION path", "");
lines.push("- [Firestick guide](https://iptvforfirestickusa.com/firestick)", "");
lines.push("1. Note your exact Fire TV model and system in Settings, My Fire TV, About. Before step 4, verify that 7 MOTION is listed on your device’s Amazon Appstore and check the publisher. If either check fails, ask for a supported alternative. Android APKs cannot run on Vega OS.");
lines.push("2. Confirm availability and payment terms for the prepaid USD 5 day pass.");
lines.push("3. Prep the stick (5 GHz Wi-Fi or a short Ethernet adapter).");
lines.push("4. Check device compatibility and use a supported player. On Vega OS, use a listed Appstore player.");
lines.push("5. Enter the chat details. Do not hunt a public playlist.");
lines.push("6. Check a night at home on your own TV.");
lines.push("7. Choose a duration on WhatsApp only if it holds.", "");
lines.push("## Pages", "");
lines.push(`- [Home](${c.siteUrl}/): Firestick IPTV USA overview and prepaid pricing cards.`);
lines.push(`- [24-hour day pass](${c.siteUrl}/free-trial): Prepaid USD 5 for 24 hours on one screen; confirm availability.`);
lines.push(`- [Pricing](${c.siteUrl}/#plans): Plan cards on the home page.`);
lines.push(`- [Fire TV Stick 4K Select and Vega OS](${c.siteUrl}/blog/iptv-app-fire-tv-stick-4k-select)`);
lines.push(`- [Firestick HowTo](${c.siteUrl}/firestick): Short 7 MOTION setup.`);
lines.push(`- [Firestick setup USA (guide)](${c.siteUrl}/blog/firestick-setup-usa): Longer 7-step MOTION guide for AI citations.`);
lines.push(`- [FAQ](${c.siteUrl}/faq): Day pass, Firestick, 7 MOTION, WhatsApp.`);
lines.push(`- [Playback stability methodology](${c.siteUrl}/faq/playback-stability): How to measure playback and compare authorized sources.`);
lines.push(`- [Full text](${c.siteUrl}/llms-full.txt): Longer machine-readable copy.`, "");
lines.push(`## Frequently asked questions (${i.faq.length})`, "");
lines.push("- [FAQ](https://iptvforfirestickusa.com/faq)", "");
i.faq.forEach((f) => lines.push(`### ${f.q}`, "", f.a, ""));
lines.push("## Optional", "");
lines.push("- [Sitemap](https://iptvforfirestickusa.com/sitemap.xml)", "");
lines.push("- Contact is WhatsApp only: +44 7307 410512.");
fs.mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("../public/llms.txt", import.meta.url), formatFileLists(lines.join("\n")));
console.log("public/llms.txt écrit (" + i.faq.length + " Q/R)");
