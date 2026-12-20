// Setup problems: headless Chromium or a package is missing, or the design system isn't built.
// No change to a screen's code can fix one, so they never go back to the model as feedback:
// the pipeline checks for them before the first paid call, and the loop stops if one turns up.

/** Thrown before any model call when the machine or project isn't set up to check a screen. */
export class EnvironmentError extends Error {
  constructor(message) { super(message); this.name = 'EnvironmentError' }
}

/** A render result (the shape renderInBrowser returns) for a check that could not run. */
export const environmentFailure = (errors, ms = 0) => ({ ok: false, rendered: false, environment: true, errors, warnings: [], ms })
