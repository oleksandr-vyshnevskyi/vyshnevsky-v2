"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Lip } from "@/components/Lip";
import { companyLogos } from "@/content/logos";
import type { Dictionary } from "@/content/types";
import styles from "./Experience.module.css";

type ExperienceProps = { text: Dictionary["experience"]; tools: Dictionary["tools"] };

export function Experience({ text, tools }: ExperienceProps) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className={styles.path}>
      <Lip colour="var(--light)" />
      <h2>{text.title}</h2>
      <ul className={styles.jobs}>
        {text.jobs.map((job, index) => {
          const expanded = open === index;
          return (
            <li key={job.company} data-string="row" data-open={expanded || undefined}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <b>
                    {companyLogos[job.company] && (
                      <span className={styles.logos} aria-hidden="true">
                        {companyLogos[job.company].map((logo) => (
                          <Image
                            key={logo.file}
                            src={`/media/logos/${logo.file}`}
                            alt=""
                            width={192}
                            height={192}
                            sizes="48px"
                            unoptimized={logo.file.endsWith(".svg")}
                          />
                        ))}
                      </span>
                    )}
                    {job.company}
                  </b>
                  <span>{job.role}</span>
                  <span>{job.years}</span>
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className={styles.more} id={`${id}-${index}`}>
                <div>
                  <p>{job.text}</p>
                  <p>{job.stack}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className={styles.tools}>
        <h2>{tools.title}</h2>
        <dl>
          {tools.kit.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
