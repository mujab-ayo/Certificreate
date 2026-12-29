import { parseCertificate } from "./parse-certificate";
import { renderPdf, renderPng } from "./render-certificate";

/** Answers a `POST` with certificate data by returning the file as a download. */
export async function exportCertificate(request: Request, format: "pdf" | "png") {
  const data = parseCertificate(await request.json().catch(() => null));
  if (!data) {
    return Response.json({ error: "Invalid certificate data." }, { status: 400 });
  }

  const label = format.toUpperCase();
  try {
    const file = await (format === "pdf" ? renderPdf(data) : renderPng(data));
    return new Response(file, {
      headers: {
        "Content-Type": format === "pdf" ? "application/pdf" : "image/png",
        "Content-Disposition": `attachment; filename="certificate.${format}"`,
      },
    });
  } catch (error) {
    console.error(`${label} export failed.`, error);
    return Response.json({ error: `Could not create the ${label}.` }, { status: 500 });
  }
}
