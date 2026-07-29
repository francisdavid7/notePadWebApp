// Install serviceworker
self.addEventListener("install", (event) => {
  console.log("Serviceworker has been installed succesfully!", event);
});

// Activate event
self.addEventListener("activate", (event) => {
  console.log("Serviceworker has been activated successfully!");
});

// Fetch event
self.addEventListener("fetch", (event) => {
  console.log("fetch event:", event);
});
