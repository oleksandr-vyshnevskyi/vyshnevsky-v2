"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import styles from "./CopyEmail.module.css";

const MESSAGE_TIME = 2600;

type CopyEmailProps = { email: string; text: Dictionary["contact"] };

export function CopyEmail({ email, text }: CopyEmailProps) {
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const [status, setStatus] = useState<"copyHint" | "copied" | "selected">("copyHint");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timer.current = window.setTimeout(() => setStatus("copyHint"), MESSAGE_TIME);
    } catch {
      if (button.current) window.getSelection()?.selectAllChildren(button.current);
      setStatus("selected");
    }
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.mail}
        data-track="email-copy"
        aria-label={`${text.copyLabel}: ${email}`}
        onClick={copy}
      >
        {email.split(/(?=[.@])/).map((part) => (
          <Fragment key={part}>
            <wbr />
            {part}
          </Fragment>
        ))}
      </button>
      <p className={styles.note} role="status">
        {text[status]}
      </p>
    </>
  );
}
