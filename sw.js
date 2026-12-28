const CACHE = 'gomel-guide-v7';
const LOCAL = ['./', './index.html', './src/main.js', './gomel-christmas-2027.ics', './assets/favicon.svg', './sw.js'];
const REMOTE = [
  'https://raw.githubusercontent.com/google/fonts/main/ofl/golostext/GolosText%5Bwght%5D.ttf',
  'https://raw.githubusercontent.com/google/fonts/main/ofl/literata/Literata%5Bopsz,wght%5D.ttf',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/%D0%93%D0%B5%D1%80%D0%B1_%D0%93%D0%BE%D0%BC%D0%B5%D0%BB%D1%8F.svg/500px-%D0%93%D0%B5%D1%80%D0%B1_%D0%93%D0%BE%D0%BC%D0%B5%D0%BB%D1%8F.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Coat_of_Arms_of_Vietka%2C_Belarus.svg/500px-Coat_of_Arms_of_Vietka%2C_Belarus.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Coat_of_Arms_of_Stre%C5%A1yn.svg/500px-Coat_of_Arms_of_Stre%C5%A1yn.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/8/86/Coat_of_Arms_of_%C5%BD%C5%82obin%2C_Belarus.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/%D0%A1%D1%82%D1%80%D1%8D%D1%88%D1%8B%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D1%86%D0%B0%D1%80%D0%BA%D0%B2%D0%B0._2025_%D0%B3.png/960px-%D0%A1%D1%82%D1%80%D1%8D%D1%88%D1%8B%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D1%86%D0%B0%D1%80%D0%BA%D0%B2%D0%B0._2025_%D0%B3.png.png',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Gomel-dvorets_Rumyantsevyh-Paskevichei_-_zima2008.JPG/1920px-Gomel-dvorets_Rumyantsevyh-Paskevichei_-_zima2008.JPG',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/%D0%93._%D0%93%D0%BE%D0%BC%D0%B5%D0%BB%D1%8C%2C_%D1%83%D0%BB._%D0%9A%D0%B8%D1%80%D0%BE%D0%B2%D0%B0_%D0%B4%D0%BE%D0%BC_44.jpg/1920px-%D0%93._%D0%93%D0%BE%D0%BC%D0%B5%D0%BB%D1%8C%2C_%D1%83%D0%BB._%D0%9A%D0%B8%D1%80%D0%BE%D0%B2%D0%B0_%D0%B4%D0%BE%D0%BC_44.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/7/78/%D0%92%D0%B5%D1%82%D0%BA%D0%B0._%D0%92%D0%B5%D1%82%D0%BA%D0%B0%D1%9E%D1%81%D0%BA%D1%96_%D0%BC%D1%83%D0%B7%D0%B5%D0%B9_%2802%29.jpg'
];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(LOCAL);
  await Promise.allSettled(REMOTE.map(url => cache.add(url)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('gomel-guide-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !/^https?:/.test(request.url)) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok || response.type === 'opaque') caches.open(CACHE).then(cache => cache.put(request, response.clone()));
    return response;
  })).catch(() => request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
});
