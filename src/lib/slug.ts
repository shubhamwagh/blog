// Matches the MkDocs Material blog slugs already live and indexed:
// drop punctuation, then one hyphen per space ("Patched & safe" -> "patched--safe").
export const slugify = (s: string) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^\w\- ]/g, '').trim().replace(/ /g, '-');
