# Chácara Engenho do Mato — Site

Site institucional em página única para a **Chácara Engenho do Mato**
(Engenho do Mato, Niterói – RJ), da CPR Eventos & Gastronomia:
apresentação do espaço, tipos de evento, gastronomia, galeria com lightbox,
como funciona, formulário de orçamento que monta a mensagem no WhatsApp,
localização e perguntas frequentes.

**Design:** editorial premium — verde profundo, dourado e creme (cores da
logo), tipografia serifada (Cormorant Garamond + Jost), hero cinematográfico
com Ken Burns suave, faixa de celebrações, foto em arco, galeria masonry e
microinterações leves com `prefers-reduced-motion`.

**Site publicado:** https://camposeb.github.io/chacara-engenho-do-mato/ (GitHub Pages)

## Como executar

Não há build. Sirva a pasta raiz com qualquer servidor estático:

```powershell
python -m http.server 8080
# depois abra http://localhost:8080
```

## Estrutura

```text
index.html            Estrutura semântica, SEO/Open Graph, JSON-LD
css/
  style.css           Design system + todas as seções (sem framework)
js/
  assets.js           Fotos reais em WebP embutidas (data URI) — ver abaixo
  main.js             Header, menu mobile, reveal, galeria/lightbox, WhatsApp
  formulario.js       Formulário de orçamento -> mensagem no WhatsApp
assets/
  images/             Destino das fotos reais (ver LEIA-ME.md)
scripts/
  prepare-images.py   Converte fotos originais -> WebP otimizado
```

## Fotos

Todas as imagens são **fotografias reais** do Instagram
@chacaraengenhodomatofestas, otimizadas em WebP (total ≈ 260 KB).
Elas estão embutidas em `js/assets.js` porque o envio inicial ao GitHub foi
feito por uma ferramenta que só aceita arquivos de texto. Para migrar para
arquivos reais em `assets/images/`, siga `assets/images/LEIA-ME.md` — nenhuma
mudança de HTML/CSS é necessária, só trocar os valores em `js/assets.js`.

A capa de compartilhamento (`og:image`) aponta para uma cópia hospedada
temporariamente; ao fechar o cliente, suba `assets/images/og-capa.jpg` e
atualize as meta tags (passo a passo no LEIA-ME).

## Contatos no site

- Carla — WhatsApp (21) 99191-9607 (botões e formulário)
- Rosangela — WhatsApp (21) 97143-8506
- Instagram @chacaraengenhodomatofestas

Desenvolvido por [Campos](https://portfolio.rafaelcamposcontato7.workers.dev/).
