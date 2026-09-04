import { getCloudflareContext } from "@opennextjs/cloudflare"

/** Server-only access point for bindings used by later D1 and media work. */
export function getCloudflareBindings() {
  return getCloudflareContext().env
}
