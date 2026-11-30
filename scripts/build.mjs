import {access} from 'node:fs/promises';
for(const f of ['public/index.html','public/admin.html','public/orcamento.html','netlify/functions/api.mjs','lib/logo.mjs','public/admin.webmanifest','public/admin-sw.js','public/static/img/admin-icon-180.png','public/static/img/admin-icon-192.png','public/static/img/admin-icon-512.png']) await access(f);
console.log('Arquivos do site prontos para deploy.');
