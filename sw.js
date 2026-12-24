self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
let timer=null;
self.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='schedule'){clearTimeout(timer);timer=setTimeout(()=>{
    self.registration.showNotification('レスト終了！',{body:'次のセットいこう♪',tag:'rest-timer',renotify:true,vibrate:[200,100,200]});
  },Math.max(0,d.at-Date.now()));}
  if(d.type==='cancel'){clearTimeout(timer);timer=null;}
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(cs=>{if(cs[0])return cs[0].focus();return clients.openWindow('./')}))});
