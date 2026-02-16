const CACHE_NAME = 'kaix-v6.3-hybrid';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json'
  // アイコン画像がある場合はここに追加してください
  // './icon-192.png',
];

// インストール時：キャッシュを作成
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Caching app shell');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// アクティブ時：古いキャッシュを削除（バージョンアップ対応）
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          console.log('[ServiceWorker] Removing old cache', key);
          return caches.delete(key);
        }
      }));
    })
  );
  self.clients.claim();
});

// フェッチ時：キャッシュがあればそれを返し、なければネットワークへ
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
