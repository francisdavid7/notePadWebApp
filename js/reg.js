if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registeration = await navigator.serviceWorker.register("./sw.js");

      console.log(
        "Service worker registered successfully:",
        registeration.scope,
      );
    } catch (error) {
      console.log("Service worker registration failed:", error);
    }
  });
}
