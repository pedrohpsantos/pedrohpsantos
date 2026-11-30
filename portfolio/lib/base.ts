// Path prefix of the published site (empty on a local build). Next adds it to its own assets;
// everything written by hand (links, images, preloads, @font-face) goes through withBase.
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export function withBase(path: string): string {
  return path.startsWith("/") && !path.startsWith("//") ? basePath + path : path;
}
