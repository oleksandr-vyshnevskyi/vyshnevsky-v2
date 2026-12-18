"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { SceneText } from "@/content/types";
import { smooth } from "@/lib/ease";
import { clamp } from "@/lib/math";
import { prefersMotion } from "@/lib/motion";
import styles from "./BookingClash.module.css";

const NIGHTS = 12;
const FIRST_DAY = 12;

type Guest = { name: string; start: number; length: number };
type Phase = "idle" | "busy" | "done";

const tween = (ms: number, update: (k: number) => void, ease: (t: number) => number = (t) => t) =>
  new Promise<void>((resolve) => {
    if (!prefersMotion()) {
      update(1);
      resolve();
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = clamp((now - start) / ms, 0, 1);
      update(ease(t));
      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });

const overlaps = (guests: Guest[], day: number) =>
  guests.every((guest) => day >= guest.start && day < guest.start + guest.length);

export function BookingClash({ text }: { text: SceneText }) {
  const board = useRef<HTMLDivElement>(null);
  const calendar = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLButtonElement | null)[]>([]);
  const run = useRef(0);
  const luck = useRef<number | null>(null);
  const grab = useRef<{ x: number; start: number } | null>(null);
  const [guests, setGuests] = useState<Guest[]>([
    { name: "Anna", start: 2, length: 4 },
    { name: "Piotr", start: 5, length: 5 },
  ]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [lost, setLost] = useState(-1);
  const [message, setMessage] = useState<string | null>(null);
  const offsets = useRef([0, 0]);

  useEffect(() => () => void run.current++, []);

  const shared = Array.from({ length: NIGHTS }, (_, day) => overlaps(guests, day));
  const clash = shared.some(Boolean);
  const status = message ?? (clash ? text.overlap : text.apart);

  const place = (index: number, y: number) => {
    offsets.current[index] = y;
    bars.current[index]?.style.setProperty("--y", `${y}px`);
  };

  const reset = async () => {
    if (phase !== "done") return;
    const id = ++run.current;
    const from = [...offsets.current];
    setPhase("idle");
    setLost(-1);
    setMessage(null);
    await tween(
      420,
      (k) => {
        if (id === run.current) from.forEach((y, i) => place(i, y * (1 - k)));
      },
      smooth,
    );
  };

  const move = (index: number, start: number) => {
    setGuests((list) =>
      list.map((guest, i) =>
        i === index
          ? { ...guest, start: clamp(Math.round(start), 0, NIGHTS - guest.length) }
          : guest,
      ),
    );
  };

  const book = async () => {
    const area = board.current?.getBoundingClientRect();
    const days = calendar.current?.getBoundingClientRect();
    const height = bars.current[0]?.offsetHeight ?? 0;
    if (!area || !days) return;
    luck.current ??= Math.random() < 0.5 ? 0 : 1;
    const winner = luck.current;
    luck.current = 1 - winner;
    const loser = 1 - winner;
    const both = clash;
    const drop = [
      days.top - area.top + days.height - height - 10,
      -(area.bottom - days.bottom + 10),
    ];
    const id = ++run.current;
    const alive = () => id === run.current;

    setPhase("busy");
    setMessage(text.wait);
    await tween(
      620,
      (k) => {
        place(0, drop[0] * k * (both ? 0.55 : 1));
        place(1, drop[1] * k * (both ? 0.55 : 1));
      },
      smooth,
    );
    if (!alive()) return;

    if (both) {
      await tween(
        520,
        (k) => {
          place(winner, drop[winner] * (0.55 + 0.45 * k));
          place(loser, drop[loser] * 0.55 * (1 - k));
        },
        (t) => 1 - (1 - t) ** 3,
      );
      if (!alive()) return;
      await tween(560, (k) => place(loser, drop[loser] * 0.42 * Math.sin(Math.PI * k)));
      if (!alive()) return;
      setLost(loser);
    }
    setMessage(both ? text.won[winner] : text.bothBooked);
    setPhase("done");
  };

  const onPointerDown = (index: number) => (event: PointerEvent<HTMLButtonElement>) => {
    if (phase === "busy" || event.button) return;
    void reset();
    grab.current = { x: event.clientX, start: guests[index].start };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (index: number) => (event: PointerEvent<HTMLButtonElement>) => {
    const width = board.current?.offsetWidth ?? 1;
    if (grab.current)
      move(index, grab.current.start + (event.clientX - grab.current.x) / (width / NIGHTS));
  };

  const onKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const start = guests[index].start;
    const next = {
      ArrowLeft: start - 1,
      ArrowDown: start - 1,
      ArrowRight: start + 1,
      ArrowUp: start + 1,
      Home: 0,
      End: NIGHTS,
    }[event.key];
    if (next === undefined || phase === "busy") return;
    event.preventDefault();
    void reset();
    move(index, next);
  };

  return (
    <section className={styles.scene}>
      <header>
        <h2>{text.title}</h2>
        <p>{text.text}</p>
      </header>
      <div ref={board} className={styles.board} style={{ "--n": NIGHTS } as CSSProperties}>
        <div ref={calendar} className={styles.calendar} aria-hidden="true">
          {shared.map((both, day) => (
            <span key={day} data-both={(phase === "idle" && both) || undefined}>
              {FIRST_DAY + day}
            </span>
          ))}
        </div>
        {guests.map((guest, index) => {
          const from = FIRST_DAY + guest.start;
          const to = from + guest.length;
          return (
            <button
              key={guest.name}
              ref={(element) => {
                bars.current[index] = element;
              }}
              type="button"
              role="slider"
              className={styles.bar}
              data-guest={index}
              data-lost={lost === index || undefined}
              aria-label={`${text.stay} ${guest.name}`}
              aria-valuemin={FIRST_DAY}
              aria-valuemax={FIRST_DAY + NIGHTS - guest.length}
              aria-valuenow={from}
              aria-valuetext={`${text.from} ${from} ${text.to} ${to} ${text.month}`}
              style={{ "--start": guest.start, "--length": guest.length } as CSSProperties}
              onPointerDown={onPointerDown(index)}
              onPointerMove={onPointerMove(index)}
              onPointerUp={() => (grab.current = null)}
              onPointerCancel={() => (grab.current = null)}
              onKeyDown={onKeyDown(index)}
            >
              <b>{guest.name}</b>
              <span>{lost === index ? text.taken : `${from}–${to}`}</span>
            </button>
          );
        })}
      </div>
      <div className={styles.verdict}>
        <button
          type="button"
          className={styles.book}
          data-fill=""
          disabled={phase === "busy"}
          onClick={() => (phase === "done" ? void reset() : phase === "idle" && void book())}
        >
          {phase === "done" ? text.again : text.book}
        </button>
        <p role="status">{status}</p>
      </div>
    </section>
  );
}
