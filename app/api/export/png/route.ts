import { parseCertificate } from "@/lib/parse-certificate";
import { renderPng } from "@/lib/render-certificate";

export async function POST(request: Request) {
  const data = parseCertificate(await request.json().catch(() => null));
  if (!data) {
    return Response.json({ error: "Invalid certificate data." }, { status: 400 });
  }

  try {
    return new Response(await renderPng(data), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": 'attachment; filename="certificate.png"',
      },
    });
  } catch (error) {
    console.error("PNG export failed.", error);
    return Response.json({ error: "Could not create the PNG." }, { status: 500 });
  }
}
