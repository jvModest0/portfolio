/*
 * Página 404 inteligente: tenta descobrir para onde a pessoa queria ir
 * (endereço com letras maiúsculas, asteriscos, ponto final, barra a mais etc.)
 * e redireciona sozinha. Se não achar, leva para a página inicial.
 */
(function () {
  'use strict';
  var BASE = '/portfolio/';
  var ROTAS = {
    '': '',
    'index.html': '',
    'privacidade': 'privacidade.html',
    'privacidade.html': 'privacidade.html',
    'projetos': '#projetos',
    'projetos/tarefas': 'projetos/tarefas/',
    'projetos/pomodoro': 'projetos/pomodoro/',
    'projetos/paletas': 'projetos/paletas/',
    'projetos/quiz': 'projetos/quiz/',
    'tarefas': 'projetos/tarefas/',
    'pomodoro': 'projetos/pomodoro/',
    'paletas': 'projetos/paletas/',
    'quiz': 'projetos/quiz/'
  };

  var caminho = location.pathname;
  try { caminho = decodeURIComponent(caminho); } catch (e) {}
  caminho = caminho.toLowerCase();

  var i = caminho.indexOf('/portfolio');
  var resto = i >= 0 ? caminho.slice(i + '/portfolio'.length) : caminho;

  // remove sujeira comum de links copiados: * ) ] . , ; : ! ? aspas e espaços
  resto = resto
    .replace(/[\s*()\[\]{}<>"'`]+/g, '')
    .replace(/[.,;:!?]+$/, '')
    .replace(/[.,;:!?]+\//g, '/')
    .replace(/(^|\/)index\.html$/, '/')
    .replace(/\/+/g, '/')
    .replace(/^\/|\/$/g, '');

  var destino = Object.prototype.hasOwnProperty.call(ROTAS, resto) ? ROTAS[resto] : null;

  // procura a rota conhecida mais longa que começa o caminho (ex.: projetos/quiz/qualquer-coisa)
  if (destino === null) {
    var melhor = '';
    Object.keys(ROTAS).forEach(function (r) {
      if (r && (resto === r || resto.indexOf(r + '/') === 0) && r.length > melhor.length) melhor = r;
    });
    destino = melhor ? ROTAS[melhor] : '';
  }

  var alvo = BASE + destino.split('#')[0];
  if (alvo === location.pathname && !destino.includes('#')) return; // evita ficar em loop
  location.replace(location.origin + BASE + destino + (destino.includes('#') ? '' : location.hash));
})();
