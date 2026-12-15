/* Formulário de orçamento -> mensagem pronta no WhatsApp da Carla.
   Nada é enviado sem a pessoa confirmar no WhatsApp. */
(function () {
  'use strict';
  var WHATSAPP = '5521991919607'; // Carla
  var form = document.getElementById('formOrcamento');
  if (!form) return;

  /* Data mínima = hoje */
  var campoData = form.elements.data;
  if (campoData) campoData.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = form.elements.nome.value.trim();
    if (!nome) { form.elements.nome.focus(); return; }

    var linhas = [
      'Olá! Meu nome é ' + nome + ' e vi o site da Chácara Engenho do Mato.',
      'Gostaria de um orçamento para: ' + form.elements.tipo.value + '.'
    ];
    if (campoData && campoData.value) {
      var p = campoData.value.split('-');
      linhas.push('Data pretendida: ' + p[2] + '/' + p[1] + '/' + p[0] + '.');
    }
    var convidados = form.elements.convidados.value.trim();
    if (convidados) linhas.push('Número de convidados: ' + convidados + '.');
    var mensagem = form.elements.mensagem.value.trim();
    if (mensagem) linhas.push('Mensagem: ' + mensagem);
    linhas.push('Podem me passar disponibilidade e valores? Obrigado(a)!');

    window.open('https://wa.me/' + WHATSAPP + '?text=' +
      encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
  });
})();
