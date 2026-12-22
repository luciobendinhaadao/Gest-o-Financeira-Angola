// Remove legacy service-worker caches before starting the React application.
(async () => {
  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(registration => registration.unregister()));
    }
    if ("caches" in window) {
      const names = await caches.keys();
      await Promise.all(names.map(name => caches.delete(name)));
    }
  } catch (error) {
    console.warn("LucroPro: cache cleanup skipped", error);
  }
  await import("./main.jsx");
})();
