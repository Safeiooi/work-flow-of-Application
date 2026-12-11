// Page language for scripts. The inline boot script in each page's <head> sets
// <html lang="en"> when the visitor picked English (stored as `wf-lang`, or `?lang=en`).
// Outside a browser (node tests) the language is Thai.
export const lang = globalThis.document?.documentElement?.lang === 'en' ? 'en' : 'th'
export const isEn = lang === 'en'

/** Returns the English text on English pages and the Thai text otherwise. */
export function L(th, en) {
  return isEn ? en : th
}
