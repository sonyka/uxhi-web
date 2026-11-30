"use client";

import { cn } from "@/lib/utils";
import { SectionEyebrow } from "./SectionEyebrow";
import { SectionHeading } from "./SectionHeading";
import { SectionIcon } from "./SectionIcon";
import { SectionLead } from "./SectionLead";
import { PrimaryCTA } from "./PrimaryCTA";
import { QuickLinkPill } from "./QuickLinkPill";

/* Pill icons are drawn inline, as they are on Resources and About — the site
   has no icon library, and three glyphs used once do not warrant one. */

function UsersIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function CalendarIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function BookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

interface ErrorScreenProps {
  /**
   * `error` — a page that threw. Reload and Back to home.
   * `notFound` — an address with nothing at it. Reloading cannot help there,
   * so it offers Back to home and the three places most people were after.
   */
  kind: "error" | "notFound";
  /** Next's digest for a thrown error: the handle that ties the screen to its Slack alert. */
  digest?: string;
  className?: string;
}

/**
 * ErrorScreen - The one screen for every way a page can fail
 *
 * Used by the 404, the site's error boundary, the conference's, and
 * global-error. Until Nov 2026 those were four screens with four wordings, a
 * bare system-font fallback among them, and a 404 illustration on pages that
 * were not 404s. A visitor needs to know only that the page didn't come and
 * what to do next, so they now say it once, the same way.
 *
 * The wording stays true for every cause. The faults a reload fixes — a
 * script that failed to download — reload on their own before this screen
 * appears (lib/reloadOnChunkError), so what remains may well need more than a
 * reload, and the copy offers home rather than promising.
 *
 * Reload is a full `location.reload()`, not Next's `reset()`: reset re-renders
 * against the same loaded scripts, which is the thing that may be broken.
 *
 * Sets font-body itself, because the conference wraps its pages in its own
 * typeface and this screen is the community design wherever it appears.
 *
 * Carries no header: the 404 and the site error boundary sit inside one
 * already, and global-error cannot — it appears when the layout that holds the
 * header is what failed.
 *
 * @see /design-system for usage examples
 */
export function ErrorScreen({ kind, digest, className }: ErrorScreenProps) {
  const notFound = kind === "notFound";

  return (
    <section className={cn("bg-beige-30 font-body px-6 pt-32 pb-20 md:pt-40 md:pb-28", className)}>
      <div className="mx-auto max-w-[720px] text-center">
        <SectionIcon src="/images/icons/icon-error.svg" alt="" />

        <SectionEyebrow className="mb-3 block">
          {notFound ? "Error 404" : "Something went wrong"}
        </SectionEyebrow>

        <SectionHeading as="h1" size="lg" className="mb-6">
          {notFound ? "We can’t find that page" : "This page didn’t load"}
        </SectionHeading>

        <SectionLead size="lg" className="mx-auto max-w-[46ch]">
          {notFound
            ? "The link may be out of date, or the page may have moved. Nothing is lost — here is where most people are heading."
            : "It’s on our end, and we’ve been told. Try reloading; if it still won’t load, head back home."}
        </SectionLead>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {notFound ? (
            <PrimaryCTA href="/">Back to home</PrimaryCTA>
          ) : (
            <>
              <button type="button" onClick={() => window.location.reload()} className="btn-primary">
                Reload the page
              </button>
              <PrimaryCTA href="/" variant="subdued">
                Back to home
              </PrimaryCTA>
            </>
          )}
        </div>

        {notFound && (
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <QuickLinkPill
              href="/directory"
              icon={<UsersIcon className="w-7 h-7" />}
              label="Members"
              subtitle="Member directory"
            />
            <QuickLinkPill
              href="/events"
              icon={<CalendarIcon className="w-7 h-7" />}
              label="Events"
              subtitle="What&rsquo;s coming up"
            />
            <QuickLinkPill
              href="/resources"
              icon={<BookIcon className="w-7 h-7" />}
              label="Resources"
              subtitle="Guides and reports"
            />
          </div>
        )}

        {digest && (
          <p className="mt-8 text-sm text-gray-100">
            Reference <code className="font-mono">{digest}</code>
          </p>
        )}
      </div>
    </section>
  );
}
