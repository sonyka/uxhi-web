"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ui/ErrorScreen";
import { reportBrowserError } from "@/lib/reportBrowserError";
import { reloadOnChunkError } from "@/lib/reloadOnChunkError";

/**
 * What a visitor sees when the 2026 conference page throws.
 *
 * ⚠️ A deliberate exception to the per-year design rule. Every other visual on
 *    this site belongs to its conference year, but since Nov 2026 the error
 *    screen does not: it is the community's ErrorScreen, the same one the 404
 *    and the community site show, chosen so that every failure looks like one
 *    site and says one thing. A visitor who hit an error was not judging the
 *    conference's typography. 2027 should keep using ErrorScreen rather than
 *    restyle this; see CLAUDE.md.
 *
 * Still at the year level rather than `(conference)/`, because an error
 * boundary only catches faults below it, and the year's page is what throws.
 * The 2024 and 2025 archives need none: they are frozen static files under
 * `public/`, not routes, so nothing here can throw for them.
 *
 * "Back to home" is `/`, which on uxhiconference.com is the conference home,
 * so a visitor stays on the conference site.
 */
export default function Conference2026Error({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (reloadOnChunkError(error)) return;
    reportBrowserError(error);
  }, [error]);

  return <ErrorScreen kind="error" digest={error.digest} className="min-h-screen" />;
}
