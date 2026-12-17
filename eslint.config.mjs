import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      // Static export uses the exported SVG and bitmap files directly so
      // object-fit, filters, and crops stay identical to the Figma assets.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
