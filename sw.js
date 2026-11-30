const CACHE_NAME = "memory-eater-fecit-v11";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/sprites.js",
  "./js/audio.js",
  "./js/questions.js",
  "./js/game.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/sprites/Arena.png",
  "./assets/sprites/ui/tutorial-book.png",
  "./assets/sprites/ui/chest-treasure.png",
  "./assets/sprites/ui/rubbish-bin.png",
  "./assets/sprites/ui/snare-spell.png",
  "./assets/sprites/ui/help-board.png",
  "./assets/sprites/boss/memory-eater-idle.png",
  "./assets/sprites/boss/memory-eater-snared.png",
  "./assets/sprites/boss/memory-eater-attacking.png",
  "./assets/sprites/boss/memory-eater-hit.png",
  "./assets/sprites/boss/memory-eater-defeated.png",
  "./assets/sprites/hero/hero-idle.png",
  "./assets/sprites/hero/hero-attack.png",
  "./assets/sprites/hero/hero-hit.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
