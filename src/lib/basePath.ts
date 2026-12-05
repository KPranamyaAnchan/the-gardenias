/** Prefix a /public path with the deployment base path (e.g. /the-gardenias). */
export function withBasePath(src: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
