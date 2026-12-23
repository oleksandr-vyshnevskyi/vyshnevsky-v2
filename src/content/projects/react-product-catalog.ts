import type { Project } from "../types";

export const shelf: Project = {
  slug: "react-product-catalog",
  name: "Shelf",
  year: "2026",
  group: "product",
  kind: { en: "React product catalogue", pl: "Katalog produktów w React" },
  summary: {
    en: "A single-page product catalogue on a public API that behaves like a real app: routing, data loading, search and forms.",
    pl: "Jednostronicowy katalog produktów na publicznym API, który działa jak prawdziwa aplikacja: routing, pobieranie danych, wyszukiwanie i formularze.",
  },
  role: { en: "Design and development", pl: "Projekt i wdrożenie" },
  stack: "React, TypeScript, Vite, React Router",
  tools: "React, TypeScript, Vite, React Router, React Hook Form, Zod, CSS Modules",
  featured: {
    en: "Product catalogue with search, filters and a validated review form, no UI library.",
    pl: "Katalog z wyszukiwarką, filtrami i formularzem opinii z walidacją, bez biblioteki UI.",
  },
  site: "https://react-product-catalog-ecru.vercel.app/",
  code: "https://github.com/oleksandr-vyshnevskyi/react-product-catalog",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "An empty result is a screen too", pl: "Pusty wynik to też ekran" },
        text: {
          en: "Search by name, filter by category. When nothing fits, the page says so and offers one button to start over. Loading and errors have screens of their own as well.",
          pl: "Szukasz po nazwie, filtrujesz po kategorii. Gdy nic nie pasuje, strona mówi o tym wprost i daje jeden przycisk, żeby zacząć od nowa. Ładowanie i błędy też mają własne ekrany.",
        },
        shots: [
          {
            file: "shelf-list.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Catalogue with products", pl: "Katalog z produktami" },
          },
          {
            file: "shelf-empty.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Catalogue with no matching products",
              pl: "Katalog bez pasujących produktów",
            },
          },
        ],
        tabs: { en: ["Products", "Nothing found"], pl: ["Produkty", "Brak wyników"] },
        crop: "none",
      },
      {
        title: { en: "Quick clicks, right product", pl: "Szybkie kliknięcia, właściwy produkt" },
        text: {
          en: "Jump between products as fast as you like. Requests that are no longer needed get cancelled, so an old answer never lands on a new page.",
          pl: "Możesz przeskakiwać między produktami tak szybko, jak chcesz. Niepotrzebne już zapytania są anulowane, więc stara odpowiedź nigdy nie trafi na nową stronę.",
        },
        shots: [
          {
            file: "shelf-item.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Product page", pl: "Strona produktu" },
          },
        ],
        crop: "50% 0",
      },
      {
        title: { en: "A form that helps", pl: "Formularz, który pomaga" },
        text: {
          en: "An error appears only after you leave the field, says what to fix and reaches screen readers too.",
          pl: "Błąd pojawia się dopiero po opuszczeniu pola, mówi, co poprawić, i dociera też do czytników ekranu.",
        },
        shots: [
          {
            file: "shelf-form.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Review form with errors", pl: "Formularz opinii z błędami" },
          },
        ],
        crop: "none",
      },
      {
        title: { en: "No UI library", pl: "Bez biblioteki UI" },
        text: {
          en: "Every component and layout is written by hand in CSS Modules, from a wide screen down to a phone.",
          pl: "Każdy komponent i układ jest napisany ręcznie w CSS Modules, od szerokiego ekranu po telefon.",
        },
        shots: [
          {
            file: "shelf-phone.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Three screens of the catalogue on a phone",
              pl: "Trzy ekrany katalogu na telefonie",
            },
          },
        ],
        crop: "none",
      },
    ],
    factsTitle: { en: "Inside the code", pl: "W środku kodu" },
    facts: [
      {
        label: { en: "Strict TypeScript", pl: "TypeScript w trybie strict" },
        text: {
          en: "No any, and form types come straight from the Zod schema",
          pl: "Bez any, a typy formularza wynikają wprost ze schematu Zod",
        },
      },
      {
        label: { en: "One hook for data", pl: "Jeden hook do danych" },
        text: {
          en: "A generic useFetch handles loading, errors and cancelled requests",
          pl: "Generyczny useFetch obsługuje ładowanie, błędy i anulowane zapytania",
        },
      },
      {
        label: { en: "Shared layout", pl: "Wspólny layout" },
        text: { en: "Nested routes in React Router", pl: "Zagnieżdżone trasy w React Router" },
      },
      {
        label: { en: "Real data", pl: "Prawdziwe dane" },
        text: {
          en: "Products come from the public DummyJSON API",
          pl: "Produkty pochodzą z publicznego API DummyJSON",
        },
      },
    ],
  },
};
