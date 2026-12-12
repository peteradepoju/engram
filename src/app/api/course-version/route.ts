import { CORS, VERSION } from "../course/route";

// Just the version, so a reader can check for changes without downloading the whole course.
// It sits beside /api/course rather than under it: a static host cannot serve the same name
// as both a file and a folder.

export const dynamic = "force-static";

export async function GET() {
  return Response.json({ version: VERSION }, { headers: CORS });
}
