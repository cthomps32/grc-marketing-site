import type { RefObject } from "react";
import { useCallback, useEffect, useRef } from "react";

import { TURNSTILE_SCRIPT_URL } from "../config/site";

/** The parts of Cloudflare's widget API this site uses (Turnstile client-side rendering docs). */
interface TurnstileApi {
  render(container: HTMLElement, options: { sitekey: string }): string | undefined;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
}

const apiOf = (): TurnstileApi | undefined =>
  (window as Window & { turnstile?: TurnstileApi }).turnstile;

/** The one script load per page visit; cleared on a failure so a later form can try again. */
let loading: Promise<TurnstileApi> | undefined;

/** Adds Cloudflare's script to the page once, answering with its API when it has loaded. */
function loadTurnstile(): Promise<TurnstileApi> {
  const ready = apiOf();
  if (ready) return Promise.resolve(ready);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.addEventListener("load", () => {
      const api = apiOf();
      if (api) resolve(api);
      else reject(new Error("Turnstile loaded without its API"));
    });
    script.addEventListener("error", () => {
      reject(new Error("Turnstile didn't load"));
    });
    document.head.append(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

/**
 * Renders the Turnstile widget into a form's box (W-0266), loading Cloudflare's script with the
 * page, as strictly necessary for the form (Connor's call; flagged for counsel). The widget adds
 * the cf-turnstile-response field to the form itself. Explicit rendering, since a page reached by
 * client navigation would miss the script's one scan for widgets.
 * Precondition: ref is attached to an empty box inside the form.
 * Postconditions: with an empty site key, loads nothing. If the script can't load, stays quiet:
 * the post goes without a token and the server keeps it as a flagged lead. Answers a reset
 * function that asks the widget for a new token (a token is single use and lasts 5 minutes).
 */
export function useTurnstile(ref: RefObject<HTMLElement | null>, siteKey: string): () => void {
  const widget = useRef<{ api: TurnstileApi; id: string } | undefined>(undefined);

  useEffect(() => {
    const box = ref.current;
    if (!box || siteKey === "") return;
    let gone = false;
    loadTurnstile()
      .then((api) => {
        if (gone) return;
        const id = api.render(box, { sitekey: siteKey });
        if (id !== undefined) widget.current = { api, id };
      })
      .catch(() => {
        // No widget: the form still sends, and the server flags the lead unverified.
      });
    return () => {
      gone = true;
      widget.current?.api.remove(widget.current.id);
      widget.current = undefined;
    };
  }, [ref, siteKey]);

  return useCallback(() => {
    widget.current?.api.reset(widget.current.id);
  }, []);
}
