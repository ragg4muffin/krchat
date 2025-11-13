const cacheName = "v1";
async function impl(e) {
    let cache = await caches.open(cacheName);
    let cacheResponse = await cache.match(e.request);
    if (cacheResponse)
        return cacheResponse // Visszadjuk
    else {
        let networkResponse = await fetch(e.request);
        cache.put(e.request, networkResponse.clone())
        return networkResponse; // Visszadjuk
    }
}
self.addEventListener("fetch", e => e.respondWith(impl(e)));
self.addEventListener("push", function(event) {
    const data =  event.data?.text() || 'You have a new message.';
    
    event.waitUntil(
        self.registration.showNotification('Chat Notification', {
            body: data
        }
    ));
});