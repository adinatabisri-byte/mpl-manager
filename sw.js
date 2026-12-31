self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const salin = res.clone();
      caches.open('mpl-v1').then(c => c.put(e.request, salin));
      return res;
    }).catch(() => caches.match(e.request))
  );
});