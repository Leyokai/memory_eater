const CACHE_NAME = "memory-eater-fecit-v23";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/sprites.js",
  "./js/audio.js",
  "./js/questions_acervo.js",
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
  "./assets/sprites/ui/icon-home.png",
  "./assets/sprites/ui/icon-sound.png",
  "./assets/sprites/ui/icon-sword.png",
  "./assets/sprites/ui/icon-shield.png",
  "./assets/sprites/ui/icon-install.png",
  "./assets/sprites/verbs/verb-run.png",
  "./assets/sprites/verbs/verb-sing.png",
  "./assets/sprites/verbs/verb-laugh.png",
  "./assets/sprites/verbs/verb-jump.png",
  "./assets/sprites/verbs/verb-fix.png",
  "./assets/sprites/verbs/verb-go.png",
  "./assets/sprites/verbs/verb-wish.png",
  "./assets/sprites/verbs/verb-buzz.png",
  "./assets/sprites/verbs/verb-carry.png",
  "./assets/sprites/verbs/verb-cry.png",
  "./assets/sprites/verbs/verb-tidy.png",
  "./assets/sprites/verbs/verb-say.png",
  "./assets/sprites/verbs/verb-play.png",
  "./assets/sprites/verbs/verb-buy.png",
  "./assets/sprites/verbs/verb-mage-sing.png",
  "./assets/sprites/verbs/verb-mage-fix.png",
  "./assets/sprites/verbs/verb-mage-wish.png",
  "./assets/sprites/verbs/verb-mage-cry.png",
  "./assets/sprites/verbs/verb-mage-say.png",
  "./assets/sprites/verbs/verb-mage-buy.png",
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
