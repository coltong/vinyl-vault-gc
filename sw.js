/* Always get a fresh shell. Never store collection data or passcodes in Cache Storage. */
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  if (event.request.mode !== "navigate" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><meta name="viewport" content="width=device-width"><title>Vinyl Vault</title><body style="background:#111317;color:white;padding:2rem;font:18px system-ui"><h1>Vinyl Vault</h1><p>Connect to the internet to check your collection and save records.</p><a style="color:#35d1bd" href="/">Try again</a>',
    {headers: {"Content-Type": "text/html; charset=utf-8"}}
  )));
});
