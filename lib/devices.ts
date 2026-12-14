export const DEVICES = [
  {
    slug: "firestick",
    name: "Amazon Firestick",
    path: "/firestick",
    summary: "Find the model and generation under My Fire TV, then check whether the player supports Fire OS or Vega OS.",
  },
  {
    slug: "smart-tv",
    name: "Smart TV (Samsung / LG)",
    path: "/devices/smart-tv",
    summary: "Check your Samsung or LG model year, system version and US app listing before requesting a trial.",
    steps: [
      "Find the model and software version under Settings and Support. Menu names vary by model year.",
      "On the TV itself, search Samsung Apps or the LG Content Store for the player. Verify the publisher and supported model years.",
      "If the app is missing, ask the publisher about US availability for your exact TV. An Android phone download will not install on Samsung Tizen or LG webOS.",
    ],
  },
  {
    slug: "android",
    name: "Android TV / phone",
    path: "/devices/android",
    summary: "Check the Play Store on the actual device. A phone listing may not support Android TV or remote navigation.",
    steps: [
      "In Settings, open About to find the Android version. Search for the official player on Google Play from that device.",
      "Compare the app publisher and supported devices. On a TV, check that you can navigate the sign-in screen with the remote.",
      "Use your authorized account to test playback on your usual Wi-Fi. If the screen asks for a player license, check that fee separately from the service plan.",
    ],
  },
  {
    slug: "iphone",
    name: "iPhone / iPad",
    path: "/devices/iphone",
    summary: "Compare your iOS or iPadOS version with the player’s App Store requirements and check whether your account works on mobile.",
    steps: [
      "Open Settings, then General and About. Note the software version and model name without sharing your serial number.",
      "Open the US App Store listing. Check the publisher and the Compatibility section for your version of iOS or iPadOS.",
      "Sign in with your authorized account and test on Wi-Fi. If you also use AirPlay, ask whether the service permits it and try it on your own TV.",
    ],
  },
] as const;

export function deviceBySlug(slug: string) {
  return DEVICES.find((d) => d.slug === slug && d.slug !== "firestick");
}
