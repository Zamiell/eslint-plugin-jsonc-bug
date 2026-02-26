// @ts-check

import { defineConfig } from "eslint/config";
import * as jsoncParser from "jsonc-eslint-parser";
import esLintPluginJSONC from "eslint-plugin-jsonc";

export default defineConfig({
  plugins: {
    jsonc: esLintPluginJSONC,
  },
  languageOptions: {
    parser: jsoncParser,
  },
  files: ["**/.json", "**/.jsonc"],
  rules: {
    "jsonc/no-bigint-literals": "error",
  },
});
