import githubPages from "./github-pages.json";

export function getSiteUrl() {
  return new URL("/", githubPages.origin);
}
