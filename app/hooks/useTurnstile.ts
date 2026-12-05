import type { RefObject } from "react";
import { useCallback, useEffect, useMemo, useRef } from "react";

import { TURNSTILE_SCRIPT_URL } from "../config/site";

/** The parts of Cloudflare's widget API this site uses (Turnstile client-side rendering docs). */
interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileOptions): string | undefined;
  getResponse(widgetId: string): string | null | undefined;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
}

/** The render options this site sets. */
interface TurnstileOptions {
  sitekey: string;
  /** Always light: the form card is white, whatever the visitor's system theme. */
  theme: "light";
  /** Flexible fills the box (300px or wider); compact (150 by 140) fits a narrow phone. */
  size: "flexible" | "compact";
  /** Called when the widget can't run or its challenge fails; answering true marks it handled. */
  "error-callback": () => boolean;
  /** Called when an interactive challenge times out unsolved. */
  "timeout-callback": () => void;
}

/** The narrowest box the flexible widget fits; CopyForm.css reserves height on the same line. */
const FLEXIBLE_MIN_WIDTH = 300;

/** What the hook gives the form. */
export interface BotCheckWidget {
  /**
   * True while a widget is shown, hasn't failed, and has no token yet, so a send now would be
   * unverified. False once the widget errors or times out: a blocked or broken widget must never
   * stop a send (the server keeps the lead, flagged).
   */
  pending: () => boolean;
  /** Asks the widget for a fresh token, after a send that may have spent the last one. */
  reset: () => void;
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
 * the post goes without a token and the server keeps it as a flagged lead, and pending stays
 * false. A token is single use and lasts 5 minutes, hence reset.
 */
export function useTurnstile(ref: RefObject<HTMLElement | null>, siteKey: string): BotCheckWidget {
  const widget = useRef<{ api: TurnstileApi; id: string; failed: boolean } | undefined>(undefined);

  useEffect(() => {
    const box = ref.current;
    if (!box || siteKey === "") return;
    let gone = false;
    loadTurnstile()
      .then((api) => {
        if (gone) return;
        // Picked once: a box that later narrows (a phone turned) keeps this size until the next
        // render, so CopyForm.css may reserve more height than the widget uses until then.
        const size = box.clientWidth >= FLEXIBLE_MIN_WIDTH ? "flexible" : "compact";
        // The record exists before render, since Cloudflare may call error-callback from inside
        // render (a bad site key), and that failure must not be lost.
        const shown = { api, id: "", failed: false };
        const fail = () => {
          shown.failed = true;
        };
        const id = api.render(box, {
          sitekey: siteKey,
          theme: "light",
          size,
          "error-callback": () => {
            fail();
            return true;
          },
          "timeout-callback": fail,
        });
        if (id === undefined) return;
        shown.id = id;
        widget.current = shown;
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

  const pending = useCallback(() => {
    const shown = widget.current;
    return shown !== undefined && !shown.failed && !shown.api.getResponse(shown.id);
  }, []);
  const reset = useCallback(() => {
    const shown = widget.current;
    if (!shown) return;
    shown.failed = false;
    shown.api.reset(shown.id);
  }, []);
  return useMemo(() => ({ pending, reset }), [pending, reset]);
}
