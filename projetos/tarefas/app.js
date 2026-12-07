'use strict';

const KEY = 'tarefas-jv';
const MAX_TEXTO = 200;
const MAX_TAREFAS = 500;
const podeSalvar = () => !!(window.Consentimento && Consentimento.tem('funcionais'));

// Só lê dados salvos se a pessoa aceitou; valida tudo o que vem do armazenamento.
function carregar() {
  if (!podeSalvar()) return [];
  try {
    const dados = JSON.parse(localStorage.getItem(KEY));
    if (!Array.isArray(dados)) return [];
    return dados
      .filter(t => t && typeof t.texto === 'string' && typeof t.feita === 'boolean' && Number.isFinite(t.id))
      .slice(0, MAX_TAREFAS)
      .map(t => ({ id: t.id, texto: t.texto.slice(0, MAX_TEXTO), feita: t.feita }));
  } catch (e) {
    return [];
  }
}

let tarefas = carregar();
let filtro = 'todas';

function salvar() {
  if (!podeSalvar()) return; // sem consentimento, nada é gravado
  try { localStorage.setItem(KEY, JSON.stringify(tarefas)); } catch (e) {}
}

function atualizarAviso() {
  document.getElementById('aviso').hidden = podeSalvar();
}

function render() {
  const lista = document.getElementById('lista');
  lista.textContent = '';
  const vis = tarefas.filter(t => filtro === 'todas' || (filtro === 'feitas' ? t.feita : !t.feita));
  if (!vis.length) {
    const vazio = document.createElement('li');
    vazio.className = 'empty';
    vazio.textContent = 'Nada por aqui.';
    lista.appendChild(vazio);
  }
  vis.forEach(t => {
    const li = document.createElement('li');
    if (t.feita) li.classList.add('done');

    const caixa = document.createElement('input');
    caixa.type = 'checkbox';
    caixa.id = 't' + t.id;
    caixa.checked = t.feita;
    caixa.onchange = () => { t.feita = !t.feita; salvar(); render(); };

    const rotulo = document.createElement('label');
    rotulo.htmlFor = caixa.id;
    rotulo.textContent = t.texto; // textContent: nunca interpreta HTML digitado

    const apagar = document.createElement('button');
    apagar.className = 'del';
    apagar.type = 'button';
    apagar.setAttribute('aria-label', 'Apagar tarefa');
    apagar.textContent = '✕';
    apagar.onclick = () => { tarefas = tarefas.filter(x => x.id !== t.id); salvar(); render(); };

    li.append(caixa, rotulo, apagar);
    lista.appendChild(li);
  });
  const abertas = tarefas.filter(t => !t.feita).length;
  document.getElementById('cont').textContent = `${abertas} ${abertas === 1 ? 'tarefa aberta' : 'tarefas abertas'}`;
}

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const inp = document.getElementById('nova');
  const texto = inp.value.trim().slice(0, MAX_TEXTO);
  if (!texto || tarefas.length >= MAX_TAREFAS) return;
  tarefas.push({ id: Date.now(), texto, feita: false });
  inp.value = '';
  salvar(); render();
});

document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
  filtro = b.dataset.f;
  document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  render();
}));

document.getElementById('limpar').addEventListener('click', () => {
  tarefas = tarefas.filter(t => !t.feita);
  salvar(); render();
});

if (window.Consentimento) Consentimento.aoMudar(() => { salvar(); atualizarAviso(); });
atualizarAviso();
render();
