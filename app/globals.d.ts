/** The year the site was built, set by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number;

/** Vite settings the site reads (docs/forms.md section 2). */
interface ImportMetaEnv {
  /** The mock submit adapter's answer while developing: ok, invalid, rate, error, or slow. */
  readonly VITE_FORMS_MOCK?: string;
}
