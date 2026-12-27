import type { Dictionary } from "./types";

export const pl: Dictionary = {
  meta: {
    home: {
      title: "Oleksandr Vyshnevskyi, Frontend Developer (React, Next.js)",
      description:
        "Frontend Developer, pracuję z React, Next.js i TypeScript. Projekty, doświadczenie i kontakt. Otwarty na pracę na etat.",
    },
    projects: {
      title: "Wszystkie projekty | Oleksandr Vyshnevskyi, Frontend Developer",
      description:
        "Strony i aplikacje webowe Oleksandra Vyshnevskyiego: aplikacje w React i Next.js, landing produktowy 3D, strony firmowe i projekty dla agencji od 2022 roku.",
    },
    contact: {
      title: "Kontakt | Oleksandr Vyshnevskyi, Frontend Developer",
      description:
        "Napisz do mnie: Oleksandr Vyshnevskyi, Frontend Developer. E-mail, LinkedIn, GitHub, Upwork i Fiverr.",
    },
    project: "Oleksandr Vyshnevskyi, Frontend Developer",
    lost: "Nie ma takiej strony | Oleksandr Vyshnevskyi",
  },
  nav: {
    work: "Projekty",
    about: "O mnie",
    contact: "Kontakt",
    skip: "Przejdź do treści",
    label: "Główna",
  },
  language: "Switch to English",
  hero: {
    role: "Frontend Developer.",
    lead: "React, Next.js i TypeScript, z zamiłowaniem do animacji i 3D.",
    cv: "Zobacz CV",
  },
  about: {
    statement:
      "Tworzę interfejsy w React, które szybko się ładują, są czytelne i działają dla każdego.",
    bio: "Komercyjnie tworzę strony od 2022 roku: z agencją Dreamer Studio i dla własnych klientów z całego świata, od stron firmowych po aplikacje webowe. Teraz szukam pracy na etacie jako frontend developer w zespole produktowym.",
  },
  work: {
    title: "Projekty",
    all: "Wszystkie projekty",
    open: "Zobacz projekt",
    list: "Widok listy",
    ribbon: "Widok wstęgi",
  },
  project: {
    role: "Rola",
    stack: "Technologie",
    year: "Rok",
    site: "Otwórz stronę",
    code: "Zobacz kod",
    inside: "Co jest w środku",
    next: "Następny projekt",
    screen: "ekran",
    zoom: "Powiększ",
    screens: "Wybierz ekran",
    imageMissing: "Obraz się nie wczytał",
  },
  experience: {
    title: "Doświadczenie",
    jobs: [
      {
        company: "Freelance",
        role: "Frontend Developer, Fiverr i Upwork",
        years: "2022 do teraz",
        text: "Strony i aplikacje webowe dla klientów z całego świata, od pierwszego szkicu po wdrożenie. Jeden z projektów to pełny redesign AD Aerospace: własny motyw WordPress w czterech językach, w tym arabskim z układem od prawej do lewej.",
        stack: "React, TypeScript, WordPress, PHP, GSAP, Three.js, Figma",
      },
      {
        company: "Dreamer Studio",
        role: "Frontend Developer, agencja",
        years: "2022 do 2023",
        text: "Wielostronicowe strony firmowe na podstawie projektów studia. Zbudowałem cały frontend QBL Systems oraz strony dla Nations On Fire, SkiCarv i Dream Apart.",
        stack: "HTML, SCSS, JavaScript, GSAP, Figma, Adobe XD",
      },
      {
        company: "IT Spark",
        role: "Stażysta frontend",
        years: "2025",
        text: "Zadania frontendowe z backlogu zespołu: nowe sekcje stron, poprawki układu i elementy interaktywne. Pracowałem w istniejącym kodzie, trzymając się jego designu i konwencji.",
        stack: "SCSS, Bootstrap, jQuery, Git",
      },
      {
        company: "CETUSPRO",
        role: "Stażysta frontend",
        years: "2024",
        text: "Responsywne strony i komponenty UI na podstawie makiet. Poprawiałem błędy w interfejsie i dbałem o spójny układ na różnych ekranach, zgodnie z procesem zespołu.",
        stack: "HTML, CSS, JavaScript, Git",
      },
      {
        company: "WSIiZ (UITM) Rzeszów",
        role: "Informatyka, inżynieria danych",
        years: "2023 do teraz",
        text: "Stacjonarne studia inżynierskie. Dają mi podstawy, na których opiera się praca frontendowa: algorytmy, struktury danych, bazy danych i pracę z danymi.",
        stack: "C#, Python, SQL",
      },
    ],
  },
  tools: {
    title: "Z czym pracuję",
    kit: [
      {
        label: "Interfejs",
        value: "JavaScript, TypeScript, React, Next.js, TanStack Query, React Hook Form, Zod",
      },
      { label: "Animacja i 3D", value: "GSAP, Three.js, Lenis" },
      { label: "Style", value: "Tailwind CSS, SCSS, responsywne układy, dostępność" },
      { label: "Serwer", value: "NestJS, Prisma, PostgreSQL, Better Auth, WordPress, PHP" },
      { label: "Jakość", value: "Vitest, Playwright, GitHub Actions, Git, Figma" },
    ],
  },
  reviews: {
    title: "Opinie klientów",
    previous: "Poprzednia opinia",
    next: "Następna opinia",
    stars: "5 na 5 gwiazdek",
  },
  closing: {
    label: "Kontakt",
    title: ["Otwarty na pracę ", "na etat", ""],
    touch: "Napisz do mnie",
    up: "Do góry",
  },
  projects: {
    title: "Wszystkie projekty",
    filters: "Filtry",
    remove: "Usuń filtr",
    stack: "Stack",
    type: "Rodzaj",
    all: "Wszystkie",
    reset: "Pokaż wszystkie",
    stacks: {
      react: "React / Next.js",
      motion: "3D i animacja",
      wordpress: "WordPress",
      html: "HTML / CSS / JS",
    },
    groups: { product: "Produkty", client: "Strony dla klientów", concept: "Koncepty" },
    whole: {
      one: "{n} projekt",
      few: "{n} projekty",
      many: "{n} projektów",
      other: "{n} projektu",
    },
    part: "{shown} z {total} projektów",
  },
  contact: {
    invite: "Szukasz frontend developera do zespołu? Napisz do mnie, chętnie porozmawiam.",
    copyLabel: "Skopiuj adres e-mail",
    copyHint: "Kliknij adres, aby go skopiować",
    copied: "Skopiowano",
    selected: "Zaznaczono, naciśnij Ctrl+C lub Cmd+C",
    close: "Zamknij",
    mailApp: "Otwórz w programie pocztowym",
  },
  og: { open: "Otwarty na pracę na etat jako frontend developer" },
  lost: {
    title: "Tej strony tu nie ma",
    text: "W adresie może być literówka albo strona została przeniesiona.",
    home: "Wróć na stronę główną",
    projects: "Wszystkie projekty",
  },
};
