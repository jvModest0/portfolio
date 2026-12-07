/*
 * Consentimento — guarda no navegador apenas o que a pessoa aceitar.
 *
 * Categorias:
 *  - essenciais : guarda só a escolha de privacidade (sempre ativo)
 *  - funcionais : salva as tarefas do projeto Lista de Tarefas
 *  - fontes     : carrega fontes do Google Fonts (o Google recebe o IP)
 *
 * Uso nas páginas:
 *   <script src=".../assets/consentimento.js" data-base="../../" defer></script>
 *   Consentimento.tem('funcionais')  -> true/false
 *   Consentimento.aoMudar(fn)        -> chamado quando a escolha muda
 *   Qualquer elemento com [data-abrir-privacidade] reabre as preferências.
 */
(function () {
  'use strict';

  var CHAVE = 'consentimento-jv';
  var VERSAO = 1; // aumente para pedir consentimento de novo se as categorias mudarem
  var DADOS_FUNCIONAIS = ['tarefas-jv'];
  var FONTES_URL = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap';

  var script = document.currentScript;
  var base = (script && script.getAttribute('data-base')) || './';

  function ler() {
    try {
      var c = JSON.parse(localStorage.getItem(CHAVE));
      if (c && c.v === VERSAO && typeof c.funcionais === 'boolean' && typeof c.fontes === 'boolean') return c;
    } catch (e) {}
    return null;
  }

  var atual = ler();
  var ouvintes = [];
  var painel = null;

  var api = {
    tem: function (categoria) { return !!(atual && atual[categoria] === true); },
    decidido: function () { return atual !== null; },
    aoMudar: function (fn) { if (typeof fn === 'function') ouvintes.push(fn); },
    abrir: function () { mostrar(true); }
  };
  Object.freeze(api);
  window.Consentimento = api;

  function aplicar() {
    if (api.tem('fontes') && !document.getElementById('fontes-externas')) {
      var link = document.createElement('link');
      link.id = 'fontes-externas';
      link.rel = 'stylesheet';
      link.href = FONTES_URL;
      link.referrerPolicy = 'no-referrer';
      document.head.appendChild(link);
    }
    if (!api.tem('funcionais')) {
      DADOS_FUNCIONAIS.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    }
  }

  function salvar(funcionais, fontes) {
    var antes = atual;
    atual = { v: VERSAO, funcionais: !!funcionais, fontes: !!fontes, data: new Date().toISOString() };
    try { localStorage.setItem(CHAVE, JSON.stringify(atual)); } catch (e) {}
    aplicar();
    ouvintes.forEach(function (fn) { try { fn(atual); } catch (e) {} });
    fechar();
    // Fontes já carregadas não podem ser descarregadas: recarrega a página.
    if (antes && antes.fontes && !atual.fontes) location.reload();
  }

  function fechar() {
    if (painel) { painel.remove(); painel = null; }
  }

  function mostrar(detalhes) {
    fechar();
    painel = document.createElement('div');
    painel.className = 'cj-painel';
    painel.setAttribute('role', 'dialog');
    painel.setAttribute('aria-labelledby', 'cj-titulo');
    painel.setAttribute('aria-describedby', 'cj-texto');
    painel.innerHTML =
      '<h2 id="cj-titulo">Sua privacidade</h2>' +
      '<p id="cj-texto">Este site não usa rastreadores, anúncios nem cookies de terceiros. ' +
      'Só guardamos no seu navegador o que você aceitar. <a href="' + base + 'privacidade.html">Política de privacidade</a></p>' +
      '<div class="cj-opcoes"' + (detalhes ? '' : ' hidden') + '>' +
        '<label><input type="checkbox" checked disabled><span><strong>Essenciais</strong> Guardam só a sua escolha sobre privacidade. Sempre ativos.</span></label>' +
        '<label><input type="checkbox" id="cj-funcionais"><span><strong>Funcionais</strong> Salvam suas tarefas da Lista de Tarefas neste navegador.</span></label>' +
        '<label><input type="checkbox" id="cj-fontes"><span><strong>Fontes externas</strong> Carregam fontes do Google Fonts. O Google recebe seu endereço IP.</span></label>' +
      '</div>' +
      '<div class="cj-botoes">' +
        '<button type="button" class="cj-sec" data-a="recusar">Recusar opcionais</button>' +
        '<button type="button" class="cj-sec" data-a="personalizar"' + (detalhes ? ' hidden' : '') + '>Personalizar</button>' +
        '<button type="button" class="cj-sec" data-a="salvar"' + (detalhes ? '' : ' hidden') + '>Salvar escolhas</button>' +
        '<button type="button" class="cj-pri" data-a="aceitar">Aceitar tudo</button>' +
      '</div>';
    document.body.appendChild(painel);

    var cFunc = painel.querySelector('#cj-funcionais');
    var cFont = painel.querySelector('#cj-fontes');
    cFunc.checked = api.tem('funcionais');
    cFont.checked = api.tem('fontes');

    painel.addEventListener('click', function (e) {
      var botao = e.target.closest('button');
      if (!botao) return;
      var acao = botao.getAttribute('data-a');
      if (acao === 'aceitar') salvar(true, true);
      else if (acao === 'recusar') salvar(false, false);
      else if (acao === 'salvar') salvar(cFunc.checked, cFont.checked);
      else if (acao === 'personalizar') { mostrar(true); var c = painel.querySelector('#cj-funcionais'); if (c) c.focus(); }
    });
    painel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && atual) fechar();
    });
    if (detalhes) painel.querySelector('#cj-funcionais').focus();
  }

  function iniciar() {
    aplicar();
    if (!atual) mostrar(false);
    document.querySelectorAll('[data-abrir-privacidade]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); mostrar(true); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
