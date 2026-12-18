export const CITIES = [
  { slug: "new-york", name: "New York", state: "NY", note: "Spectrum and Verizon Fios. Compare Wi-Fi and Ethernet on the same program if your stick supports both." },
  { slug: "los-angeles", name: "Los Angeles", state: "CA", note: "Spectrum / AT&T. 5 GHz Wi-Fi or a $15 Ethernet adapter on the stick." },
  { slug: "houston", name: "Houston", state: "TX", note: "Xfinity and AT&T fiber. Check your player’s 4K requirements and test on the stick at viewing time." },
  { slug: "miami", name: "Miami", state: "FL", note: "AT&T and Xfinity. Test the 24h trial on the same Wi-Fi you watch at night." },
  { slug: "chicago", name: "Chicago", state: "IL", note: "Xfinity. Record the app, error and local time before changing your Wi-Fi settings." },
  { slug: "dallas", name: "Dallas", state: "TX", note: "AT&T fiber and Spectrum. Trial first, then pick a plan on WhatsApp." },
  { slug: "atlanta", name: "Atlanta", state: "GA", note: "Xfinity / AT&T. Check your model in the Fire TV setup guide before installing a player." },
  { slug: "phoenix", name: "Phoenix", state: "AZ", note: "Cox and CenturyLink. 24h trial, no card, city + device on WhatsApp." },
  { slug: "philadelphia", name: "Philadelphia", state: "PA", note: "Xfinity and Verizon. Trial on the same Wi-Fi you use after 8pm." },
  { slug: "seattle", name: "Seattle", state: "WA", note: "Xfinity / Ziply. If HD video freezes, check whether one channel or every channel is affected." },
  { slug: "denver", name: "Denver", state: "CO", note: "Xfinity and CenturyLink. Same USD 5–65 plans, 24h trial, no card." },
  { slug: "boston", name: "Boston", state: "MA", note: "Xfinity / Verizon. Check the Appstore on your Fire TV for a player that supports its operating system." },
  { slug: "orlando", name: "Orlando", state: "FL", note: "Spectrum and AT&T. Test live sports at night on the 24h trial first." },
  { slug: "las-vegas", name: "Las Vegas", state: "NV", note: "Cox. 24h trial on your own stick. City + device on WhatsApp." },
  { slug: "san-diego", name: "San Diego", state: "CA", note: "Cox / Spectrum. Check the signal at your TV and confirm the model before buying an adapter." },
  { slug: "washington-dc", name: "Washington DC", state: "DC", note: "Xfinity / Verizon. Confirm the player for your Fire TV model. Trial first." },
] as const;

export type CitySlug = (typeof CITIES)[number]["slug"];

export function cityBySlug(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}
