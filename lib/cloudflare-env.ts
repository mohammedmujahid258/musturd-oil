const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for("__cloudflare-context__");

/**
 * Reads the Cloudflare Workers environment bindings when running inside
 * OpenNext / Cloudflare Workers without spawning Wrangler's local workerd
 * proxy during standard Node.js `next dev` / `next start` execution.
 */
export function getCloudflareEnv(): Record<string, unknown> | undefined {
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[
    CLOUDFLARE_CONTEXT_SYMBOL
  ];
  return ctx?.env;
}
