// A day's textbook reading: which book, where in it, and why it is worth the half hour.
//
// The locator (`at`) is the anchor: chapter and section numbers are stable across
// printings and translations. Page ranges (`pp`) are given for the edition named in
// the shelf entry, and only where that edition has fixed pagination (the free PDFs
// and the online books). Page numbers shift between printings; the section number
// does not, so follow `at` first and treat `pp` as a shortcut.

export type Reading = {
  book: string; // key into SHELF
  at: string; // chapter and section locator, e.g. "Chapter 3, §3.1 to 3.3"
  why: string; // one line: what this reading gives you that the lesson does not
  pp?: string; // page range in the edition named in the shelf, where pagination is fixed
  skim?: boolean; // read for the shape of the argument, not line by line
};

/** A reading written tersely: book, locator, why, pages. */
export const r = (book: string, at: string, why: string, pp?: string): Reading => ({ book, at, why, pp });

/** The same, but to be skimmed rather than worked through. */
export const s = (book: string, at: string, why: string, pp?: string): Reading => ({ book, at, why, pp, skim: true });

export type ReadingMap = Record<string, Reading[]>;
