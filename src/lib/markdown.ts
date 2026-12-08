const OPEN = /^(!!!|\?\?\?\+?)\s+([\w-]+)(?:\s+"([^"]*)")?\s*$/;
const FENCE = /^\s{0,3}(`{3,}|~{3,})/;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(kind: string, type: string, title: string | undefined, inner: string) {
  const t = esc(title ?? type[0].toUpperCase() + type.slice(1));
  const body = `\n\n${admonitions(inner)}\n\n`;
  if (kind === '!!!') return `<aside class="admonition ${type}">\n<p class="admonition-title">${t}</p>${body}</aside>`;
  return `<details class="admonition ${type}"${kind === '???+' ? ' open' : ''}>\n<summary>${t}</summary>${body}</details>`;
}

// Converts Python-Markdown admonitions (`!!! type "Title"` + indented body,
// also the `> !!! ...` blockquote form) into HTML so posts keep their syntax.
export function admonitions(src: string): string {
  const lines = src.split('\n');
  const out: string[] = [];
  let fence: string | null = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const f = line.match(FENCE);
    if (fence) { if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; out.push(line); continue; }
    if (f) { fence = f[1]; out.push(line); continue; }
    const quoted = line.match(/^>\s?(.*)$/);
    const m = (quoted ? quoted[1] : line).match(OPEN);
    if (!m) { out.push(line); continue; }
    const body: string[] = [];
    if (quoted) {
      while (i + 1 < lines.length && /^>/.test(lines[i + 1])) body.push(lines[++i].replace(/^>\s?/, '').replace(/^ {4}/, ''));
    } else {
      while (i + 1 < lines.length && (/^\s*$/.test(lines[i + 1]) || /^ {4}|^\t/.test(lines[i + 1]))) body.push(lines[++i].replace(/^ {4}|^\t/, ''));
      while (body.length && !body[body.length - 1].trim()) { body.pop(); i--; }
    }
    out.push(wrap(m[1], m[2], m[3], body.join('\n')));
  }
  return out.join('\n');
}

export function splitTitle(src: string): { title?: string; body: string } {
  const lines = src.split('\n');
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (FENCE.test(lines[i])) fence = !fence;
    const m = !fence && lines[i].match(/^#\s+(.+?)\s*#*\s*$/);
    if (m) { lines.splice(i, 1); return { title: m[1], body: lines.join('\n') }; }
  }
  return { body: src };
}
