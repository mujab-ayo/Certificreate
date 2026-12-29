export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { getBrowser } = await import("./lib/browser");
      await getBrowser();
    } catch (error) {
      // The rest of the app works without Chrome, and an export retries the launch.
      console.error("Could not launch Chrome for certificate exports.", error);
    }
  }
}
