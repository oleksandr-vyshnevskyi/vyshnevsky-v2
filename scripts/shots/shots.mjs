const gh = "https://oleksandr-vyshnevskyi.github.io";

const desktop = { width: 1440, height: 810 };
const cover = { width: 1920, height: 1080 };
const tall = { width: 1440, height: 1006 };
const phone = { width: 390, height: 844, scale: 3, mobile: true };

const top = (url, size = desktop) => ({ size, steps: [{ goto: url }, { wait: 1500 }] });
const at = (url, text, offset = 120, size = desktop) => ({
  size,
  steps: [{ goto: url }, { wait: 1200 }, { scrollTo: text, offset }, { wait: 1200 }],
});

const domekGuest = [
  { goto: "https://domek-six.vercel.app/login" },
  { click: "Wejdź jako gość" },
  { waitUrl: "**/account/**" },
];
const domekHost = [
  { goto: "https://domek-six.vercel.app/login" },
  { click: "Wejdź jako gospodarz" },
  { waitUrl: (url) => !url.pathname.endsWith("/login") },
];
const taskflow = [
  { goto: "https://taskflow-beige-gamma.vercel.app/" },
  { click: "EN", exact: true },
  { click: "Try without signing up" },
  { waitLink: "Calendar", timeout: 90000 },
  { wait: 3500 },
];
const taskflowPage = (name) => [...taskflow, { click: name, role: "link" }, { wait: 3500 }];
const strata = "https://oleksandr-vyshnevskyi.github.io/Strata.github.io/";
const shelf = "https://react-product-catalog-ecru.vercel.app/";
const halny = "https://halny-barbering.vercel.app/";

export const shots = {
  "ad-aerospace": {
    cover: top("https://ad-aero.com/", cover),
    "ad-map": top("https://ad-aero.com/systems/", tall),
    "ad-list": top("https://ad-aero.com/lrus/category/cameras/", tall),
    "ad-item": top("https://ad-aero.com/lrus/fv-0461/", tall),
    "ad-en": top("https://ad-aero.com/about/", tall),
    "ad-ar": top("https://ad-aero.com/ar/about-ar/", tall),
    "ad-3d": at("https://ad-aero.com/4k/", "The camera from every angle", 80, tall),
  },
  domek: {
    cover: top("https://domek-six.vercel.app/", cover),
    "domek-1": {
      size: tall,
      steps: [
        ...domekGuest,
        { goto: "https://domek-six.vercel.app/search?city=Zakopane" },
        { wait: 2000 },
      ],
    },
    "domek-3": {
      size: tall,
      steps: [
        ...domekGuest,
        { goto: "https://domek-six.vercel.app/listings/106" },
        { wait: 2000 },
        { scrollTo: "Dostępność", offset: 320 },
        { wait: 800 },
      ],
    },
    "domek-4": {
      size: tall,
      steps: [
        ...domekGuest,
        { goto: "https://domek-six.vercel.app/account/bookings" },
        { wait: 2000 },
      ],
    },
    "domek-5": {
      size: tall,
      steps: [...domekHost, { goto: "https://domek-six.vercel.app/host" }, { wait: 2000 }],
    },
  },
  taskflow: {
    cover: { size: cover, steps: taskflow },
    "tf-today": { size: tall, steps: taskflow },
    "tf-goals": { size: tall, steps: taskflowPage("Goals") },
    "tf-projects": { size: tall, steps: taskflowPage("Projects") },
    "tf-calendar": { size: tall, steps: taskflowPage("Calendar") },
    "tf-assistant": {
      size: tall,
      steps: [...taskflow, { click: "Assistant" }, { wait: 1500 }],
    },
  },
  strata: {
    cover: { size: cover, steps: [{ goto: strata }, { wait: 6000 }] },
    "strata-night": {
      size: desktop,
      steps: [
        { goto: strata },
        { wait: 6000 },
        { scrollTo: "Night shift", heading: true, offset: 90 },
        { wait: 2500 },
      ],
    },
    "strata-anatomy": {
      size: desktop,
      steps: [
        { goto: strata },
        { wait: 6000 },
        { scrollTo: "Anatomy", heading: true, offset: 90 },
        { wait: 2500 },
      ],
    },
    "strata-cast": {
      size: desktop,
      steps: [
        { goto: strata },
        { wait: 6000 },
        { scrollTo: "The cast", heading: true, offset: 90 },
        { wait: 2500 },
      ],
    },
    ...Object.fromEntries(
      ["Polar white", "Midnight gold", "Field green", "Signal red"].map((name, i) => [
        `strata-colour-${i + 1}`,
        {
          size: desktop,
          part: true,
          steps: [
            { goto: strata },
            { wait: 6000 },
            { scrollTo: "The cast", heading: true, offset: 90 },
            { wait: 1500 },
            { click: name },
            { wait: 2500 },
          ],
        },
      ]),
    ),
    ...Object.fromEntries(
      ["Built for", "Anatomy", "Night shift", "The cast", "Go where"].map((text, i) => [
        `strata-phone-${i + 1}`,
        {
          size: phone,
          part: true,
          steps: [
            { goto: strata },
            { wait: 6000 },
            ...(i ? [{ scrollTo: text, heading: true, offset: 80 }] : []),
            { wait: 2500 },
          ],
        },
      ]),
    ),
  },
  "react-product-catalog": {
    cover: top(shelf, cover),
    "shelf-list": top(`${shelf}catalog`, tall),
    "shelf-empty": {
      size: tall,
      steps: [
        { goto: `${shelf}catalog` },
        { wait: 1500 },
        { fill: ["input", "unicorn"] },
        { wait: 1500 },
      ],
    },
    "shelf-item": {
      size: tall,
      steps: [
        { goto: `${shelf}catalog` },
        { wait: 1500 },
        { click: "Knoll Saarinen" },
        { wait: 2000 },
      ],
    },
    "shelf-form": {
      size: tall,
      steps: [
        { goto: `${shelf}catalog` },
        { wait: 1500 },
        { click: "Knoll Saarinen" },
        { wait: 2000 },
        { scrollTo: "Write a review", offset: 120 },
        { click: "Submit review" },
        { wait: 800 },
      ],
    },
    "shelf-phone-1": { size: phone, part: true, steps: [{ goto: shelf }, { wait: 1500 }] },
    "shelf-phone-2": {
      size: phone,
      part: true,
      steps: [{ goto: `${shelf}catalog` }, { wait: 1500 }],
    },
    "shelf-phone-3": {
      size: phone,
      part: true,
      steps: [{ goto: `${shelf}catalog` }, { wait: 1500 }, { click: "Rolex" }, { wait: 2000 }],
    },
  },
  "halny-barbering": {
    cover: { size: cover, steps: [{ goto: halny }, { wait: 7000 }] },
    "halny-book": {
      size: tall,
      steps: [{ goto: halny }, { wait: 5000 }, { click: "Zarezerwuj" }, { wait: 4000 }],
    },
    "halny-services": { size: tall, steps: [{ goto: `${halny}uslugi` }, { wait: 6000 }] },
    "halny-barbers": { size: tall, steps: [{ goto: `${halny}barberzy` }, { wait: 6000 }] },
    "halny-story": { size: tall, steps: [{ goto: `${halny}o-nas` }, { wait: 6000 }] },
  },
  qbl: {
    cover: top(`${gh}/QBL.github.io/`, cover),
    "qbl-menu": {
      size: desktop,
      steps: [
        { goto: `${gh}/QBL.github.io/` },
        { wait: 1500 },
        { click: "Products" },
        { wait: 1200 },
      ],
    },
    "qbl-references": {
      size: desktop,
      steps: [
        { goto: `${gh}/QBL.github.io/` },
        { wait: 1500 },
        { scrollTo: "Reference highlights", heading: true, offset: 80 },
        { wait: 1500 },
      ],
    },
    "qbl-planning": at(`${gh}/QBL.github.io/`, "Planning process", 300),
  },
  "dream-apart": {
    cover: top(`${gh}/DreamApart/`, cover),
    "screen-1": {
      size: desktop,
      steps: [{ goto: `${gh}/DreamApart/` }, { wait: 1500 }, { click: "Filtry" }, { wait: 1000 }],
    },
    "screen-2": {
      size: desktop,
      steps: [{ goto: `${gh}/DreamApart/product-cart.html` }, { wait: 2500 }],
    },
  },
  "htp-group": {
    cover: top(`${gh}/HTP.github.io/`, cover),
    "screen-1": {
      size: desktop,
      steps: [
        { goto: `${gh}/HTP.github.io/` },
        { wait: 1200 },
        { click: "Services", role: "link" },
        { wait: 2000 },
      ],
    },
    "screen-2": {
      size: desktop,
      steps: [
        { goto: `${gh}/HTP.github.io/` },
        { wait: 1200 },
        { click: "About us", role: "link" },
        { wait: 2000 },
      ],
    },
  },
  "kaas-kitchens": {
    cover: top(`${gh}/KAAS.github.io/`, cover),
    "screen-1": {
      size: desktop,
      steps: [{ goto: `${gh}/KAAS.github.io/closet.html` }, { wait: 3000 }],
    },
    "screen-2": {
      size: desktop,
      steps: [
        { goto: `${gh}/KAAS.github.io/closet.html` },
        { wait: 2500 },
        { click: "Шкаф KS-1", exact: true },
        { wait: 3000 },
      ],
    },
  },
  "karma-hair-transplant": {
    cover: top(`${gh}/karma-hair.github.io/`, cover),
    "screen-1": at(`${gh}/karma-hair.github.io/`, "Neue Haare für ein neues Leben", 200),
    "screen-2": at(`${gh}/karma-hair.github.io/`, "Unser Leistungsangebot", 60),
  },
  "levantine-collective": {
    cover: {
      size: cover,
      steps: [{ goto: `${gh}/LevantineCollective.github.io/` }, { wait: 5000 }],
    },
    "screen-1": {
      size: desktop,
      steps: [{ goto: `${gh}/LevantineCollective.github.io/quiz.html` }, { wait: 4000 }],
    },
    "screen-2": {
      size: desktop,
      steps: [
        { goto: `${gh}/LevantineCollective.github.io/` },
        { wait: 4000 },
        { scrollTo: "Tatreez: A Story in Stitches", heading: true, offset: 120 },
        { wait: 2500 },
      ],
    },
  },
  "nations-on-fire": {
    cover: top(`${gh}/Nations-On-Fire-git.io/`, cover),
    "screen-1": {
      size: desktop,
      steps: [{ goto: `${gh}/Nations-On-Fire-git.io/event.html` }, { wait: 3000 }],
    },
    "screen-2": {
      size: desktop,
      steps: [{ goto: `${gh}/Nations-On-Fire-git.io/contact.html` }, { wait: 3000 }],
    },
  },
  skicarv: {
    cover: top(`${gh}/Ski-Carv.github.io/`, cover),
    "screen-1": at(`${gh}/Ski-Carv.github.io/`, "Atomic", 100),
    "screen-2": at(`${gh}/Ski-Carv.github.io/`, "Szkolenia indywidualne", 300),
  },
  "vr-lounge": {
    cover: top(`${gh}/VRLounge2.github.io/`, cover),
    "screen-1": {
      size: desktop,
      steps: [
        { goto: `${gh}/VRLounge2.github.io/` },
        { wait: 2000 },
        { scrollTo: "Attractions", heading: true, offset: 60 },
        { wait: 2000 },
      ],
    },
  },
  oponyplus: {
    cover: top("https://oponyplus.vercel.app/", cover),
    "screen-1": at("https://oponyplus.vercel.app/", "Policz koszt", 40),
    "screen-2": at("https://oponyplus.vercel.app/", "Odpowiada, kiedy", 40),
  },
  "iml-technology": {
    cover: top(`${gh}/IMLwebsite.github.io/`, cover),
    "screen-1": at(`${gh}/IMLwebsite.github.io/`, "W naszych rozwiązaniach", 120),
    "screen-2": at(`${gh}/IMLwebsite.github.io/`, "Nasze produkty", 120),
  },
  "crm-calendar": {
    cover: top(`${gh}/CRM.github.io/`, cover),
    "screen-1": at(`${gh}/CRM.github.io/`, "Introducing the future", 120),
    "screen-2": at(`${gh}/CRM.github.io/`, "subscription Plans", 120),
  },
  "restaurant-business": {
    cover: top(`${gh}/Restaurant-Busienss.github.io/`, cover),
    "screen-1": at(`${gh}/Restaurant-Busienss.github.io/`, "Галерея", 80),
    "screen-2": at(`${gh}/Restaurant-Busienss.github.io/`, "Наше меню", 80),
  },
  "matrix-technology": {
    cover: { size: cover, steps: [{ goto: "http://matrix.dreamerstudio.pl/" }, { wait: 4000 }] },
    "screen-1": at("http://matrix.dreamerstudio.pl/", "Our products", 80),
    "screen-2": at("http://matrix.dreamerstudio.pl/", "We design new solutions", 80),
  },
  finsweet: {
    cover: top(`${gh}/finsweetwebsiteoleksandr.github.io/home.html`, cover),
    "screen-1": at(`${gh}/finsweetwebsiteoleksandr.github.io/home.html`, "What we do", 100),
    "screen-2": at(
      `${gh}/finsweetwebsiteoleksandr.github.io/home.html`,
      "How we spend your donations",
      100,
    ),
  },
};
