/**
 * Simple function to get all country names in a given language using Intl.DisplayNames API.
 * @param lang The language code for which to get the country names. Defaults to 'en' (English).
 * @returns An array of country names in the specified language.
 * @copyright https://stackoverflow.com/a/70517921
 */
export function getCountries(lang = 'en'): string[] {
  const A = 65;
  const Z = 90;
  const intlCountryName = new Intl.DisplayNames([lang], { type: 'region' });
  const countryNames = new Set<string>();
  for (let i = A; i <= Z; ++i) {
    for (let j = A; j <= Z; ++j) {
      const code = String.fromCharCode(i) + String.fromCharCode(j);
      const name = intlCountryName.of(code);
      if (name && name !== code) {
        countryNames.add(name);
      }
    }
  }
  return Array.from(countryNames);
}
