// No notes, credentials, or cached private pages in the service worker.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 const base=new URL(self.registration.scope);
 event.waitUntil(self.registration.showNotification('Healthy Distance',{
  body:'A little note is waiting in the meadow.',
  icon:new URL('icon-192.png',base).href,tag:'meadow-note',renotify:false
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const base=new URL(self.registration.scope);
  const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const found=tabs.find(w=>{
   const url=new URL(w.url);
   return url.origin===base.origin&&(url.pathname===base.pathname||url.pathname===base.pathname+'index.html');
  });
  if(found){await found.focus();found.postMessage({type:'open-meadow'});return}
  await self.clients.openWindow(base.href);
 })());
});
