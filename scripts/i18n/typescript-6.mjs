// typesafe-i18n reads the base locale with TypeScript's compiler API (ts.createProgram),
// which TypeScript 7, the project's, doesn't have: its package is the native compiler.
// So whatever typesafe-i18n imports as "typescript" is TypeScript 6 instead, installed
// alongside as "typescript-6". Loaded before it with `node --import`:
//   node --import ./scripts/i18n/typescript-6.mjs node_modules/typesafe-i18n/cli/typesafe-i18n.mjs
import {registerHooks} from "node:module"

registerHooks({
  resolve(specifier, context, nextResolve) {
    const fromGenerator = context.parentURL?.includes("/node_modules/typesafe-i18n/")
    return nextResolve(specifier === "typescript" && fromGenerator ? "typescript-6" : specifier, context)
  },
})
