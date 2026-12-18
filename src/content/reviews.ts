import type { Review } from "./types";

export const reviews = [
  {
    id: "mark",
    text: "Oleksandr delivered a great website refresh with speed and efficiency. His clear communication and proactive approach made collaborating with him very straightforward throughout. We would recommend his services to anyone looking for support with their website.",
    author: "Mark",
    role: {
      en: "Sales & Marketing Executive, AD Aerospace",
      pl: "Sales & Marketing Executive, AD Aerospace",
    },
    source: { en: "LinkedIn recommendation", pl: "Rekomendacja z LinkedIn" },
  },
  {
    id: "matsim",
    text: "Everything went very well and smoothly. There is nothing to improve. Well done! I would recommend this guy to anyone.",
    author: "MATSIM Sp. z o.o.",
    source: { en: "Upwork", pl: "Upwork" },
    stars: 5,
  },
  {
    id: "igor",
    text: "I had a great experience working with Oleksandr. He was professional, knowledgeable, and attentive to my needs throughout the process. I truly appreciate his hard work and would highly recommend Oleksandr to anyone looking for website design and development services!",
    author: "Igor K.",
    role: { en: "President, Brains Workgroup, Inc.", pl: "President, Brains Workgroup, Inc." },
    source: { en: "LinkedIn recommendation", pl: "Rekomendacja z LinkedIn" },
  },
  {
    id: "andrei",
    text: "Fantastic experience — the work was done with great attention to detail and exceeded my expectations. Highly recommend for anyone looking for top-quality results.",
    author: "Andrei R.",
    source: { en: "Fiverr", pl: "Fiverr" },
    stars: 5,
  },
  {
    id: "daria",
    text: "Excellent solution for the form validation task — clean, reusable code covering name, email, and international phone validation. Communication was professional, delivery on time, and the result exceeded expectations.",
    author: "Daria K.",
    source: { en: "Upwork", pl: "Upwork" },
    stars: 5,
  },
  {
    id: "ivan",
    text: "Oleksandr is very nice to work with. Everything was done very quickly and the quality was very good.",
    author: "Ivan D.",
    source: { en: "Fiverr", pl: "Fiverr" },
    stars: 5,
  },
  {
    id: "selw",
    text: "Excellent work and good communication, professional approach to project. Looking forward to working on future projects!",
    author: "Selw P.",
    source: { en: "Fiverr", pl: "Fiverr" },
    stars: 5,
  },
  {
    id: "skip",
    text: "Great work and very professional! Highly recommend!",
    author: "Skip P.",
    source: { en: "Fiverr", pl: "Fiverr" },
    stars: 5,
  },
] as const satisfies readonly Review[];

export type ReviewId = (typeof reviews)[number]["id"];

export const findReview = (id: ReviewId) => reviews.find((review) => review.id === id);
