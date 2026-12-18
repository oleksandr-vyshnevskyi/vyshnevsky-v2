import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Action.module.css";

type ActionProps = ComponentProps<"a"> & {
  href: string;
  look?: "button" | "link";
};

export function Action({ href, look = "link", ...rest }: ActionProps) {
  const hover = look === "button" ? { "data-fill": "" } : { "data-string": "link" };
  const props = { className: styles[look], ...hover, ...rest };

  if (href.startsWith("/")) return <Link href={href} {...props} />;
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener" {...props} />;
  }
  return <a href={href} {...props} />;
}
