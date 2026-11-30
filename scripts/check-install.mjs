// The site's install commands must match the app README's, which are the ones
// each release is tested against. Compares the code blocks under the README's
// "Install with Docker" heading with the <pre><code> blocks in index.html's
// #install section, in order.
//
//   node scripts/check-install.mjs              compare with the README on main
//   node scripts/check-install.mjs README.md    compare with a local copy
import { readFileSync } from 'node:fs';

const README_URL = 'https://raw.githubusercontent.com/hedgerow-garden/hedgerow/main/README.md';

/** Code blocks in the README's "## Install with Docker" section, dedented. */
export function readmeBlocks(markdown) {
  const start = markdown.indexOf('\n## Install with Docker');
  if (start < 0) throw new Error('README has no "## Install with Docker" section');
  const rest = markdown.slice(start + 1);
  const end = rest.search(/\n##? |\n### /);
  const section = end < 0 ? rest : rest.slice(0, end);
  return [...section.matchAll(/^( *)```[a-z]*\n([\s\S]*?)^\1```/gm)].map(([, indent, body]) =>
    body
      .split('\n')
      .map((line) => (line.startsWith(indent) ? line.slice(indent.length) : line))
      .join('\n')
      .trimEnd(),
  );
}

/** <pre><code> blocks in index.html's #install section, entities decoded. */
export function pageBlocks(html) {
  const start = html.indexOf('id="install"');
  if (start < 0) throw new Error('index.html has no #install section');
  const section = html.slice(start, html.indexOf('</section>', start));
  return [...section.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)].map(([, body]) =>
    body
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&')
      .trimEnd(),
  );
}

async function main() {
  const local = process.argv[2];
  const markdown = local
    ? readFileSync(local, 'utf8')
    : await fetch(README_URL).then((res) => {
        if (!res.ok) throw new Error(`Fetching ${README_URL}: HTTP ${res.status}`);
        return res.text();
      });
  const want = readmeBlocks(markdown);
  const have = pageBlocks(readFileSync(new URL('../index.html', import.meta.url), 'utf8'));
  if (want.length === 0) throw new Error('Found no code blocks in the README install section');
  const differ = want.length !== have.length || want.some((block, i) => block !== have[i]);
  if (differ) {
    console.error('The install commands in index.html differ from the app README.\n');
    console.error(`README (${want.length} blocks):\n\n${want.join('\n---\n')}\n`);
    console.error(`index.html (${have.length} blocks):\n\n${have.join('\n---\n')}\n`);
    console.error('Copy the README blocks into the #install section of index.html.');
    process.exit(1);
  }
  console.log(`Install commands match the app README (${want.length} blocks).`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
