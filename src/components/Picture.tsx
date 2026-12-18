"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import styles from "./Picture.module.css";

type PictureProps = ImageProps & { missing: string };

export function Picture({ missing, alt, className, onError, ...rest }: PictureProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={[styles.missing, className].filter(Boolean).join(" ")}
        role="img"
        aria-label={alt || undefined}
      >
        {missing}
      </span>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      {...rest}
    />
  );
}
