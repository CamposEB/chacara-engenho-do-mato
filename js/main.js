/* Chácara Engenho do Mato — interações principais.
   Sem frameworks: header, menu mobile, reveal, galeria/lightbox, WhatsApp. */
(function () {
  'use strict';
  var WHATSAPP = '5521991919607'; // Carla

  /* Fotos embutidas (js/assets.js) -> <img data-asset="...">.
     Fallback: se a chave não existir (ex.: assets.js antigo em cache),
     usa outra foto do espaço em vez de deixar o alt aparecendo. */
  var FALLBACK = { hero: 'foto3', logo: 'foto7' };
  function aplicarFotos() {
    if (!window.ASSETS) return;
    document.querySelectorAll('img[data-asset]').forEach(function (img) {
      var chave = img.getAttribute('data-asset');
      var src = window.ASSETS[chave] || window.ASSETS[FALLBACK[chave]];
      if (src && img.src !== src) {
        img.onerror = function () {
          var reserva = window.ASSETS[FALLBACK[chave]];
          if (reserva && img.src !== reserva) img.src = reserva;
        };
        img.src = src;
      }
    });
  }
  aplicarFotos();
  document.addEventListener('DOMContentLoaded', aplicarFotos);

  /* Links de WhatsApp com mensagem personalizada (data-whatsapp) */
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' +
      encodeURIComponent(a.getAttribute('data-whatsapp'));
  });

  /* Header ganha fundo ao rolar */
  var header = document.getElementById('topo');
  function aoRolar() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* Menu mobile */
  var menu = document.getElementById('menuMobile');
  var abrir = document.getElementById('abrirMenu');
  var fechar = document.getElementById('fecharMenu');
  function alternarMenu(estado) {
    menu.classList.toggle('aberto', estado);
    menu.setAttribute('aria-hidden', String(!estado));
    abrir.setAttribute('aria-expanded', String(estado));
    document.body.style.overflow = estado ? 'hidden' : '';
  }
  abrir.addEventListener('click', function () { alternarMenu(true); });
  fechar.addEventListener('click', function () { alternarMenu(false); });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { alternarMenu(false); });
  });

  /* Reveal ao entrar na tela */
  var alvos = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    alvos.forEach(function (el, i) {
      el.style.setProperty('--i', i % 5);
      obs.observe(el);
    });
  } else {
    alvos.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* Galeria + lightbox (teclado, clique fora e swipe) */
  var itens = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbLegenda = document.getElementById('lbLegenda');
  var atual = 0;

  function mostrar(i) {
    atual = (i + itens.length) % itens.length;
    var img = itens[atual].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbLegenda.textContent = itens[atual].getAttribute('data-legenda') || '';
  }
  function abrirLb(i) {
    mostrar(i);
    lb.classList.add('aberto');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lbFechar').focus();
  }
  function fecharLb() {
    lb.classList.remove('aberto');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  itens.forEach(function (item, i) {
    item.addEventListener('click', function () { abrirLb(i); });
  });
  document.getElementById('lbFechar').addEventListener('click', fecharLb);
  document.getElementById('lbAnt').addEventListener('click', function () { mostrar(atual - 1); });
  document.getElementById('lbProx').addEventListener('click', function () { mostrar(atual + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) fecharLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('aberto')) return;
    if (e.key === 'Escape') fecharLb();
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  var toqueX = null;
  lb.addEventListener('touchstart', function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 48) mostrar(atual + (dx < 0 ? 1 : -1));
    toqueX = null;
  }, { passive: true });
})();
