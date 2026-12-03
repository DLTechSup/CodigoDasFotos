// Utilidades, ícones e pequenos componentes de movimento usados no site inteiro.
import { html, useState, useEffect, useRef, Component } from './preact.js';
export * from './preact.js';

export const JA_TENHO = 'Já tenho as fotos';
export const MOTIVOS = ['Falta o escritório mandar as fotos', 'Não tenho fotos', 'Somente foto de capa', 'Foto de baixa qualidade', JA_TENHO];

// o valor gravado no banco continua o mesmo; só o texto mostrado muda
export const rotuloMotivo = m => m === 'Falta o escritório mandar as fotos' ? 'Faltam as fotos oficiais' : m === 'Somente foto de capa' ? 'Só tenho uma foto' : m;
export const uid = () => Math.random().toString(36).slice(2, 10);
export const cx = (...a) => a.filter(Boolean).join(' ');
export const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hojeTxt = () => new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
export const dia = t => t ? new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }) : '';
export const hora = t => t ? new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
export const diaHora = t => t ? `${dia(t)} às ${hora(t)}` : '';
export const ehHoje = t => !!t && new Date(t).toDateString() === new Date().toDateString();
export const diaLongo = t => {
  const d = new Date(t), h = new Date(), o = new Date(Date.now() - 864e5);
  if (d.toDateString() === h.toDateString()) return 'Hoje';
  if (d.toDateString() === o.toDateString()) return 'Ontem';
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
};
export const faltaFoto = i => !!i.motivoFoto && i.motivoFoto !== JA_TENHO;
export const chegouEm = i => i.enviadoEm || i.cadastradoEm || i.criado || 0;
// tem as fotos, mas o código não veio no mesmo dia: vira pendência
export const atrasada = i => i.status === 'pendente' && !faltaFoto(i) && !ehHoje(chegouEm(i));
export const temCod = i => !!(i.codigo || i.codigo2);
// texto dos códigos: o das cores comuns e, se houver, o do brilhante (dourado, prata, verniz)
export const codTxt = i => [i.codigo, i.codigo2 && `brilhante ${i.codigo2}`].filter(Boolean).join(' · ');
export const pendencia = i => atrasada(i) || (faltaFoto(i) && !temCod(i) && ['rascunho', 'pendente', 'naosei'].includes(i.status));
// tipo de pendência: 'fc' faltam fotos e código · 'c' tem fotos, falta só o código · 'f' tem código, faltam só as fotos
export const tipoPend = i => i.status === 'feito' ? '' : faltaFoto(i) ? (temCod(i) ? 'f' : 'fc') : atrasada(i) ? 'c' : '';
export const valorTxt = i => (i.valores || []).filter(Boolean).map(v => /R\$/.test(v) ? v : 'R$ ' + v).join(' · ');
export const norm = s => (s || '').toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const bate = (i, q) => !q || norm([i.marca, i.ref, i.codigo, i.codigo2, i.nota, i.obs].join(' ')).includes(norm(q));

export const porMarca = lista => {
  const m = new Map();
  for (const i of lista) { const k = (i.marca || '—').toUpperCase(); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([marca, itens]) => ({ marca, itens }));
};

export async function copiar(txt) {
  try { await navigator.clipboard.writeText(txt); }
  catch { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
}

export function baixar(nome, conteudo, tipo = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// Lista colada: "Fotos iniciadas em dd/mm/aa", linhas de marca e linhas "ref — texto. Observação: x"
export function lerLista(txt) {
  let data = hojeTxt(), marca = '';
  const out = [];
  for (const bruta of (txt || '').split(/\r?\n/)) {
    const l = bruta.trim();
    if (!l) continue;
    const d = l.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/fotos?\s+(iniciadas|adicionadas)/i.test(l) && d) { data = `${d[1].padStart(2, '0')}/${d[2].padStart(2, '0')}/${d[3].slice(-2)}`; continue; }
    const r = l.match(/^([A-Za-z0-9][\w./-]*\d[\w./-]*)\s*(?:[—–-]\s*(.*))?$/);
    if (r) {
      const o = (r[2] || '').match(/observa[cç][aã]o:\s*(.+)$/i);
      out.push({ marca: marca || '—', ref: r[1], nota: o ? o[1].trim() : '', data });
    } else marca = l.replace(/[:：]\s*$/, '').toUpperCase();
  }
  return out;
}

/* ---------- Ícones (traço único, 20px) ---------- */
const P = {
  caixa: 'M3 7.5 10 4l7 3.5v7L10 18l-7-3.5v-7Zm0 0L10 11l7-3.5M10 11v7',
  foto: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 14.5v-8Zm0 6 3.5-3 3 2.5 2.5-2 5 4M13 8.2h.01',
  relogio: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm0-11v4l2.5 2',
  check: 'm4.5 10.5 3.5 3.5 7.5-8',
  etiqueta: 'M3 4h6.2L17 11.8 11.8 17 4 9.2V4Zm3.6 3.6h.01',
  mais: 'M10 4v12M4 10h12',
  busca: 'M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.5-1.5L17 17',
  sino: 'M5.5 14V9a4.5 4.5 0 0 1 9 0v5l1.5 1.5h-12L5.5 14Zm3 3.2a1.6 1.6 0 0 0 3 0',
  copiar: 'M7 7V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5v7a1.5 1.5 0 0 1-1.5 1.5H13M4.5 7h7A1.5 1.5 0 0 1 13 8.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 15.5v-7A1.5 1.5 0 0 1 4.5 7Z',
  lapis: 'm4 16 .8-3.6L13.5 3.7a1.4 1.4 0 0 1 2 0l.8.8a1.4 1.4 0 0 1 0 2L7.6 15.2 4 16Z',
  lixo: 'M4 6h12M8 6V4h4v2m-6.5 0 .7 10h7.6l.7-10M8.5 9v4.5m3-4.5v4.5',
  lupa: 'M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.5-1.5L17 17M9 6.5v5M6.5 9h5',
  x: 'm5 5 10 10M15 5 5 15',
  seta: 'M4 10h12m-4.5-4.5L16 10l-4.5 4.5',
  voltar: 'M16 10H4m4.5-4.5L4 10l4.5 4.5',
  baixo: 'm5 8 5 5 5-5',
  engrenagem: 'M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm6.2-1.2 1.3 1-1.5 2.6-1.6-.6a6 6 0 0 1-1.6.9L12.5 17h-3l-.3-1.8a6 6 0 0 1-1.6-.9l-1.6.6L4.5 12.3l1.3-1a6 6 0 0 1 0-1.9l-1.3-1L6 5.8l1.6.6a6 6 0 0 1 1.6-.9L9.5 3.7h3l.3 1.8a6 6 0 0 1 1.6.9l1.6-.6 1.5 2.6-1.3 1a6 6 0 0 1 0 1.9Z',
  sair: 'M8 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8m4.5-9.5L16 10l-3.5 3.5M16 10H8',
  imprimir: 'M6 7V3.5h8V7M6 14H4.5A1.5 1.5 0 0 1 3 12.5v-4A1.5 1.5 0 0 1 4.5 7h11A1.5 1.5 0 0 1 17 8.5v4a1.5 1.5 0 0 1-1.5 1.5H14m-8-2.5h8v5H6v-5Z',
  baixar: 'M10 3.5v9m-3.5-3.5L10 12.5 13.5 9M4 15.5h12',
  lista: 'M7 5.5h10M7 10h10M7 14.5h10M3.5 5.5h.01M3.5 10h.01M3.5 14.5h.01',
  grade: 'M3.5 3.5h5.5v5.5H3.5V3.5Zm7.5 0h5.5v5.5H11V3.5ZM3.5 11h5.5v5.5H3.5V11Zm7.5 0h5.5v5.5H11V11Z',
  sol: 'M10 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM10 2.5v1.8m0 11.4v1.8M2.5 10h1.8m11.4 0h1.8M4.7 4.7 6 6m8 8 1.3 1.3m0-10.6L14 6m-8 8-1.3 1.3',
  lua: 'M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3Z',
  loja: 'M3.5 8.5 5 4h10l1.5 4.5M3.5 8.5v8h13v-8M3.5 8.5a2.2 2.2 0 0 0 4.3 0 2.2 2.2 0 0 0 4.4 0 2.2 2.2 0 0 0 4.3 0M8 16.5v-4h4v4',
  mesa: 'M3 6.5h14v6.5H3V6.5Zm2 6.5v3.5m10-3.5v3.5M7 9.8h6',
  enviar: 'm3.5 10 13-6-4.5 13-2.8-5.2L3.5 10Zm5.7 1.8L16.5 4',
  duvida: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm-2-8.6a2.1 2.1 0 1 1 3 1.9c-.7.4-1 .8-1 1.5m0 2.2h.01',
  desfazer: 'M7.5 4 4 7.5 7.5 11M4 7.5h7.5a4.5 4.5 0 0 1 0 9H8',
  alerta: 'M10 3.5 17.5 16h-15L10 3.5Zm0 5v3.5m0 2.2h.01',
  som: 'M4 8v4h2.5L10 15V5L6.5 8H4Zm9-.5a3.5 3.5 0 0 1 0 5m1.8-7a6.5 6.5 0 0 1 0 9',
  wifi: 'M3 8.5a10 10 0 0 1 14 0M5.5 11.2a6.4 6.4 0 0 1 9 0M8 13.8a2.9 2.9 0 0 1 4 0M10 16.2h.01',
  usuario: 'M10 10a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 10 10Zm-6 6.5c.6-2.7 3-4.2 6-4.2s5.4 1.5 6 4.2',
  historico: 'M4 10a6 6 0 1 1 1.8 4.3M4 15v-3h3m3-5v3.2l2 1.3',
  teclado: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 13.5v-7Zm3 2h.01M9 8.5h.01m2.99 0h.01M14.5 8.5h.01M6 12h8'
};
export const Ico = ({ n, s = 18, w = 1.6 }) => html`<svg class="ico" width=${s} height=${s} viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width=${w} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n] || P.caixa}/></svg>`;

/* ---------- Número que rola dígito a dígito ---------- */
export function Rola({ v }) {
  const txt = String(v);
  return html`<span class="rola" role="img" aria-label=${txt}>${txt.split('').map((c, k) => /\d/.test(c)
    ? html`<span class="rola-col" key=${txt.length - k}><span class="rola-fita" style=${`transform:translateY(-${+c * 10}%)`}>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => html`<span>${d}</span>`)}</span></span>`
    : html`<span key=${'s' + k}>${c}</span>`)}</span>`;
}

/* ---------- Texto que entra letra por letra ---------- */
export const Letras = ({ t, atraso = 0, passo = 28 }) => html`<span class="letras" aria-label=${t}>${t.split(' ').map((pal, pi, arr) => {
  const antes = arr.slice(0, pi).join(' ').length + (pi ? 1 : 0);
  return html`<span class="letras-pal" aria-hidden="true">${pal.split('').map((c, k) => html`<span style=${`animation-delay:${atraso + (antes + k) * passo}ms`}>${c}</span>`)}</span>${pi < arr.length - 1 ? ' ' : ''}`;
})}</span>`;

/* ---------- Inclinação 3D que acompanha o ponteiro ---------- */
export function useInclina(forca = 7) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || semMovimento() || matchMedia('(hover: none)').matches) return;
    let raf = 0;
    const mover = e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', (-y * forca).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * forca).toFixed(2) + 'deg');
        el.style.setProperty('--bx', ((x + .5) * 100).toFixed(1) + '%');
        el.style.setProperty('--by', ((y + .5) * 100).toFixed(1) + '%');
      });
    };
    const sair = () => { cancelAnimationFrame(raf); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    el.addEventListener('pointermove', mover); el.addEventListener('pointerleave', sair);
    return () => { el.removeEventListener('pointermove', mover); el.removeEventListener('pointerleave', sair); };
  }, [ref.current]);
  return ref;
}

/* ---------- Efeitos globais: botão magnético, brilho que segue o ponteiro, onda no clique ---------- */
export function ligarEfeitos() {
  if (semMovimento()) return;
  let ima = null;
  document.addEventListener('pointermove', e => {
    const b = e.target.closest?.('[data-ima]');
    if (ima && ima !== b) { ima.style.transform = ''; ima = null; }
    if (b && !b.disabled) {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px)`;
      ima = b;
    }
    const g = e.target.closest?.('[data-brilho]');
    if (g) { const r = g.getBoundingClientRect(); g.style.setProperty('--mx', e.clientX - r.left + 'px'); g.style.setProperty('--my', e.clientY - r.top + 'px'); }
  }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest?.('.bt, .aba, .porta');
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect(), o = document.createElement('span');
    o.className = 'onda';
    o.style.left = e.clientX - r.left + 'px'; o.style.top = e.clientY - r.top + 'px';
    b.append(o); setTimeout(() => o.remove(), 650);
  }, { passive: true });
}

/* ---------- Troca de tela com View Transitions (quando o navegador tem) ---------- */
const emQuadro = (() => { try { return window.self !== window.top; } catch { return true; } })();
export const podeTransicao = () => !!document.startViewTransition && !emQuadro && !semMovimento();
// A troca de tela usa só a animação de entrada da própria tela (mais leve e estável em qualquer navegador).
export function transicao(fn) {
  return fn();
  // eslint-disable-next-line no-unreachable
  if (!podeTransicao()) return fn();
  const t = document.startViewTransition(() => { fn(); return new Promise(r => setTimeout(r, 30)); });
  for (const p of [t.ready, t.finished, t.updateCallbackDone]) p && p.catch(() => {});
}

/* ---------- Papel picado quando zera a fila ---------- */
export function festa() {
  if (semMovimento()) return;
  const c = document.createElement('canvas');
  c.className = 'festa'; c.width = innerWidth; c.height = innerHeight;
  document.body.append(c);
  const g = c.getContext('2d'), cores = ['#2140ff', '#ffd23f', '#ff6a1a', '#12b886', '#14161c'];
  const ps = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 160, y: innerHeight * .62,
    vx: (Math.random() - .5) * 17, vy: -9 - Math.random() * 13, r: Math.random() * 6.3, vr: (Math.random() - .5) * .4,
    w: 6 + Math.random() * 9, h: 3 + Math.random() * 5, c: cores[Math.random() * cores.length | 0]
  }));
  let t = 0;
  (function quadro() {
    g.clearRect(0, 0, c.width, c.height);
    for (const p of ps) {
      p.vy += .42; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - t / 130);
      g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
    }
    if (++t < 130) requestAnimationFrame(quadro); else c.remove();
  })();
}

/* ---------- Som curto de aviso ---------- */
let ac;
export function bip(tom = 880) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(tom, ac.currentTime); o.frequency.exponentialRampToValueAtTime(tom * 1.5, ac.currentTime + .09);
    g.gain.setValueAtTime(.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(.16, ac.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .32);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .34);
  } catch { /* navegador sem áudio liberado */ }
}
export function notificar(titulo, corpo) {
  try { if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.hidden) new Notification(titulo, { body: corpo }); } catch { /* sem suporte */ }
}

/* ---------- Preferências guardadas no navegador ---------- */
export const pref = {
  ler(k, d) { try { const v = localStorage.getItem('cf-' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  gravar(k, v) { try { localStorage.setItem('cf-' + k, JSON.stringify(v)); } catch { /* cheio */ } }
};

/* ---------- Se uma tela falhar, mostra o motivo em vez de ficar em branco ---------- */
export class Protecao extends Component {
  constructor() { super(); this.state = { erro: null }; }
  componentDidCatch(erro) { this.setState({ erro }); console.error(erro); }
  render(props, { erro }) {
    if (!erro) return props.children;
    return html`<div class="vazio" role="alert"><div class="vazio-ico"><${Ico} n="alerta" s=${26}/></div><h3>Esta tela não abriu</h3>
      <p>${String((erro && erro.message) || erro).slice(0, 180)}</p>
      <button class="bt bt-cheio" onClick=${() => this.setState({ erro: null })}>Tentar de novo</button>
      <button class="bt bt-liso" onClick=${() => location.reload()}>Recarregar a página</button></div>`;
  }
}

/* ---------- Peças de interface repetidas ---------- */
export const Vazio = ({ icone = 'check', titulo, texto, children }) => html`
  <div class="vazio"><div class="vazio-ico"><${Ico} n=${icone} s=${26}/></div><h3>${titulo}</h3>${texto && html`<p>${texto}</p>`}${children}</div>`;

export function Foto({ src, alt = '', classe = '', onClick }) {
  const [ok, setOk] = useState(false);
  if (!src) return html`<div class=${cx('foto foto-vazia', classe)} onClick=${onClick}><${Ico} n="foto" s=${22}/></div>`;
  return html`<div class=${cx('foto', ok && 'foto-ok', classe)} onClick=${onClick}><img src=${src} alt=${alt} loading="lazy" draggable=${false} onLoad=${() => setOk(true)} onError=${() => setOk(true)}/></div>`;
}

export const Selo = ({ tom = 'neutro', children }) => html`<span class=${'selo selo-' + tom}>${children}</span>`;

export function Etiqueta({ item, codigo, onCopiar, grande, brilho }) {
  const [ok, setOk] = useState(false);
  if (item) return html`<span class="etqs">${item.codigo && html`<${Etiqueta} codigo=${item.codigo} grande=${grande} onCopiar=${onCopiar}/>`}${item.codigo2 && html`<span class="etq-brilho"><small>brilhante</small><${Etiqueta} codigo=${item.codigo2} grande=${grande} brilho onCopiar=${onCopiar}/></span>`}</span>`;
  return html`<button type="button" class=${cx('etiqueta', grande && 'etiqueta-g', brilho && 'etiqueta-brilho', ok && 'etiqueta-ok')} title="Copiar código"
    onClick=${async e => { e.stopPropagation(); await copiar(codigo); setOk(true); setTimeout(() => setOk(false), 1100); onCopiar && onCopiar(); }}>
    <span class="etiqueta-furo"></span><span class="etiqueta-txt">${ok ? 'Copiado' : codigo}</span></button>`;
}
