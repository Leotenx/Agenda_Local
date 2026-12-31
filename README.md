# Agenda Local — Render

Site: restaurantes, cafés/pastelarias, bares, discotecas, festas e eventos.
Registo de empresas grátis; pratos/promoções só VIP pagante.
Contacto das empresas: agendalocal2027@gmail.com

## Publicar (GitHub → Render)
1. No GitHub, criar repositório novo: `agenda-local` (público).
2. Descomprimir o ZIP e subir os ficheiros SOLTOS (não o ZIP fechado):
   `index.html`, `server.js`, `package.json`, `README.md`, `img-01.webp` … `img-12.webp`.
3. Commit changes.
4. No Render: New → Web Service → ligar o repositório `agenda-local`.
5. Runtime: Node. Build Command: (vazio). Start Command: `npm start`. Plano Free.
6. Create Web Service e esperar ficar Live. O link fica tipo `agenda-local.onrender.com`.

Notas: sem variáveis de ambiente. O plano grátis adormece sem visitas e acorda no primeiro acesso.
