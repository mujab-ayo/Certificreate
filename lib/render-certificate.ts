import type { ElementHandle, Page } from "puppeteer";
import type { CertificateData } from "@/types/certificate";
import { getBrowser } from "./browser";

const PAGE_SIZE = { width: 1056, height: 816 };
/** 3168 x 2448 pixels, which is 288 dpi on US Letter. */
const PNG_SCALE = 3;

type Capture = (page: Page, certificate: ElementHandle) => Promise<Uint8Array>;

const shared = globalThis as typeof globalThis & {
  certificateQueue?: Promise<unknown>;
};

export function renderPng(data: CertificateData) {
  return enqueue(data, (_page, certificate) =>
    certificate.screenshot({ type: "png" }),
  );
}

/** One US Letter landscape page. The template already includes its margin. */
export function renderPdf(data: CertificateData) {
  return enqueue(data, async (page) => {
    // Print styles are the default, and the preview and PNG use screen styles.
    await page.emulateMediaType("screen");
    return page.pdf({ format: "letter", landscape: true, printBackground: true });
  });
}

/** Renders run one at a time to keep Chrome's memory use bounded. */
function enqueue(
  data: CertificateData,
  capture: Capture,
): Promise<Uint8Array<ArrayBuffer>> {
  const render = (shared.certificateQueue ?? Promise.resolve()).then(() =>
    captureCertificate(data, capture),
  );
  shared.certificateQueue = render.catch(() => {});
  return render;
}

async function captureCertificate(data: CertificateData, capture: Capture) {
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

    return new Uint8Array(await capture(page, certificate));
  } finally {
    await page.close();
  }
}
