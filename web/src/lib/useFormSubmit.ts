"use client";

import { useActionState, useState, useTransition, type FormEvent } from "react";
import { reportBrowserError } from "@/lib/reportBrowserError";

type FormState = { success: boolean; message: string } | null;

/**
 * Submits a form through a server action without losing the visitor's answers
 * or the page, whatever happens to the request.
 *
 * Replaces `<form action={formAction}>` with two paths:
 *
 * - With JavaScript, `onSubmit` sends the form itself. React resets every
 *   uncontrolled field after an action it ran, on success and on "please fix
 *   the errors below" alike, so the person who filled in twenty fields got an
 *   error and an empty form. Run from onSubmit, React leaves the form alone.
 *   And a request that never comes back — a dropped connection, a phone between
 *   towers — rejects here, where it becomes a message in the form. Left to
 *   React, it reached the error boundary, which swaps the whole form for the
 *   error page and takes the answers with it.
 *
 * - Without JavaScript, `action` submits the form natively through
 *   useActionState, exactly as before. The spam guard deliberately lets a
 *   person with scripting off through, so this path has to keep working.
 *
 * Only one path ever runs on a given page view — with scripts, onSubmit
 * prevents the native submission — so one of the two states is always unset.
 */
const CONNECTION_MESSAGE =
  "We couldn’t reach UXHI just now. Check your connection and try again — your answers are still here.";

export function useFormSubmit<S extends FormState>(
  serverAction: (previous: S, formData: FormData) => Promise<S>,
) {
  const [nativeState, formAction, nativePending] = useActionState<S, FormData>(serverAction, null as Awaited<S>);
  const [scriptState, setScriptState] = useState<S | undefined>(undefined);
  const [scriptPending, startTransition] = useTransition();
  const state = scriptState ?? nativeState;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const next = await serverAction(state, formData);
        setScriptState(next);
      } catch (error) {
        // A failed fetch is a TypeError and is the visitor's network, not a
        // fault of ours. Anything else is worth an alert — the server reports
        // its own errors, but not ones that happen on the way back.
        if (!(error instanceof TypeError) && error instanceof Error) reportBrowserError(error);
        setScriptState({ success: false, message: CONNECTION_MESSAGE } as S);
      }
    });
  }

  return { state, formAction, onSubmit, isPending: nativePending || scriptPending };
}
