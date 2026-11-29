import {access} from 'node:fs/promises';
for(const f of ['public/index.html','public/admin.html','public/orcamento.html','netlify/functions/api.mjs','lib/logo.mjs']) await access(f);
console.log('Arquivos do site prontos para deploy.');
