const C = 2 * Math.PI * 128;
const prog = document.getElementById('prog');
prog.style.strokeDasharray = C;
let total = 25 * 60, resto = total, timer = null, ciclos = 0, modo = 25, audio = null;

const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
function pintar() {
  document.getElementById('tempo').textContent = fmt(resto);
  prog.style.strokeDashoffset = C * (1 - resto / total);
  document.title = (timer ? fmt(resto) + ' · ' : '') + 'Timer Pomodoro — João Victor';
}
function parar() { clearInterval(timer); timer = null; document.getElementById('play').textContent = 'Iniciar'; }
function definir(min) { parar(); modo = min; total = resto = min * 60; pintar(); }

document.getElementById('play').onclick = () => {
  if (timer) return parar();
  try { audio = audio || new AudioContext(); audio.resume(); } catch (e) {}
  if (resto <= 0) resto = total;
  document.getElementById('play').textContent = 'Pausar';
  timer = setInterval(() => {
    resto--;
    if (resto <= 0) {
      parar();
      if (modo === 25) { ciclos++; document.getElementById('ciclos').textContent = 'Ciclos de foco concluídos: ' + ciclos; }
      try { const o = audio.createOscillator(); o.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.4); } catch (e) {}
      resto = 0;
    }
    pintar();
  }, 1000);
  pintar();
};
document.getElementById('reset').onclick = () => definir(modo);
document.querySelectorAll('.modos button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.modos button').forEach(x => x.setAttribute('aria-pressed', x === b));
  definir(+b.dataset.min);
});
pintar();
