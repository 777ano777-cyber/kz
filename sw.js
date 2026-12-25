self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.t||'Les Kheyzen',{body:d.b||'Tu as du nouveau.',icon:'icone-192.png',badge:'icone-192.png',tag:d.g||undefined}),
    self.navigator.setAppBadge?self.navigator.setAppBadge(1).catch(()=>{}):0,
    self.clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.postMessage('nouveau')))]));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')));
});
