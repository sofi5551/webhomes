// Copy for the pilot landing pages. Only use facts already published on the site.
// Add preview: true to a page to hide it from Google (noindex) while drafting.

const HOW_IT_WORKS = [
  { title: "Tell us about your property", text: "Submit your address and a few details." },
  {
    title: "We review comparable sales",
    text: "We look at recent sales within about 1–2 miles and the property's condition, then give you a ballpark offer range. There is no obligation.",
  },
  {
    title: "Inspection period",
    text: "If we agree on a price, we have a 14-day inspection period to look at the property.",
  },
  {
    title: "Closing",
    text: "We aim to close in 25–30 days, working with a local title company.",
  },
];

export const landingPages = {
  "sell-my-house-fast-tennessee": {
    path: "/sell-my-house-fast-tennessee",
    crumb: "Sell My House in Tennessee",
    title: "Sell My House Fast in Tennessee | Cash Offer | Webhomes",
    description:
      "Selling a house in Tennessee? Get a no-obligation cash offer from Webhomes, a family-owned buyer. We buy as-is, so no repairs are needed.",
    h1: "Sell Your Tennessee House As-Is for Cash",
    image: "/tennessee-house.webp",
    imageAlt: "A grey two-story house with a porch and a large green lawn",
    intro:
      "Webhomes is a family-owned real estate investment group that buys houses directly from homeowners in Tennessee. If you want to sell without repairs, listings or showings, we can look at your property and make you an offer.",
    stepsHeading: "How selling to Webhomes works in Tennessee",
    steps: HOW_IT_WORKS,
    sections: [
      {
        heading: "Why Tennessee homeowners sell as-is",
        text: "Many homeowners sell as-is because the house needs repairs, they are relocating, or they just want a simpler sale.",
      },
    ],
    faq: [
      { q: "Do I need to make repairs first?", a: "No. We buy houses as-is, including ones that need work." },
      { q: "Is there any obligation?", a: "No. The offer range is no-obligation." },
      { q: "Which other states do you buy in?", a: "We buy in FL, TN, AL, TX, GA, NC, SC and MI." },
    ],
  },

  "sell-inherited-house-as-is": {
    path: "/sell-inherited-house-as-is",
    crumb: "Sell an Inherited House",
    title: "Sell an Inherited House As-Is | Cash Offer | Webhomes",
    description:
      "Inherited a house you don't want to keep or repair? Webhomes buys inherited properties as-is. Get a no-obligation offer range today.",
    h1: "Sell an Inherited House As-Is",
    image: "/home-7.webp",
    imageAlt: "A red character house with a white porch and flowering bushes",
    intro:
      "Inheriting a house can mean repairs, taxes, utility bills and decisions you didn't plan for. If you would rather sell than manage it, Webhomes can make you a no-obligation offer on the property as it is.",
    stepsHeading: "What we do",
    steps: HOW_IT_WORKS,
    sections: [
      {
        heading: "Why people sell inherited houses",
        list: [
          "The house needs repairs or clearing out.",
          "The heirs live in different places.",
          "Keeping up costs and upkeep isn't practical.",
        ],
      },
      {
        heading: "Before you sell",
        text: "Selling an inherited home usually depends on who legally holds title and whether the estate is settled. We are not lawyers, so you may want to check with an estate attorney or your title company.",
      },
    ],
    faq: [
      { q: "Do I need to fix anything?", a: "No. We buy houses as-is." },
      { q: "How long does closing take?", a: "We aim to close in 25–30 days." },
      { q: "Do you buy in my state?", a: "We buy in FL, TN, AL, TX, GA, NC, SC and MI." },
    ],
  },

  "sell-my-house-before-foreclosure": {
    path: "/sell-my-house-before-foreclosure",
    crumb: "Selling Before Foreclosure",
    title: "Sell My House Before Foreclosure | Webhomes",
    description:
      "Behind on your mortgage and thinking of selling? Webhomes can give you a no-obligation cash offer range. Get in touch to see if we can help.",
    h1: "Selling Your House Before Foreclosure",
    image: "/quiet-street-house.webp",
    imageAlt: "A light grey house with a front porch and a green lawn",
    intro:
      "If you are behind on your mortgage, time matters. Selling the house can be one option to explore. Webhomes buys houses as-is and can give you a no-obligation offer range.",
    stepsHeading: "How we can help",
    steps: HOW_IT_WORKS,
    sections: [
      {
        heading: "What to know first",
        text: "We can't promise a sale will stop a foreclosure, because timelines depend on your lender and your state. Contact your lender, and consider speaking to a housing counselor or attorney as well.",
      },
    ],
    faq: [
      { q: "Is the offer binding?", a: "No. The offer range is no-obligation." },
      { q: "Which states do you buy in?", a: "We buy in FL, TN, AL, TX, GA, NC, SC and MI." },
    ],
  },
};
