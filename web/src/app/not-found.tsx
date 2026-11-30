import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { Footer } from "@/components/layout/Footer";
import { siteSettings } from "@/components/layout/siteSettings";
import { ErrorScreen } from "@/components/ui/ErrorScreen";

export const metadata: Metadata = {
  title: "Page not found | UXHI",
  description:
    "That page isn't here. Find UX events, the member directory, resources and the UXHI Conference instead.",
};

/**
 * The 404.
 *
 * Next serves this for any URL that matches no route, and renders it inside
 * the ROOT layout — the (site) layout, and therefore the header and footer,
 * do not apply. Until this file existed a wrong address landed on the
 * framework's own bare default: black text on white, no navigation, and no
 * way back to the site other than the browser's back button. The header and
 * footer are mounted here by hand for exactly that reason; a dead end is the
 * one page that most needs the way out.
 *
 * The screen itself is ErrorScreen, shared with every error page on both
 * domains, so a missing page and a broken one look like the same site.
 */
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Header settings={siteSettings} />
      <main id="main" tabIndex={-1}>
        <ErrorScreen kind="notFound" />
      </main>
      <Footer />
    </>
  );
}
