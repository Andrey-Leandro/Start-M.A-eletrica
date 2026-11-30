// Nenhum dado privado, PDF ou token é salvo no cache do service worker.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.mode!=='navigate'||url.origin!==self.location.origin||!['/admin.html','/admin'].includes(url.pathname))return;
  event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Start M.A</title><body style="font:18px system-ui;padding:32px;color:#101f36"><h1>Sem conexão</h1><p>Conecte-se à internet para acessar os orçamentos com segurança.</p><a href="/admin.html">Tentar novamente</a></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
