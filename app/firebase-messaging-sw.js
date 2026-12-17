// Avisos (push) de la WEB de TaxiCount con la web CERRADA o en segundo plano.
// Imprescindible en iPhone: la web añadida a la pantalla de inicio (iOS 16.4+)
// recibe los avisos a través de este service worker.
// Config PÚBLICA de la app web de Firebase «TaxiCount Web» (la misma que
// lib/config.dart). La versión del SDK = la de firebase_core_web (12.15.0).
// Al TOCAR un aviso: enfoca la pestaña de ESTA web (o la abre). Va ANTES del SDK
// de Firebase a propósito: el SDK solo abre el `link` del servidor si es del
// mismo dominio, y el panel de admin (taxicountuser.github.io) recibía el de la
// web cliente (www.taxicount.com/app/) → tocar el aviso no hacía nada (2026-12-17).
self.addEventListener('notificationclick', (event) => {
  event.stopImmediatePropagation();
  event.notification.close();
  // El SW vive en …/fcm/ (scope propio): la web es la carpeta de arriba.
  const home = self.registration.scope.replace(/fcm\/$/, '');
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const mine = wins.find((c) => c.url.startsWith(home));
    if (mine) return mine.focus();
    return self.clients.openWindow(home);
  })());
});

importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAz9m9puwF450EtVEAulTF4oc3ND4pwK_A',
  appId: '1:1063875764382:web:9c55d4eb5de28133bf1b8f',
  messagingSenderId: '1063875764382',
  projectId: 'taxicount-75bc2',
});

// El aviso (título + texto) lo pinta el navegador solo, porque el servidor lo
// manda con `notification`. Al tocarlo, abre/enfoca la web (handler de arriba).
firebase.messaging();
