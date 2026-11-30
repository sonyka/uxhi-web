"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/ui/ErrorScreen";
import { reportBrowserError } from "@/lib/reportBrowserError";
import { reloadOnChunkError } from "@/lib/reloadOnChunkError";

/**
 * What a visitor sees when a page throws, and how we find out it did.
 *
 * Inside the (site) segment, so the header and footer are still there and the
 * page is still navigable — unlike the 404, which sits at the root and has to
 * mount them itself. The screen is ErrorScreen, the same one every error page
 * on both domains uses.
 *
 * In production `error.message` is replaced by React with a generic string and
 * the real one is only findable by `digest`, which is why the digest is sent
 * and shown. It is the handle that ties this screen to the Slack alert.
 */
export default function SiteError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (reloadOnChunkError(error)) return;
    reportBrowserError(error);
  }, [error]);

  return <ErrorScreen kind="error" digest={error.digest} />;
}
