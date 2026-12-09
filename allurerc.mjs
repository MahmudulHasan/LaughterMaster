import { defineConfig } from "allure";

// Allure 3 report settings. `npm run test:report` runs the tests, then builds
// one self-contained HTML file in allure-report/ from allure-results/.
export default defineConfig({
  name: "LaughterMaster tests",
  output: "./allure-report",
  resultsDir: "./allure-results",
  plugins: {
    awesome: {
      options: {
        singleFile: true,
        reportLanguage: "en",
      },
    },
  },
});
