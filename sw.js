
const CACHE_NAME = "carcare-v7";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest"
];

const PRODUCT_IMAGES = [
  "./assets/products/adinol-engine-oil.jpg",
  "./assets/products/castrol-engine-oil.jpg",
  "./assets/products/total-engine-oil.jpg",
  "./assets/products/bosch-oil-filter.jpg",
  "./assets/products/mann-air-filter.jpg",
  "./assets/products/bosch-cabin-filter.jpg",
  "./assets/products/ngk-spark-plug.jpg",
  "./assets/products/gates-timing-belt.jpg",
  "./assets/products/bosch-brake-pads.jpg",
  "./assets/products/ate-brake-fluid.jpg",
  "./assets/products/coolant.jpg",
  "./assets/products/liqui-moly-gear-oil.jpg",
  "./assets/products/varta-battery.jpg",
  "./assets/products/bosch-wiper.jpg",
  "./assets/products/michelin-tire.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        await cache.addAll(APP_FILES);

        // دریافت تازه تصاویر محصولات
        await Promise.all(
          PRODUCT_IMAGES.map(async path => {
            try {
              const response = await fetch(path, {
                cache: "reload"
              });

              if (response.ok) {
                await cache.put(path, response);
              }
            } catch (error) {
              console.warn("Image cache failed:", path);
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames =>
        Promise.all(
          cacheNames
            .filter(name =>
              name.startsWith("carcare-") &&
              name !== CACHE_NAME
            )
            .map(name => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-cache" })
        .then(response => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => cache.put(request, copy));
          }

          return response;
        })
        .catch(async () => {
          return await caches.match(request) ||
                 await caches.match("./index.html");
        })
    );

    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);

      if (cached) return cached;

      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        return new Response("محتوا در دسترس نیست", {
          status: 503
        });
      }
    })()
  );
});
