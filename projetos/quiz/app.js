'use strict';

const PERGUNTAS = [
  { p: 'Qual tag HTML deixa o conteúdo principal da página mais fácil de achar para leitores de tela?',
    o: ['<div id="main">', '<main>', '<section>', '<body>'], c: 1,
    e: '<main> marca o conteúdo principal, e leitores de tela conseguem pular direto para ele.' },
  { p: 'Em CSS, qual propriedade transforma um elemento em um contêiner flexível?',
    o: ['position: flex', 'flex: 1', 'display: flex', 'float: flex'], c: 2,
    e: 'display: flex ativa o Flexbox no contêiner. Os filhos passam a ser itens flexíveis.' },
  { p: 'Qual é a diferença entre let e const em JavaScript?',
    o: ['const não pode ser reatribuída', 'let não tem escopo de bloco', 'const só aceita números', 'Não há diferença'], c: 0,
    e: 'As duas têm escopo de bloco, mas uma variável const não pode receber outro valor depois de criada.' },
  { p: 'O que "===" verifica em JavaScript?',
    o: ['Só o valor', 'Só o tipo', 'Valor e tipo', 'Se a variável existe'], c: 2,
    e: '=== compara valor e tipo, sem conversão. Por isso 1 === "1" é false.' },
  { p: 'Qual unidade CSS é relativa ao tamanho da fonte do elemento raiz (html)?',
    o: ['em', 'rem', 'px', 'vh'], c: 1,
    e: 'rem usa a fonte do <html>. Já em usa a fonte do próprio elemento ou do pai.' },
  { p: 'Para que serve o atributo alt em uma imagem?',
    o: ['Dar um título ao passar o mouse', 'Descrever a imagem para quem não a vê', 'Definir o tamanho', 'Carregar mais rápido'], c: 1,
    e: 'O alt é lido por leitores de tela e aparece se a imagem não carregar. É essencial para acessibilidade.' },
  { p: 'Qual método adiciona um item ao final de um array?',
    o: ['shift()', 'unshift()', 'pop()', 'push()'], c: 3,
    e: 'push() adiciona no final. unshift() adiciona no começo, pop() e shift() removem.' },
  { p: 'O que uma media query como @media (max-width: 600px) faz?',
    o: ['Limita a largura do site a 600px', 'Aplica estilos só em telas de até 600px', 'Esconde o site em celulares', 'Carrega uma imagem menor'], c: 1,
    e: 'Os estilos dentro dela só valem quando a tela tem até 600px. É a base do design responsivo.' },
  { p: 'Por que usar textContent em vez de innerHTML para mostrar texto digitado pelo usuário?',
    o: ['É mais bonito', 'Evita que código malicioso seja executado (XSS)', 'Funciona em mais navegadores', 'Deixa o texto em negrito'], c: 1,
    e: 'textContent trata tudo como texto puro. innerHTML interpretaria HTML e poderia executar código de um atacante.' },
  { p: 'Qual comando Git envia seus commits para o GitHub?',
    o: ['git commit', 'git add', 'git push', 'git pull'], c: 2,
    e: 'git push envia os commits locais para o repositório remoto. git pull faz o caminho contrário.' }
];

let atual = 0;
let acertos = 0;
let ordem = [];

const $ = id => document.getElementById(id);

function embaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mostrarPergunta() {
  const q = ordem[atual];
  $('progresso').textContent = `Pergunta ${atual + 1} de ${ordem.length}`;
  $('placar').textContent = `Acertos: ${acertos}`;
  $('barra').style.width = (atual / ordem.length * 100) + '%';
  $('pergunta').textContent = q.p;
  $('explicacao').hidden = true;
  $('proxima').hidden = true;

  const box = $('opcoes');
  box.textContent = '';
  q.o.forEach((texto, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto; // textContent: as tags nas respostas aparecem como texto
    b.addEventListener('click', () => responder(i));
    box.appendChild(b);
  });
  box.querySelector('button').focus();
}

function responder(escolha) {
  const q = ordem[atual];
  const botoes = $('opcoes').querySelectorAll('button');
  botoes.forEach((b, i) => {
    b.disabled = true;
    if (i === q.c) b.classList.add('certa');
    else if (i === escolha) b.classList.add('errada');
  });
  if (escolha === q.c) acertos++;
  $('placar').textContent = `Acertos: ${acertos}`;
  $('explicacao').textContent = (escolha === q.c ? 'Certo! ' : 'Quase! ') + q.e;
  $('explicacao').hidden = false;
  $('proxima').textContent = atual + 1 < ordem.length ? 'Próxima pergunta' : 'Ver resultado';
  $('proxima').hidden = false;
  $('proxima').focus();
}

function fim() {
  $('tela-quiz').hidden = true;
  $('tela-fim').hidden = false;
  $('nota').textContent = `${acertos}/${ordem.length}`;
  const pct = acertos / ordem.length;
  $('mensagem').textContent = pct === 1 ? 'Perfeito! Você domina o front-end.'
    : pct >= 0.7 ? 'Mandou bem! Falta pouco para gabaritar.'
    : pct >= 0.4 ? 'Bom começo. Revise as explicações e tente de novo.'
    : 'Todo mundo começa de algum lugar. Bora tentar de novo?';
  $('reiniciar').focus();
}

function iniciar() {
  ordem = embaralhar(PERGUNTAS);
  atual = 0;
  acertos = 0;
  $('tela-fim').hidden = true;
  $('tela-quiz').hidden = false;
  mostrarPergunta();
}

$('proxima').addEventListener('click', () => {
  atual++;
  if (atual < ordem.length) mostrarPergunta(); else fim();
});
$('reiniciar').addEventListener('click', iniciar);

iniciar();
