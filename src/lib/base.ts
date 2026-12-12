/** Where the site is served from: "/engram" on the project site, "" behind our own domain.
 *  Next adds this to <Link> hrefs itself; use `asset()` for anything it does not touch
 *  (files in public/, the service worker, the manifest). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${BASE}${path}`;
