import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // These React Compiler rules flag two standard, safe patterns used
      // throughout this project: (1) setting state once inside a mount
      // effect to read client-only APIs (matchMedia, localStorage) in an
      // SSR-safe way, and (2) mutating Three.js objects (camera, meshes)
      // inside useFrame/useEffect, which is the idiomatic and required
      // way to drive React Three Fiber scenes. Both are intentional here,
      // so they're downgraded to warnings rather than build-breaking errors.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
