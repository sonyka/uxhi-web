"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ui/ErrorScreen";
import { reportBrowserError } from "@/lib/reportBrowserError";
import { reloadOnChunkError } from "@/lib/reloadOnChunkError";
import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * The last resort: an error in the root layout itself.
 *
 * This replaces the whole document, so it supplies its own html and body, and
 * imports the stylesheet and fonts itself — the root layout that normally
 * provides them is the thing that just failed. With them it shows the same
 * ErrorScreen as every other error page. It has no header or footer and should
 * not try to: those live in the layouts this screen exists to stand in for.
 *
 * Until Nov 2026 this was inline-styled system text, on the theory that the
 * stylesheet might be unavailable too. In practice the faults that land here
 * are scripts — the status-bar code in the root layout was one — and the
 * stylesheet is already loaded, so the plain page only ever looked like a
 * different website. Should the CSS genuinely fail, the markup still reads
 * top to bottom as heading, sentence and two working buttons.
 */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (reloadOnChunkError(error)) return;
    reportBrowserError(error);
  }, [error]);

  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased bg-beige-30">
        <main className="min-h-screen flex items-center justify-center">
          <ErrorScreen kind="error" digest={error.digest} className="pt-20 pb-20 md:pt-20 md:pb-20" />
        </main>
      </body>
    </html>
  );
}
