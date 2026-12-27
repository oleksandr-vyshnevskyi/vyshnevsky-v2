import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    home: {
      title: "Oleksandr Vyshnevskyi, Frontend Developer (React, Next.js)",
      description:
        "Frontend Developer working with React, Next.js and TypeScript. Projects, experience and contact. Open to full-time roles.",
    },
    projects: {
      title: "All projects | Oleksandr Vyshnevskyi, Frontend Developer",
      description:
        "Websites and web apps by Oleksandr Vyshnevskyi: React and Next.js apps, a 3D product landing, corporate websites and agency work since 2022.",
    },
    contact: {
      title: "Contact | Oleksandr Vyshnevskyi, Frontend Developer",
      description:
        "Write to Oleksandr Vyshnevskyi, Frontend Developer. Email, LinkedIn, GitHub, Upwork and Fiverr.",
    },
    project: "Oleksandr Vyshnevskyi, Frontend Developer",
    lost: "Page not found | Oleksandr Vyshnevskyi",
  },
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    skip: "Skip to content",
    label: "Main",
  },
  language: "Przełącz na polski",
  hero: {
    role: "Frontend Developer.",
    lead: "React, Next.js and TypeScript, with a soft spot for motion and 3D.",
    cv: "Open CV",
  },
  about: {
    statement: "I build React interfaces that load fast, read clearly and work for everyone.",
    bio: "I have been building for the web commercially since 2022, with the Dreamer Studio agency and for my own clients worldwide, from corporate sites to web apps. Now I am looking for a full-time frontend role in a product team.",
  },
  work: {
    title: "Projects",
    all: "All projects",
    open: "Open project",
    list: "View as list",
    ribbon: "View as ribbon",
  },
  project: {
    role: "Role",
    stack: "Stack",
    year: "Year",
    site: "Open website",
    code: "View code",
    inside: "What is inside",
    next: "Next project",
    screen: "screen",
    zoom: "Enlarge",
    screens: "Choose a screen",
    imageMissing: "The picture did not load",
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        company: "Freelance",
        role: "Frontend Developer, Fiverr and Upwork",
        years: "2022 to now",
        text: "Websites and web apps for clients around the world, from the first sketch to launch. One of them is the full redesign of AD Aerospace: a custom WordPress theme in four languages, including right-to-left Arabic.",
        stack: "React, TypeScript, WordPress, PHP, GSAP, Three.js, Figma",
      },
      {
        company: "Dreamer Studio",
        role: "Frontend Developer, agency",
        years: "2022 to 2023",
        text: "Multi-page corporate websites built from the studio’s designs. I built the whole front end of QBL Systems, plus sites for Nations On Fire, SkiCarv and Dream Apart.",
        stack: "HTML, SCSS, JavaScript, GSAP, Figma, Adobe XD",
      },
      {
        company: "IT Spark",
        role: "Frontend intern",
        years: "2025",
        text: "Front-end tasks from the team backlog: new page sections, layout fixes and interactive elements. I worked in an existing codebase and kept changes consistent with its design and conventions.",
        stack: "SCSS, Bootstrap, jQuery, Git",
      },
      {
        company: "CETUSPRO",
        role: "Frontend intern",
        years: "2024",
        text: "Responsive pages and UI components built from design mockups. I fixed interface bugs and kept layouts consistent across screen sizes within the team’s workflow.",
        stack: "HTML, CSS, JavaScript, Git",
      },
      {
        company: "WSIiZ (UITM) Rzeszów",
        role: "Computer Science, Data Engineering",
        years: "2023 to now",
        text: "Full-time engineering degree. It gives me the fundamentals behind front-end work: algorithms, data structures, databases and working with data.",
        stack: "C#, Python, SQL",
      },
    ],
  },
  tools: {
    title: "What I work with",
    kit: [
      {
        label: "Interface",
        value: "JavaScript, TypeScript, React, Next.js, TanStack Query, React Hook Form, Zod",
      },
      { label: "Motion and 3D", value: "GSAP, Three.js, Lenis" },
      { label: "Styling", value: "Tailwind CSS, SCSS, responsive layouts, accessibility" },
      { label: "Server", value: "NestJS, Prisma, PostgreSQL, Better Auth, WordPress, PHP" },
      { label: "Quality", value: "Vitest, Playwright, GitHub Actions, Git, Figma" },
    ],
  },
  reviews: {
    title: "Client reviews",
    previous: "Previous review",
    next: "Next review",
    stars: "5 out of 5 stars",
  },
  closing: {
    label: "Get in touch",
    title: ["Open to ", "full-time", " roles"],
    touch: "Get in touch",
    up: "Back to top",
  },
  projects: {
    title: "All projects",
    filters: "Filters",
    remove: "Remove filter",
    stack: "Stack",
    type: "Type",
    all: "All",
    reset: "Show all",
    stacks: {
      react: "React / Next.js",
      motion: "3D and motion",
      wordpress: "WordPress",
      html: "HTML / CSS / JS",
    },
    groups: { product: "Products", client: "Client sites", concept: "Concepts" },
    whole: { one: "{n} project", other: "{n} projects" },
    part: "{shown} of {total} projects",
  },
  contact: {
    invite: "Looking for a frontend developer for your team? Write to me, I will be glad to talk.",
    copyLabel: "Copy email address",
    copyHint: "Click the address to copy it",
    copied: "Copied",
    selected: "Selected, press Ctrl+C or Cmd+C",
    close: "Close",
    mailApp: "Open in mail app",
  },
  og: { open: "Open to full-time frontend roles" },
  lost: {
    title: "This page is not here",
    text: "The address may have a typo, or the page has moved.",
    home: "Back to the home page",
    projects: "All projects",
  },
};
