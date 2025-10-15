# Steel Shape Personal — Lista de Espera

Projeto Next.js + Tailwind pronto para publicar na Vercel.

## Passos
1. Faça login em https://vercel.com e crie um novo projeto importando este repositório/pasta (ou arraste o zip).
2. Vercel detecta Next.js automaticamente. Clique em **Deploy**.
3. Após deploy, o link ficará como `https://<seu-projeto>.vercel.app/lista`.
4. Para usar seu domínio:
   - Em **Settings > Domains** do projeto, adicione `steelshape.com.br`.
   - Faça o apontamento DNS no seu provedor:
     - **A** para `76.76.21.21` (Vercel) **ou** use **CNAME** `cname.vercel-dns.com` (subdomínios).
   - Depois que propagar, `https://steelshape.com.br/lista` abrirá esta página.

## Editar o número de WhatsApp
Arquivo: `pages/lista/index.jsx`, constante `OWNER_WHATSAPP`.

## Scripts
- `npm run dev` — ambiente local
- `npm run build` — build de produção
- `npm run start` — iniciar produção local

