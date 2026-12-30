import { registerHooks } from "node:module";

/** Resolves the "@/" path alias of tsconfig.json for tests. */
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);

    return nextResolve(new URL(`../../src/${specifier.slice(2)}.ts`, import.meta.url).href, context);
  },
});
