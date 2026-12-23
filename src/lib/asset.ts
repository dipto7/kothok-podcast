/** Prefix a public file path with the deploy base path (empty locally, "/kothok-podcast" on GitHub Pages). */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
