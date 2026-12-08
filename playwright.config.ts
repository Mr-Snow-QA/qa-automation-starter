import { defineConfig, devices } from '@playwright/test';

// Load secrets from .env (if the file exists) into process.env.
// Built into Node 20.12+, so no extra package is needed.
try {
  process.loadEnvFile();
} catch {
  // No .env file - fine for UI tests; API tests will tell you if values are missing.
}

// "CI" is set automatically by GitHub Actions. Locally it is undefined.
const isCI = !!process.env.CI;

export default defineConfig({
  // Where Playwright looks for *.spec.ts files.
  testDir: './tests',

  // Run tests inside each file in parallel too, not just separate files.
  fullyParallel: true,

  // Fail CI if someone accidentally commits test.only (which skips every other test).
  forbidOnly: isCI,

  // Retry failed tests twice on CI (shared demo sites can be flaky), never locally,
  // so local failures show up immediately.
  retries: isCI ? 2 : 0,

  // One worker on CI to be gentle on the shared demo sites; locally Playwright picks a number.
  workers: isCI ? 1 : undefined,

  // Reporters: who prints/saves the results.
  // - list:   one line per test in the terminal
  // - html:   the visual report ("npm run report" to open it)
  // - github: adds failure annotations directly on the GitHub Actions run
  // open: 'never' stops the report auto-opening (and blocking the terminal) on failure.
  reporter: isCI
    ? [['github'], ['list'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],

  // Settings shared by every test.
  use: {
    // getByTestId('x') will look for elements with data-test="x" (SauceDemo's convention).
    // Playwright's default is data-testid.
    testIdAttribute: 'data-test',

    // Trace = a "flight recorder" of the test (DOM snapshots, network, console).
    // Only recorded when a test is retried, to keep runs fast.
    trace: 'on-first-retry',

    // Screenshot of the page at the moment a test fails.
    screenshot: 'only-on-failure',

    // Video of the whole test, kept only if the test failed.
    video: 'retain-on-failure',
  },

  // A "project" = one browser configuration. Every test runs once per project listed.
  // We run Chrome only ("chromium" = Chrome for Testing, Google's build for automation).
  // To run cross-browser, remove the // in front of firefox and/or webkit.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
