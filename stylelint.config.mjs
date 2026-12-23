import { readFileSync } from "node:fs";

const palette = readFileSync(
  new URL("./src/shared/styles/vars/palette.css", import.meta.url),
  "utf8",
);
const paletteNames = [...palette.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(([, name]) => name);
const paletteReference = new RegExp(`var\\(\\s*(?:${paletteNames.join("|")})\\s*[,)]`);
const semanticColorsOnly = "Use a semantic color from src/shared/styles/vars/colors.css";

/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-clean-order/error"],
  ignoreFiles: ["dist/**", ".astro/**", ".agents/**"],
  rules: {
    "rule-empty-line-before": null,
    "at-rule-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "color-hex-length": null,
    "value-keyword-case": null,
    "media-feature-range-notation": null,
    "import-notation": "string",
    "selector-class-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "custom-property-pattern": "^_?[a-z][a-z0-9]*(-[a-z0-9]+)*$",
    "selector-pseudo-class-no-unknown": [
      true,
      { ignorePseudoClasses: ["global", "local", "target-current"] },
    ],
    "property-no-unknown": [true, { ignoreProperties: ["composes"] }],
  },
  overrides: [
    {
      files: ["**/*.module.css"],
      rules: {
        "color-no-hex": [true, { message: semanticColorsOnly }],
        "color-named": ["never", { message: semanticColorsOnly }],
        "function-disallowed-list": [
          ["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color"],
          { message: semanticColorsOnly },
        ],
        "declaration-property-value-disallowed-list": [
          { "/.*/": [paletteReference] },
          { message: semanticColorsOnly },
        ],
      },
    },
  ],
};
