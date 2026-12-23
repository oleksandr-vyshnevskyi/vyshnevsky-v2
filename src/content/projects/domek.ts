import type { Project } from "../types";

export const domek: Project = {
  slug: "domek",
  name: "Domek",
  year: "2026",
  group: "product",
  kind: { en: "Full-stack booking platform", pl: "Platforma rezerwacji full-stack" },
  summary: {
    en: "A marketplace for short stays in Poland. Guests search and book, hosts publish listings and confirm requests, an admin moderates the catalogue.",
    pl: "Serwis do rezerwacji krótkich pobytów w Polsce. Goście szukają i rezerwują, gospodarze dodają ogłoszenia i potwierdzają prośby, a administrator moderuje katalog.",
  },
  role: { en: "Design, frontend and backend", pl: "Projekt, frontend i backend" },
  stack: "Next.js, TypeScript, Prisma, PostgreSQL",
  tools: "Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Better Auth, TanStack Query",
  featured: {
    en: "Booking platform for short stays in Poland, built alone from database to tests.",
    pl: "Serwis rezerwacji krótkich pobytów w Polsce, zbudowany samodzielnie od bazy danych po testy.",
  },
  site: "https://domek-six.vercel.app/",
  code: "https://github.com/oleksandr-vyshnevskyi/domek",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  note: {
    en: "The demo is open: sign in as a guest or a host in one click. The interface is in Polish.",
    pl: "Demo jest otwarte: konto gościa lub gospodarza jednym kliknięciem. Interfejs jest po polsku.",
  },
  content: {
    type: "story",
    chapters: [
      {
        title: {
          en: "A search you can send to a friend",
          pl: "Wyszukiwanie, które można wysłać znajomym",
        },
        text: {
          en: "City, dates, guests, filters and sorting are all kept in the address. Copy the link and the other person sees the same list. Refresh the page and nothing is lost.",
          pl: "Miasto, daty, liczba gości, filtry i sortowanie są zapisane w adresie. Skopiuj link, a druga osoba zobaczy tę samą listę. Po odświeżeniu strony nic nie znika.",
        },
        shots: [
          {
            file: "domek-1.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Search results for Zakopane with filters",
              pl: "Wyniki wyszukiwania dla Zakopanego z filtrami",
            },
          },
        ],
        crop: "88% 0",
      },
      {
        title: {
          en: "Only the calendar stays awake",
          pl: "Na bieżąco odświeża się tylko kalendarz",
        },
        text: {
          en: "Pages read their data on the server and arrive ready. The one thing that refreshes in the browser is the availability calendar, right after a booking.",
          pl: "Strony czytają dane na serwerze i przychodzą gotowe. W przeglądarce odświeża się jedynie kalendarz dostępności, zaraz po rezerwacji.",
        },
        shots: [
          {
            file: "domek-3.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Booking page with the availability calendar",
              pl: "Strona rezerwacji z kalendarzem dostępności",
            },
          },
        ],
      },
      {
        title: { en: "One booking, two sides", pl: "Jedna rezerwacja, dwie strony" },
        text: {
          en: "A guest sends a request, a host confirms or declines it, an admin looks after the catalogue. Session, role and ownership are checked on the server in every action, not just hidden in the interface.",
          pl: "Gość wysyła prośbę, gospodarz ją potwierdza lub odrzuca, a administrator dba o katalog. Sesja, rola i własność są sprawdzane na serwerze w każdej akcji, a nie tylko ukryte w interfejsie.",
        },
        shots: [
          {
            file: "domek-4.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Guest bookings", pl: "Rezerwacje gościa" },
          },
          {
            file: "domek-5.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Host panel with booking requests",
              pl: "Panel gospodarza z prośbami o rezerwację",
            },
          },
        ],
        tabs: { en: ["Guest", "Host"], pl: ["Gość", "Gospodarz"] },
      },
    ],
    factsTitle: { en: "How I know it works", pl: "Skąd wiem, że to działa" },
    facts: [
      {
        label: { en: "Units and components", pl: "Jednostki i komponenty" },
        text: { en: "Vitest and Testing Library", pl: "Vitest i Testing Library" },
      },
      {
        label: { en: "The whole booking flow", pl: "Cały proces rezerwacji" },
        text: {
          en: "Playwright in a real browser, on a separate database branch",
          pl: "Playwright w prawdziwej przeglądarce, na osobnej gałęzi bazy",
        },
      },
      {
        label: { en: "Every push", pl: "Każdy push" },
        text: {
          en: "GitHub Actions runs all the checks again",
          pl: "GitHub Actions uruchamia wszystkie testy od nowa",
        },
      },
      {
        label: { en: "Speed and accessibility", pl: "Szybkość i dostępność" },
        text: {
          en: "Lighthouse on mobile: 96 to 98 for performance, 100 for accessibility",
          pl: "Lighthouse mobile: 96–98 za wydajność, 100 za dostępność",
        },
      },
      {
        label: { en: "The public demo", pl: "Publiczne demo" },
        text: {
          en: "Editing is locked and a daily job resets the bookings",
          pl: "Edycja jest zablokowana, a codzienne zadanie resetuje rezerwacje",
        },
      },
    ],
  },
  scene: {
    en: {
      title: "Two guests want the same nights",
      text: "This is the hardest part of any booking site. Drag the two stays, then let Anna and Piotr press Book at the same moment.",
      month: "January",
      book: "Book both at once",
      again: "Try again",
      taken: "taken",
      stay: "Stay of",
      from: "from",
      to: "to",
      overlap: "Some nights overlap. Only one of them can get the place.",
      apart: "No shared nights. Both should get through.",
      wait: "Both requests reach the server at the same moment.",
      bothBooked: "Both are booked. Nothing overlapped, so nobody had to be refused.",
      won: [
        "Anna got the place. Piotr’s request collided with hers, was run again and saw that the nights were taken.",
        "Piotr got the place. Anna’s request collided with his, was run again and saw that the nights were taken.",
      ],
    },
    pl: {
      title: "Dwoje gości chce tych samych nocy",
      text: "To najtrudniejsza część każdego serwisu rezerwacji. Przesuń oba pobyty i pozwól Annie i Piotrowi zarezerwować w tej samej chwili.",
      month: "stycznia",
      book: "Zarezerwuj oba naraz",
      again: "Jeszcze raz",
      taken: "zajęte",
      stay: "Pobyt:",
      from: "od",
      to: "do",
      overlap: "Część nocy się pokrywa. Miejsce dostanie tylko jedna osoba.",
      apart: "Brak wspólnych nocy. Obie rezerwacje powinny przejść.",
      wait: "Oba zapytania docierają do serwera w tej samej chwili.",
      bothBooked:
        "Obie rezerwacje przyjęte. Nic się nie pokrywało, więc nikomu nie trzeba było odmawiać.",
      won: [
        "Miejsce dostała Anna. Zapytanie Piotra weszło z nią w konflikt, zostało ponowione i zobaczyło, że noce są już zajęte.",
        "Miejsce dostał Piotr. Zapytanie Anny weszło z nim w konflikt, zostało ponowione i zobaczyło, że noce są już zajęte.",
      ],
    },
  },
};
