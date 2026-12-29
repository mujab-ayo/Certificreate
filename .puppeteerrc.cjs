// eslint-disable-next-line @typescript-eslint/no-require-imports
const { join } = require("path");

/** Keeps Chrome inside the project so the build-time download ships with a deploy. */
module.exports = {
  cacheDirectory: join(__dirname, ".cache", "puppeteer"),
  // The renderer uses full Chrome, so skip the second browser download.
  "chrome-headless-shell": { skipDownload: true },
};
