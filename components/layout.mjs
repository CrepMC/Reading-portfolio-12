import fs from "node:fs";
import { footer, footerStyles } from "./footer.mjs";
import { header } from "./header.mjs";
import { esc } from "./markup.mjs";
import { disclosureStyles, enhanceDisclosures } from "./disclosure.mjs";
import { visibleReadings } from "../tools/readings.mjs";

const theme = fs.readFileSync(new URL("./theme.css", import.meta.url), "utf8");
const runtime = fs.readFileSync(
  new URL("./runtime.js", import.meta.url),
  "utf8",
);

export function renderPage(page, embed) {
  const root = `rp-${page.id.toLowerCase().replaceAll(" ", "-")}`;
  const ctx = { ...page, root, embed };
  const style = `${theme}\n${footerStyles}\n${disclosureStyles}`.replaceAll("__ROOT__", `#${root}`);
  const script = `${runtime.replaceAll("__ROOT_ID__", root)}\n(${enhanceDisclosures.toString()})(document.getElementById("${root}"));\n`;
  const accent = page.reading ? ` style="--accent:${page.reading.color}"` : "";
  const content = `<div id="${root}" data-page="${esc(page.id)}"${accent}>
  <div class="shell">
    ${header(ctx)}
    ${page.render(ctx)}
    ${footer(ctx)}
  </div>
</div>`;

  if (embed)
    return `<style>\n${style}\n</style>\n${content}\n<script>\n${script}</script>\n`;

  const description =
    page.hidden ? "This part of the reading portfolio is currently hidden." :
    page.reading?.question ||
    `An interactive Grade 12 reading portfolio with ${visibleReadings.length} readings and written reflections.`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(description)}">
${page.hidden ? '<meta name="robots" content="noindex">\n' : ""}<title>${esc(page.title)}</title>
<style>
html, body { margin: 0; padding: 0; }
html { background: #f7f4ed; }
${style}
</style>
</head>
<body>
${content}
<script>
${script}</script>
</body>
</html>
`;
}
