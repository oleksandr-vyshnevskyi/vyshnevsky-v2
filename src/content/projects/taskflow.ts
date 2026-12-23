import type { Project } from "../types";

export const taskflow: Project = {
  slug: "taskflow",
  name: "TaskFlow",
  year: "2026",
  group: "product",
  kind: { en: "Full-stack planner", pl: "Planer full-stack" },
  summary: {
    en: "A planner for any horizon, from today to several years. It suggests what to do now, forecasts whether you will make it and turns plain notes into tasks.",
    pl: "Planer na dowolny horyzont, od dziś do kilku lat naprzód. Podpowiada, co zrobić teraz, prognozuje, czy zdążysz, i zamienia zwykłe notatki w zadania.",
  },
  role: { en: "Design, frontend and backend", pl: "Projekt, frontend i backend" },
  stack: "React, TypeScript, NestJS, PostgreSQL",
  tools: "React, TypeScript, NestJS, Prisma, PostgreSQL, TanStack Query, Zod, SCSS Modules",
  featured: {
    en: "A planner that connects goals for years ahead with what to do this afternoon.",
    pl: "Planer, który łączy cele na lata z tym, co zrobić dziś po południu.",
  },
  site: "https://taskflow-beige-gamma.vercel.app/",
  cover: { file: "cover.webp", width: 3840, height: 2160 },
  note: {
    en: "You can try it without signing up, the demo account lives for a day. The source code is private for now.",
    pl: "Możesz wypróbować bez rejestracji, konto demo działa przez dobę. Kod źródłowy jest na razie prywatny.",
  },
  content: {
    type: "story",
    chapters: [
      {
        title: { en: "A day that actually fits", pl: "Dzień, który naprawdę się mieści" },
        text: {
          en: "The app looks at how many free hours you have and packs them like a suitcase: the important things go in first and nothing is forced in. Next to each task it says why it is there.",
          pl: "Aplikacja sprawdza, ile masz wolnych godzin, i pakuje je jak walizkę: najpierw ważne rzeczy, nic na siłę. Przy każdym zadaniu mówi, dlaczego się tam znalazło.",
        },
        shots: [
          {
            file: "tf-today.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Today screen with a day plan", pl: "Ekran Dziś z planem dnia" },
          },
        ],
        crop: "0 0",
      },
      {
        title: { en: "From years to this afternoon", pl: "Od lat do dzisiejszego popołudnia" },
        text: {
          en: "Goals hold projects and projects hold tasks. The forecast is based on your real pace, so a goal that is running late shows it early.",
          pl: "Cele zawierają projekty, a projekty zadania. Prognoza opiera się na twoim prawdziwym tempie, więc spóźniony cel widać odpowiednio wcześnie.",
        },
        shots: [
          {
            file: "tf-goals.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Goals grouped by area of life", pl: "Cele według obszarów życia" },
          },
          {
            file: "tf-projects.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Projects with their progress", pl: "Projekty z postępem" },
          },
        ],
        tabs: { en: ["Goals", "Projects"], pl: ["Cele", "Projekty"] },
        crop: "0 0",
      },
      {
        title: { en: "Write it the way you think", pl: "Pisz tak, jak myślisz" },
        text: {
          en: "Type one ordinary sentence and it becomes a task with a date and a length. A big goal can be split into steps. The AI behind it can be swapped for another provider without touching the rest.",
          pl: "Wpisujesz jedno zwykłe zdanie, a powstaje zadanie z datą i czasem trwania. Duży cel można rozbić na kroki. AI, które za tym stoi, można wymienić na innego dostawcę bez ruszania reszty.",
        },
        shots: [
          {
            file: "tf-assistant.webp",
            width: 2880,
            height: 2012,
            alt: {
              en: "Assistant panel next to the day plan",
              pl: "Panel asystenta obok planu dnia",
            },
          },
        ],
        crop: "100% 0",
      },
      {
        title: { en: "One calendar, not two", pl: "Jeden kalendarz zamiast dwóch" },
        text: {
          en: "Events from other calendars come in through a link, and the plan is built around them.",
          pl: "Wydarzenia z innych kalendarzy trafiają tu przez link, a plan układa się wokół nich.",
        },
        shots: [
          {
            file: "tf-calendar.webp",
            width: 2880,
            height: 2012,
            alt: { en: "Week in the calendar", pl: "Tydzień w kalendarzu" },
          },
        ],
        crop: "0 0",
      },
    ],
    factsTitle: { en: "How it is put together", pl: "Jak to jest zbudowane" },
    facts: [
      {
        label: { en: "One set of rules", pl: "Jeden zestaw zasad" },
        text: {
          en: "React and NestJS share the same Zod contracts in one repository",
          pl: "React i NestJS korzystają z tych samych kontraktów Zod w jednym repozytorium",
        },
      },
      {
        label: { en: "Planning without the interface", pl: "Planowanie bez interfejsu" },
        text: {
          en: "The algorithms are pure functions in a package of their own, easy to test",
          pl: "Algorytmy to czyste funkcje w osobnym pakiecie, łatwe do testowania",
        },
      },
      {
        label: { en: "Tests", pl: "Testy" },
        text: {
          en: "Vitest, Playwright for whole scenarios, and GitHub Actions on every push",
          pl: "Vitest, Playwright dla całych scenariuszy i GitHub Actions przy każdym pushu",
        },
      },
      {
        label: { en: "Languages", pl: "Języki" },
        text: { en: "Polish, English and Ukrainian", pl: "Polski, angielski i ukraiński" },
      },
    ],
  },
};
