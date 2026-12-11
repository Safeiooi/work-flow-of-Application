// Page language for the React home page. index.html's boot script sets <html lang="en">
// when the visitor picked English; switching language reloads the page.
export const isEn = document.documentElement.lang === 'en'

/** Returns the English value on English pages and the Thai value otherwise. */
export function L<T>(th: T, en: T): T {
  return isEn ? en : th
}
