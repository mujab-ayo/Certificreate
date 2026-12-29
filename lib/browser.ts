import puppeteer, { type Browser } from "puppeteer";

// The boot hook and the export route are bundled separately, so they can only
// share the browser through `globalThis`.
const shared = globalThis as typeof globalThis & {
  certificateBrowser?: Promise<Browser>;
};

/** Returns the one shared Chrome, launching it if it is not running. */
export function getBrowser(): Promise<Browser> {
  shared.certificateBrowser ??= launch();
  return shared.certificateBrowser;
}

async function launch(): Promise<Browser> {
  try {
    const browser = await puppeteer.launch({
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        // Containers have a tiny /dev/shm, which crashes Chrome mid-render.
        "--disable-dev-shm-usage",
      ],
    });
    browser.once("disconnected", forget);
    return browser;
  } catch (error) {
    forget();
    throw error;
  }
}

function forget() {
  shared.certificateBrowser = undefined;
}
