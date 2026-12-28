// mudar a versão sempre que alterar algum arquivo, senão fica o cache antigo
const CACHE = 'diario-de-bordo-v2';

const ARQUIVOS = [
  './',
  './style.css',
  './script.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS))
  );
});

// apaga os caches das versões anteriores
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((nomes) => Promise.all(
      nomes
        .filter((nome) => nome.startsWith('diario-de-bordo-') && nome !== CACHE)
        .map((nome) => caches.delete(nome))
    ))
  );
});

// primeiro tenta o cache, se não tiver vai na rede
self.addEventListener('fetch', (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((resposta) => resposta || fetch(evento.request))
  );
});
