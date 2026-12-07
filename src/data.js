import raw from "./themes.json";

// display names, the logo Velt itself shows on velt.dev, and where the comment pin sits on each screenshot (%)
const META = {
  datarails: { name: "Datarails", logo: "logo-datarails.png", pin: [30, 34], who: "Maya", what: "Is this the Q4 number or the forecast?" },
  leadpages: { name: "Leadpages", logo: "logo-leadpages.png", pin: [62, 44], who: "Sam", what: "Swap this hero for the winning variant?" },
  sendtrumpet: { name: "Trumpet", logo: "logo-trumpet.png", pin: [64, 26], who: "Leo", what: "Can legal sign off on this pricing line?" },
  classwallet: { name: "ClassWallet", logo: "logo-classwallet.png", pin: [24, 46], who: "Nina", what: "Parents keep missing this button. Bigger?" },
  flyr: { name: "FLYR", logo: "logo-flyr.png", pin: [30, 42], who: "Omar", what: "Fare rule looks wrong for this route." },
  safetykit: { name: "SafetyKit", logo: "logo-safetykit.png", pin: [36, 26], who: "Jess", what: "Flagging this one for a second review." },
  velt: { name: "Velt", logo: null, pin: [24, 40], who: "Priya", what: "Can we tighten this headline before it ships?" },
};

export const THEMES = raw
  .filter((t) => !t.error)
  .map((t) => ({ ...t, ...META[t.shot], host: t.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") }));

export const FAILED = raw.filter((t) => t.error).map((t) => t.url.replace(/^https?:\/\//, ""));

export const LOGOS = ["google", "freshworks", "altana", "varonis", "stagwell", "datarails", "leadpages", "trumpet", "flyr", "safetykit", "classwallet"];

export const STEPS = [
  ["Open the page", "A headless browser loads the live URL. No login, no Figma file, no design handoff."],
  ["Find the real buttons", "It looks for the biggest coloured call-to-action on the page and reads its fill, text colour and corner radius."],
  ["Read the room", "Body font, the background that covers the most screen, and the text colour people actually read."],
  ["Map to Velt tokens", "Everything lands on names from Velt's own CSS variables reference: accent, accent-hover, accent-light, background, border, text, radius, font."],
  ["Check contrast", "White or black text on the accent, whichever reads better. Accent text gets darkened if it would be too faint on the background."],
  ["Write dark mode too", "If the site has a dark section, dark mode uses it. If not, a near-black that matches."],
];
