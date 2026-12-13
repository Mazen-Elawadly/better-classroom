// Lets notifications work on Android, and opens the app when one is tapped.
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(open=>{
    const app=open.find(c=>c.url.startsWith(registration.scope));
    return app?app.focus():clients.openWindow(registration.scope);
  }));
});
