import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const pages = JSON.parse(await readFile(new URL("../data/github-pages.json", import.meta.url), "utf8"));

for (const [route, anchor] of Object.entries(pages.legacyAnchors)) {
  const folder = join("out", route);
  const target = `/#${anchor}`;
  const canonical = new URL(target, pages.origin);

  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, "index.html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="canonical" href="${canonical.href}">
  <title>Jason Lau Portfolio</title>
</head>
<body><a href="${target}">Continue to the portfolio</a></body>
</html>
`);
}
