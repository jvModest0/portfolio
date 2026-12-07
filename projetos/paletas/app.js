const N = 5;
let cores = Array.from({ length: N }, () => ({ hex: '#000000', travada: false }));

function hslHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))).toString(16).padStart(2, '0');
  return ('#' + f(0) + f(8) + f(4)).toUpperCase();
}
function luz(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
function gerar() {
  const base = Math.random() * 360;
  const passo = 20 + Math.random() * 40;
  cores = cores.map((c, i) => c.travada ? c : {
    hex: hslHex((base + i * passo) % 360, 45 + Math.random() * 40, 30 + i * 12 + Math.random() * 6),
    travada: false
  });
  render();
}
function aviso(t) {
  const el = document.getElementById('toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(aviso.t); aviso.t = setTimeout(() => el.classList.remove('on'), 1400);
}
function render() {
  const p = document.getElementById('paleta');
  p.innerHTML = '';
  cores.forEach(c => {
    const d = document.createElement('div');
    d.className = 'cor';
    d.style.background = c.hex;
    d.style.color = luz(c.hex) > 0.55 ? '#111' : '#fff';
    d.innerHTML = `<span class="hex">${c.hex}</span><button class="copiar">Copiar</button><button class="travar">${c.travada ? '🔒 Travada' : 'Travar'}</button>`;
    d.querySelector('.copiar').onclick = () => {
      (navigator.clipboard ? navigator.clipboard.writeText(c.hex) : Promise.reject())
        .then(() => aviso(c.hex + ' copiado!'), () => aviso('Não foi possível copiar'));
    };
    d.querySelector('.travar').onclick = () => { c.travada = !c.travada; render(); };
    p.appendChild(d);
  });
}
document.getElementById('gerar').onclick = gerar;
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); gerar(); }
});
gerar();
