import type { CertificateData } from "@/types/certificate";
import { getBrowser } from "./browser";

const PAGE_SIZE = { width: 1056, height: 816 };
/** 3168 x 2448 pixels, which is 288 dpi on US Letter. */
const PNG_SCALE = 3;

const shared = globalThis as typeof globalThis & {
  certificateQueue?: Promise<unknown>;
};

/** Renders run one at a time to keep Chrome's memory use bounded. */
export function renderPng(data: CertificateData): Promise<Uint8Array<ArrayBuffer>> {
  const render = (shared.certificateQueue ?? Promise.resolve()).then(() =>
    capturePng(data),
  );
  shared.certificateQueue = render.catch(() => {});
  return render;
}

async function capturePng(data: CertificateData) {
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    await page.setViewport({ ...PAGE_SIZE, deviceScaleFactor: PNG_SCALE });
    await page.evaluateOnNewDocument((certificate) => {
      window.certificateData = certificate;
    }, data);

    // Never build this from the request: a forged Host header would point Chrome
    // at another site.
    const response = await page.goto(`http://localhost:${process.env.PORT}/render`);
    // Not `ok()`, which rejects the 304 that Chrome's cache gets after the first render.
    if (!response || response.status() >= 400) {
      throw new Error(`The render page returned ${response?.status()}.`);
    }

    // Waiting for visibility forces the layout that starts the font downloads.
    const certificate = await page.waitForSelector("[data-certificate]", {
      visible: true,
    });
    if (!certificate) throw new Error("The render page has no certificate.");
    await page.evaluate(() => document.fonts.ready);
    // The dev tools badge would otherwise be captured under `next dev`.
    await page.addStyleTag({
      content: "nextjs-portal { display: none !important; }",
    });

    return new Uint8Array(await certificate.screenshot({ type: "png" }));
  } finally {
    await page.close();
  }
}
