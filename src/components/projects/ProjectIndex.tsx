"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Picture } from "@/components/Picture";
import type { Dictionary, ProjectGroup } from "@/content/types";
import {
  filterQuery,
  groupKeys,
  readFilter,
  stackKeys,
  type Filter,
  type StackKey,
} from "@/lib/filters";
import { prefersMotion } from "@/lib/motion";
import styles from "./ProjectIndex.module.css";

export type IndexRow = {
  slug: string;
  href: string;
  name: string;
  kind: string;
  stack: string;
  year: string;
  preview: string;
  cover: { src: string; width: number; height: number };
  tags: StackKey[];
  group: ProjectGroup;
};

type Props = {
  rows: IndexRow[];
  text: Dictionary["projects"];
  locale: string;
};

const matches = (row: IndexRow, { stack, group }: Filter) =>
  (!stack || row.tags.includes(stack)) && (!group || row.group === group);

const fill = (template: string, values: Record<string, number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

const EASE = "cubic-bezier(0.7, 0, 0.15, 1)";
const CHANGE = "projectfilter";

const subscribe = (notify: () => void) => {
  window.addEventListener(CHANGE, notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener(CHANGE, notify);
    window.removeEventListener("popstate", notify);
  };
};

const writeFilter = (next: Filter) => {
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${filterQuery(next)}`,
  );
  window.dispatchEvent(new Event(CHANGE));
};

export function ProjectIndex({ rows, text, locale }: Props) {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const filter = useMemo(() => {
    const read = readFilter(search);
    return rows.some((row) => matches(row, read)) ? read : { stack: null, group: null };
  }, [rows, search]);
  const listRef = useRef<HTMLUListElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const before = useRef<Map<string, number> | null>(null);
  const run = useRef(0);

  const years = useMemo(() => [...new Set(rows.map((row) => row.year))], [rows]);
  const shown = useMemo(
    () => new Set(rows.filter((row) => matches(row, filter)).map((row) => row.slug)),
    [rows, filter],
  );
  const count = (next: Filter) => rows.filter((row) => matches(row, next)).length;

  useLayoutEffect(() => {
    const list = listRef.current;
    const previous = before.current;
    before.current = null;
    if (!list || !previous) return;
    let entering = 0;
    for (const element of list.querySelectorAll<HTMLElement>("[data-flip]")) {
      element.getAnimations().forEach((animation) => animation.cancel());
      if (element.hidden) continue;
      const top = element.getBoundingClientRect().top;
      const old = previous.get(element.dataset.flip!);
      if (old === undefined) {
        element.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 520,
            delay: 140 + Math.min(entering++, 8) * 35,
            easing: EASE,
            fill: "backwards",
          },
        );
      } else if (Math.abs(old - top) > 0.5) {
        element.animate([{ transform: `translateY(${old - top}px)` }, { transform: "none" }], {
          duration: 620,
          easing: EASE,
        });
      }
    }
  }, [search]);

  const choose = (next: Filter) => {
    const id = ++run.current;
    const list = listRef.current;
    if (!list) {
      writeFilter(next);
      return;
    }
    if (!prefersMotion()) {
      list.getAnimations().forEach((animation) => animation.cancel());
      const out = list.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 160,
        easing: "ease-in",
        fill: "forwards",
      });
      out.finished
        .catch(() => undefined)
        .then(() => {
          if (id !== run.current) return;
          writeFilter(next);
          requestAnimationFrame(() => {
            list.animate([{ opacity: 0 }, { opacity: 1 }], {
              duration: 300,
              easing: "ease-out",
              fill: "backwards",
            });
            out.cancel();
          });
        });
      return;
    }
    const visible = new Set(
      rows.filter((row) => matches(row, next)).flatMap((row) => [row.slug, `year-${row.year}`]),
    );
    const elements = [...list.querySelectorAll<HTMLElement>("[data-flip]")].filter(
      (element) => !element.hidden,
    );
    const leaving = elements.filter((element) => !visible.has(element.dataset.flip!));
    const commit = () => {
      if (id !== run.current) return;
      const positions = new Map<string, number>();
      for (const element of elements) {
        if (visible.has(element.dataset.flip!))
          positions.set(element.dataset.flip!, element.getBoundingClientRect().top);
      }
      before.current = positions;
      writeFilter(next);
    };
    if (!leaving.length) return commit();
    Promise.all(
      leaving.map(
        (element) =>
          element.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 200,
            easing: "ease-in",
            fill: "forwards",
          }).finished,
      ),
    )
      .catch(() => undefined)
      .then(commit);
  };

  const plural = new Intl.PluralRules(locale).select(shown.size);
  const status =
    shown.size === rows.length
      ? fill(text.whole[plural] ?? text.whole.other, { n: rows.length })
      : fill(text.part, { shown: shown.size, total: rows.length });
  const active = Number(Boolean(filter.stack)) + Number(Boolean(filter.group));
  const filtered = active > 0;

  const option = (label: string, next: Filter, pressed: boolean, track: string) => {
    const total = count(next);
    return (
      <button
        key={track}
        type="button"
        className={styles.option}
        aria-pressed={pressed}
        disabled={!total && !pressed}
        onClick={() => !pressed && choose(next)}
        data-track="filter"
        data-track-to={track}
      >
        {label}
        <sup>{total}</sup>
      </button>
    );
  };

  return (
    <>
      <div className={styles.bar}>
        <p className={styles.status}>
          <span aria-live="polite">{status}</span>
          {filter.stack && (
            <button
              type="button"
              className={styles.chip}
              aria-label={`${text.remove}: ${text.stacks[filter.stack]}`}
              onClick={() => choose({ ...filter, stack: null })}
              data-track="filter"
              data-track-to="stack:all"
            >
              {text.stacks[filter.stack]}
              <i aria-hidden="true" />
            </button>
          )}
          {filter.group && (
            <button
              type="button"
              className={styles.chip}
              aria-label={`${text.remove}: ${text.groups[filter.group]}`}
              onClick={() => choose({ ...filter, group: null })}
              data-track="filter"
              data-track-to="type:all"
            >
              {text.groups[filter.group]}
              <i aria-hidden="true" />
            </button>
          )}
        </p>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          data-track="filter"
          data-track-to={open ? "close" : "open"}
        >
          {text.filters}
          {active > 0 && <sup>{active}</sup>}
          <i aria-hidden="true" />
        </button>
      </div>

      <div
        id={panelId}
        className={styles.panel}
        data-open={open || undefined}
        inert={!open}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          setOpen(false);
          toggle.current?.focus();
        }}
      >
        <div className={styles.groups}>
          <div role="group" aria-label={text.stack} className={styles.group}>
            <span aria-hidden="true">{text.stack}</span>
            <div>
              {option(text.all, { ...filter, stack: null }, !filter.stack, "stack:all")}
              {stackKeys.map((key) =>
                option(
                  text.stacks[key],
                  { ...filter, stack: key },
                  filter.stack === key,
                  `stack:${key}`,
                ),
              )}
            </div>
          </div>
          <div role="group" aria-label={text.type} className={styles.group}>
            <span aria-hidden="true">{text.type}</span>
            <div>
              {option(text.all, { ...filter, group: null }, !filter.group, "type:all")}
              {groupKeys.map((key) =>
                option(
                  text.groups[key],
                  { ...filter, group: key },
                  filter.group === key,
                  `type:${key}`,
                ),
              )}
            </div>
          </div>
          {filtered && (
            <button
              type="button"
              className={styles.reset}
              onClick={() => choose({ stack: null, group: null })}
              data-track="filter"
              data-track-to="reset"
            >
              {text.reset}
            </button>
          )}
        </div>
      </div>

      <ul className={styles.index} ref={listRef}>
        {years.map((year) => [
          <li
            key={`year-${year}`}
            className={styles.year}
            data-flip={`year-${year}`}
            hidden={!rows.some((row) => row.year === year && shown.has(row.slug))}
          >
            <h2>{year}</h2>
          </li>,
          ...rows
            .filter((row) => row.year === year)
            .map((row) => (
              <li
                key={row.slug}
                className={styles.row}
                data-flip={row.slug}
                data-string="row"
                data-preview={row.preview}
                hidden={!shown.has(row.slug)}
              >
                <Link href={row.href} data-transition="portal">
                  <b>{row.name}</b>
                  <span>{row.kind}</span>
                  <span>{row.stack}</span>
                  <span className={styles.thumb}>
                    <Picture
                      src={row.cover.src}
                      alt=""
                      width={row.cover.width}
                      height={row.cover.height}
                      sizes="112px"
                      missing=""
                    />
                  </span>
                </Link>
              </li>
            )),
        ])}
      </ul>
    </>
  );
}
