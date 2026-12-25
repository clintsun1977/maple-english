import js from "@eslint/js";
import globals from "globals";
export default [
  js.configs.recommended,
  {
    files: ["src/**/*.js", "web-voice/worker.js", "tests/*browser.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["*.js", "tests/**/*.js", "scripts/**/*.js", "server/**/*.js"],
    languageOptions: { globals: globals.node },
  },
];
