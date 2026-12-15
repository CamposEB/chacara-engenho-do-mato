# Fotos do site

Hoje as fotos estão embutidas em `js/assets.js` (WebP em data URI), porque o
envio ao GitHub foi feito por uma ferramenta que só aceita arquivos de texto.

## Para usar arquivos reais (recomendado ao fechar o cliente)

1. Coloque as fotos originais nesta pasta (`assets/images/`), ex.: `foto-1.jpg`.
2. Rode `python scripts/prepare-images.py` para gerar os `.webp` otimizados.
3. Em `js/assets.js`, troque cada data URI pelo caminho do arquivo,
   ex.: `"foto1": "assets/images/foto-1.webp"`.
4. Suba também a capa do link como `assets/images/og-capa.jpg` e aponte
   `og:image`/`twitter:image` do `index.html` para
   `https://camposeb.github.io/chacara-engenho-do-mato/assets/images/og-capa.jpg`.
