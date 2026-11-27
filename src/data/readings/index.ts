// The daily book readings: one or two textbook sections a day, alongside the day's paper.
//
// Keys are lesson ids ("w004d2"). Readings are stored here rather than in the MDX so that
// the shelf stays consistent across 200 weeks and a book's entry can be fixed in one place.

import { SHELF, shelfBook, type ShelfBook } from "./shelf";
import type { Reading, ReadingMap } from "./types";
import { PART1 } from "./part1";
import { PART2 } from "./part2";
import { PART3 } from "./part3";

export type { Reading, ShelfBook };
export { SHELF, shelfBook };

export const READINGS: ReadingMap = { ...PART1, ...PART2, ...PART3 };

/** The readings for one lesson, e.g. readingsFor("w004d2"). */
export const readingsFor = (lessonId: string): Reading[] => READINGS[lessonId] ?? [];

/** Every reading in a week, in day order, with the day attached. */
export function readingsForWeek(week: number): { day: number; reading: Reading }[] {
  const w = `w${String(week).padStart(3, "0")}`;
  return [1, 2, 3, 4, 5, 6].flatMap((day) => readingsFor(`${w}d${day}`).map((reading) => ({ day, reading })));
}

/** The books a week draws on, each once, in the order they first appear. */
export function booksForWeek(week: number): string[] {
  const out: string[] = [];
  for (const { reading } of readingsForWeek(week)) if (!out.includes(reading.book)) out.push(reading.book);
  return out;
}

/** Where a book is used across the course, for the Hub. */
export function weeksUsingBook(book: string): number[] {
  const weeks = new Set<number>();
  for (const [id, list] of Object.entries(READINGS)) {
    if (list.some((x) => x.book === book)) weeks.add(Number(id.slice(1, 4)));
  }
  return [...weeks].sort((a, b) => a - b);
}

/** A link for a book: the free copy if there is one, else the publisher's page. */
export const bookLink = (b: ShelfBook) => b.free ?? b.publisher;
