import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Margin, padding, gap and space-* classes whose step is not on the spacing scale.
const offScaleSpacing =
  /(^|[\s:])!?-?(scroll-)?([mp][trblxyse]?|gap(-[xy])?|space-[xy])-(?!(0|0\.5|1|2|3|4|6|8|10|12|16)!?(\s|$))(\d|px|\[|\()/;
const spacingMessage = "Spacing step is not on the scale: 0, 0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16.";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `Literal[value=${offScaleSpacing}]`, message: spacingMessage },
        { selector: `TemplateElement[value.raw=${offScaleSpacing}]`, message: spacingMessage },
      ],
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
