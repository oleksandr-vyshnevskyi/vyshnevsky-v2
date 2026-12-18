import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Action.module.css";

type ActionProps = ComponentProps<"a"> & {
  href: string;
  look?: "button" | "link";
};

export function Action({ href, look = "link", className, ...rest }: ActionProps) {
  const hover = look === "button" ? { "data-fill": "" } : { "data-string": "link" };
  const classes = [styles[look], className].filter(Boolean).join(" ");
  const props = { className: classes, ...hover, ...rest };

  if (href.endsWith(".pdf")) return <a href={href} target="_blank" {...props} />;
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener" {...props} />;
  }
  return <a href={href} {...props} />;
}
