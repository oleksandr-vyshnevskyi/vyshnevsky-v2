import type { Project } from "../types";

export const halny: Project = {
  slug: "halny-barbering",
  name: "Halny",
  year: "2026",
  group: "concept",
  kind: { en: "Barbershop website", pl: "Strona barbershopu" },
  summary: {
    en: "A concept site for a fictional barbershop with two locations: a strong visual identity and a complete online booking flow.",
    pl: "Koncepcyjna strona fikcyjnego barbershopu z dwiema lokalizacjami: wyrazista identyfikacja i kompletna rezerwacja online.",
  },
  role: { en: "Design and development", pl: "Projekt i wdrożenie" },
  stack: "Next.js, TypeScript, GSAP, SCSS Modules",
  tools: "Next.js, TypeScript, GSAP, Lenis, SCSS Modules",
  featured: {
    en: "Editorial website for a barbershop with a booking flow you finish in a minute.",
    pl: "Edytorska strona barbershopu z rezerwacją, którą kończysz w minutę.",
  },
  site: "https://halny-barbering.vercel.app/",
  code: "https://github.com/oleksandr-vyshnevskyi/halny-barbering",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  note: {
    en: "The interface is in Polish. Bookings are simulated, so feel free to try one.",
    pl: "Rezerwacje są symulowane, więc śmiało wypróbuj jedną.",
  },
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "Booked in a minute", pl: "Rezerwacja w minutę" },
        text: {
          en: "Five short steps: place, service, barber, time, details. Free hours are worked out from the opening times and the length of the service, and the visit builds up on the right as you go.",
          pl: "Pięć krótkich kroków: miejsce, usługa, barber, termin, dane. Wolne godziny wynikają z godzin otwarcia i czasu trwania usługi, a wizyta układa się na bieżąco po prawej stronie.",
        },
        shots: [
          {
            file: "halny-book.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Choosing a date and time in the booking panel",
              pl: "Wybór daty i godziny w panelu rezerwacji",
            },
          },
        ],
        crop: "0 0",
      },
      {
        title: { en: "The button remembers", pl: "Przycisk pamięta" },
        text: {
          en: "Press Book next to a haircut or a barber and that step is already filled in. Nobody has to answer the same question twice.",
          pl: "Kliknij „Zarezerwuj” przy strzyżeniu albo barberze, a ten krok będzie już wypełniony. Nikt nie odpowiada dwa razy na to samo pytanie.",
        },
        shots: [
          {
            file: "halny-services.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Services page", pl: "Strona usług" },
          },
          {
            file: "halny-barbers.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Barbers page", pl: "Strona barberów" },
          },
        ],
        tabs: { en: ["Services", "Barbers"], pl: ["Usługi", "Barberzy"] },
        crop: "none",
      },
      {
        title: { en: "A shop with its own voice", pl: "Salon z własnym głosem" },
        text: {
          en: "Large serif headlines, warm paper tones and dark, quiet photography. Motion is there to set the pace of reading, not to show off.",
          pl: "Duże szeryfowe nagłówki, ciepłe odcienie papieru i ciemne, spokojne zdjęcia. Ruch nadaje tempo czytaniu, a nie popisuje się.",
        },
        shots: [
          {
            file: "halny-story.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Page about the barbershop", pl: "Strona o barbershopie" },
          },
        ],
        crop: "none",
      },
    ],
    factsTitle: { en: "Under the surface", pl: "Pod powierzchnią" },
    facts: [
      {
        label: { en: "Checked twice", pl: "Sprawdzane dwa razy" },
        text: {
          en: "The same validation runs in the browser and in the API route",
          pl: "Ta sama walidacja działa w przeglądarce i w trasie API",
        },
      },
      {
        label: { en: "Straight to the calendar", pl: "Prosto do kalendarza" },
        text: {
          en: "The last screen gives an .ics file for any calendar app",
          pl: "Ostatni ekran daje plik .ics dla dowolnego kalendarza",
        },
      },
      {
        label: { en: "No hidden data", pl: "Bez ukrytych danych" },
        text: {
          en: "It is a concept, so there is no database and nothing is stored",
          pl: "To projekt koncepcyjny: nie ma bazy i nic nie jest zapisywane",
        },
      },
      {
        label: { en: "Motion", pl: "Ruch" },
        text: {
          en: "GSAP and Lenis, switched off for people who ask for less movement",
          pl: "GSAP i Lenis, wyłączane u osób, które wolą mniej animacji",
        },
      },
    ],
  },
};
