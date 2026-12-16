
const CACHE_NAME = "carcare-v6";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",

  // تصاویر محصولات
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

// نصب Service Worker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// فعال‌سازی و پاک‌کردن کش‌های قدیمی
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) =>
              name.startsWith("carcare-") &&
              name !== CACHE_NAME
            )
            .map((name) => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

// مدیریت درخواست‌ها
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // فقط درخواست‌های همان دامنه
  if (url.origin !== self.location.origin) return;

  // صفحات HTML: ابتدا شبکه، سپس کش
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request, { cache: "no-cache" })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put(request, copy));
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

  // تصاویر و فایل‌های ثابت: ابتدا کش، سپس شبکه
  event.respondWith(
    caches.match(request).then(async (cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        return new Response("محتوا در دسترس نیست", {
          status: 503,
          statusText: "Service Unavailable"
        });
      }
    })
  );
});
