/**
 * MSW Mock Server Setup
 * Import this in your main entry point to enable API mocking
 */

// Only setup MSW in development
if (process.env.NODE_ENV === "development") {
  async function setupMSW() {
    try {
      const { setupWorker } = await import("msw/browser");
      const { handlers } = await import("./mockHandlers");

      const worker = setupWorker(...handlers);

      await worker.start({
        onUnhandledRequest: "bypass",
        serviceWorker: {
          url: "/mockServiceWorker.js",
        },
        quiet: false,
      });

      console.log("MSW: Mock API server started");
    } catch (error) {
      console.warn("MSW setup failed. Make sure to run: npx msw init public/", error);
    }
  }

  setupMSW();
}

export default {};
