/**
 * Deployment base path. Keep in sync with `basePath` in next.config.ts.
 * `next/link` adds it automatically, but raw <img src>, <a href> and CSS url()
 * do not, so static asset paths go through `assetPath`.
 */
export const BASE_PATH = "/piram-portfolio";

/** Prefix a root-relative public asset path with the deployment base path. */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

/** Remove the base path (and a trailing slash) from a pathname for route checks. */
export function stripBasePath(pathname: string): string {
  let result = pathname;
  if (result === BASE_PATH) result = "/";
  else if (result.startsWith(`${BASE_PATH}/`)) result = result.slice(BASE_PATH.length);
  if (result.length > 1 && result.endsWith("/")) result = result.slice(0, -1);
  return result;
}
