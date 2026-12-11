const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";

/**
 * Prefixes public asset paths with the deployment base path.
 * Next.js applies basePath to next/link and next/image internals, but not
 * to plain public files such as /images and metadata icons.
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
