# Start M.A Elétrica 2.1

Site institucional responsivo + solicitações de orçamento + painel privado + geração de PDF comercial. HTML/CSS/JS, Node.js, Netlify Functions e Netlify Blobs. Não precisa de Render, Python, Supabase nem Cloudflare. Imagens ilustrativas originais preservadas.

## 1. Abrir no VS Code
Extraia o ZIP e abra a pasta que contém `package.json`, `netlify.toml`, `public` e `netlify`.
O site público está em `public/index.html`. Live Server permite visualizar somente a interface; não executa as funções do painel.

## 2. Publicar pelo GitHub e Netlify
1. Preserve a versão anterior do site (backup/branch). Crie ou atualize um repositório GitHub, preferencialmente privado.
2. Envie TODOS os arquivos e pastas do ZIP, inclusive `lib`, `netlify`, `public`, `package.json`, `netlify.toml` e `.gitignore`, para a raiz do repositório. Não envie apenas `public`. Não envie senhas nem `node_modules`.
3. Na Netlify, vincule o projeto ao repositório GitHub (Import an existing project). Para manter o endereço existente, vincule o repositório ao projeto Netlify existente em vez de criar outro site.
4. Configuração: Base directory vazia (raiz); Build command `npm run build`; Publish directory `public`; Functions directory `netlify/functions`. O `netlify.toml` já define esses valores.
5. Em Project configuration > Environment variables, crie as variáveis abaixo, com escopo Functions ou All scopes. Use valores exclusivos, secretos e diferentes um do outro:
   - `ADMIN_PASSWORD`: senha forte com pelo menos 12 caracteres, criada pelo proprietário.
   - `ADMIN_SESSION_SECRET`: segredo aleatório de pelo menos 32 caracteres. Gere no terminal do VS Code com `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` e copie o resultado para a Netlify. Não publique esse resultado no GitHub.
6. Faça novo deploy (Deploys > Trigger deploy). A Netlify instalará `@netlify/blobs` a partir do `package.json`. Não use upload manual/drag-and-drop, pois a API precisa ser compilada e implantada.
7. O Blobs será usado automaticamente no primeiro envio. Não há banco de dados externo a configurar.

## 3. Testar após publicar
- Abra a página de orçamento, envie uma solicitação fictícia e guarde o protocolo.
- Abra o link Área do proprietário no rodapé (ou `/admin.html`) e entre com a senha configurada.
- Atualize a lista, selecione a solicitação, informe itens, quantidades, preços, condições, validade e garantia. Salve e baixe o PDF.
- Confira os totais, os dados e a abertura do PDF. O PDF pode ser enviado manualmente como anexo pelo WhatsApp ou e-mail. Exclua a solicitação fictícia depois.
- Teste em outro navegador/celular, verificando que a solicitação aparece apenas depois do login e que a área privada não funciona sem autenticação.

## 4. Desenvolvimento local
Instale Node.js 22. Execute `npm install` e `npm run dev` (usa Netlify CLI; autentique-se na Netlify quando solicitado e vincule o projeto conforme instruções do CLI). Defina as variáveis com segurança no ambiente local ou na Netlify. Use credenciais de teste diferentes das de produção. Não envie `.env` ao GitHub. A CLI emula o armazenamento. `npm test` executa testes da API com armazenamento em memória e do PDF; `npm run build` verifica a estrutura. O registro npm não estava acessível no ambiente de criação, portanto a instalação real de dependências e o deploy integrado não foram validados aqui.

## 5. Manutenção e segurança
- Contato fixo: (11) 4707-8558; e-mail: start.m.aeletrica@gmail.com; WhatsApp mantido: (11) 94793-3155.
- Imagens: `public/static/img/`. Substitua os WebP pelos arquivos reais de mesmo nome ou ajuste referências HTML. Para trocar o logo do PDF, atualize também `lib/logo.mjs` (JPEG base64). O site sinaliza que as imagens são ilustrativas.
- O painel tem senha única, cookie HTTP-only com expiração de 8 horas e validação no servidor. As limitações básicas de tentativas/envios são por IP e não são garantia contra abuso distribuído; monitore cotas e implemente proteção adicional se necessário.
- Dados e orçamentos ficam no armazenamento Blobs do projeto, não no repositório. Faça backups periódicos; não exclua o projeto Netlify sem exportar os dados. O histórico guarda a última versão de cada orçamento, não revisões anteriores. A exclusão no painel é definitiva. Não há notificação automática por e-mail ou WhatsApp: o proprietário deve consultar o painel. O botão WhatsApp público é alternativa manual e não cria solicitação no painel.
- Defina uma política de retenção/privacidade adequada à LGPD antes de abrir ao público; atenda solicitações de exclusão. Não peça documentos pessoais sensíveis. Use o plano Netlify adequado ao volume de acessos.
- Para invalidar todas as sessões, altere `ADMIN_SESSION_SECRET` e faça novo deploy. Troque a senha em caso de suspeita de exposição. O repositório nunca deve conter segredos reais.

## 6. Atualização 2.1 — Gestão mobile e orçamento manual
- Não crie outro projeto Netlify. Copie esta versão para a raiz da pasta clonada do repositório existente, preservando `.git`, e substitua os arquivos solicitados. Commit e Push pelo GitHub Desktop. O armazenamento `start-ma-requests-v2` e as variáveis de ambiente permanecem os mesmos.
- No painel, clique em **+ Novo orçamento**. Nome e serviço são obrigatórios; telefone, local, ambiente e descrição são opcionais. Informe os itens e condições comerciais, salve e baixe o PDF. A origem Manual ou Site aparece no histórico.
- No iPhone, abra `/admin.html` no Safari, toque em Compartilhar (ou menu de página > Compartilhar), Adicionar à Tela de Início, ative Abrir como App da Web se disponível, e toque em Adicionar. Abra o ícone Start M.A e entre com a senha existente.
- Após salvar, o botão Compartilhar PDF aparece quando o dispositivo permite compartilhar arquivos. Escolha WhatsApp ou Salvar em Arquivos. Se não aparecer ou falhar, use Baixar PDF e compartilhe pelo app Arquivos. O envio ao cliente continua manual.
- O aplicativo precisa de internet; não guarda dados privados nem PDFs no cache do service worker. Não é aplicativo nativo da App Store. Sessão de 8 horas mantida; histórico compartilhado pelo servidor.
- Teste no iPhone após o deploy: login, novo orçamento manual, salvar, PDF, compartilhar e consulta de registros antigos. Teste também o formulário público.
