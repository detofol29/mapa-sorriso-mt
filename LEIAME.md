# Site de vendas · Mapa da Aprovação Sorriso-MT 2027 · Profissional de Apoio Escolar

React + Vite. Página única, com o mesmo design do site ufms.resumosanimados.com.br.
Domínio: https://sorriso.resumosanimados.com.br

## Rodar e publicar
```
npm install
npm run dev        # http://localhost:5173 para editar
npm run build      # gera a pasta dist/
npm run preview    # confere o dist/ antes de subir
```
Também funciona em qualquer hospedagem estática (Vercel, Netlify, Hostinger etc.) subindo o conteúdo de `dist/`.
Os caminhos são relativos, então funciona na raiz do domínio ou em uma subpasta.

## Antes de ir ao ar (edite `src/config.js`)
1. `checkout`: link da Cakto. Se ficar vazio, os botões levam à seção da oferta (`#oferta`).
   Os parâmetros `utm_*`, `src` e `sck` da visita são repassados ao checkout automaticamente.
2. `preco` ("R$ 27,99") e `parcelas` ("6x de R$ 5,22"): confira se batem com o que foi configurado na Cakto.
3. `precoDe`: só preencha se esse preço foi MESMO praticado antes. Preço "de" falso é propaganda enganosa.
4. `razaoSocial` e `cnpj` (GD SOFTWARE · 63.787.420/0001-80) aparecem no rodapé; nas páginas `public/privacidade/` e
   `public/termos/` estão escritos no texto.
5. `index.html`: `og:url` e `og:image` já apontam para https://sorriso.resumosanimados.com.br. O Meta Pixel
   (ID 2361116661407885) está no `index.html` e nas páginas `public/privacidade/` e `public/termos/`: para trocar, altere nos três.
   Eventos: o site envia só PageView. InitiateCheckout e Purchase devem vir do pixel configurado no produto da Cakto.
   Não dispare InitiateCheckout no site: duplica.

## Onde fica cada coisa
- Textos, listas, FAQ, amostras da galeria: `src/dados.js`
- Uma seção por arquivo: `src/secoes/`
- Cores e layout: `src/estilos.css`

## Imagens dos mapas
```
py -I scripts/gerar_previas.py "../Mapa da Aprovação Sorriso-MT 2027 - Profissional de Apoio Escolar.pdf"
```
Gera `public/img/capa-nova.png`, `capa.webp`, `capa.jpg` e `mapa-NNN.webp` (mapa N = página N+3 do PDF). Sem números extras, gera os 12 da galeria.
Se mudar os mapas, atualize `AMOSTRAS` em `src/dados.js`. Requer `pypdfium2` e `Pillow`.
