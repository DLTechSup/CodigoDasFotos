// Dados fictícios para ?demo=1. As "fotos" são desenhos gerados aqui mesmo; nada é salvo.
const FUNDOS = [['#f3efe6', '#d9d2c3'], ['#e6eef7', '#c5d3e6'], ['#f6e9e4', '#e3c9c0'], ['#e9f2ea', '#c7dccb'], ['#efeaf6', '#d2c8e4'], ['#f7f1dc', '#e6d9a8']];
const FORMAS = {
  tenis: c => `<path d="M58 196c0-38 26-58 58-64l52-50c20-12 46-4 54 14l28 46c42 20 96 24 102 54v14H58z" fill="${c[0]}"/><path d="M168 82c20-12 46-4 54 14l28 46c-34 4-70-10-100-42z" fill="${c[1]}"/><path d="M150 112l34 30M168 96l34 30M186 84l30 28" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="50" y="206" width="308" height="26" rx="13" fill="#fff"/><rect x="50" y="222" width="308" height="10" rx="5" fill="${c[2]}"/>`,
  bota: c => `<path d="M128 52h86l6 98c46 14 116 20 122 52v14H118z" fill="${c[0]}"/><path d="M128 52h86l2 30h-86z" fill="${c[1]}"/><path d="M220 150c46 14 116 20 122 52H250c-20-12-30-30-30-52z" fill="${c[1]}" opacity=".55"/><rect x="110" y="212" width="238" height="24" rx="8" fill="${c[2]}"/><rect x="110" y="212" width="52" height="38" rx="6" fill="${c[2]}"/>`,
  salto: c => `<path d="M70 150c34-10 70 0 96 26l92 26c40 8 82 4 90 22l-4 10H206c-44 0-70-34-110-34l-26 4z" fill="${c[0]}"/><path d="M70 150l8 96h18l18-74z" fill="${c[2]}"/><path d="M258 202c40 8 82 4 90 22l-4 10h-74z" fill="${c[1]}"/><path d="M84 152c20 24 50 30 82 24" fill="none" stroke="${c[1]}" stroke-width="9" stroke-linecap="round"/>`,
  sandalia: c => `<rect x="56" y="204" width="296" height="22" rx="11" fill="${c[2]}"/><path d="M96 204c10-50 60-70 110-52l-10 52z" fill="${c[0]}"/><path d="M230 204c8-26 40-38 76-30l14 30z" fill="${c[1]}"/><path d="M196 152c30 6 56 22 70 52" fill="none" stroke="${c[0]}" stroke-width="10" stroke-linecap="round"/>`,
  mocassim: c => `<path d="M54 190c2-30 40-44 86-44l64-18c34 4 60 24 78 44 34 2 70 8 70 34v10H54z" fill="${c[0]}"/><path d="M140 146l64-18c20 2 38 12 52 24-36 14-80 14-116-6z" fill="${c[1]}"/><rect x="50" y="210" width="306" height="18" rx="9" fill="${c[2]}"/>`
};
const CORES = [['#1f2a44', '#3d5a99', '#11151f'], ['#c2410c', '#fdba74', '#431407'], ['#f5f5f4', '#d6d3d1', '#292524'], ['#7c2d12', '#b45309', '#1c1917'], ['#be185d', '#f9a8d4', '#500724'], ['#166534', '#86efac', '#052e16'], ['#111827', '#6b7280', '#030712'], ['#a16207', '#fde68a', '#422006'], ['#1d4ed8', '#93c5fd', '#172554'], ['#9f1239', '#fecdd3', '#4c0519']];

function desenho(forma, cor, fundo, vira) {
  const f = FUNDOS[fundo % FUNDOS.length], c = CORES[cor % CORES.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320"><defs><radialGradient id="g" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/></radialGradient></defs><rect width="400" height="320" fill="url(#g)"/><ellipse cx="204" cy="252" rx="150" ry="13" fill="#000" opacity=".13"/><g transform="${vira ? 'translate(400 14) scale(-1 1)' : 'translate(0 14)'}">${FORMAS[forma](c)}</g></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export function dadosDemo() {
  const agora = Date.now(), H = 36e5, D = 864e5;
  let n = 0;
  const data = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
  const item = (marca, ref, forma, o = {}) => {
    n++;
    const qt = o.semFoto ? 0 : (o.fotos || 1 + n % 3), criado = agora - (o.ha || 3) * H;
    return {
      id: 'demo' + n, marca, ref, status: 'pendente', origem: o.lista ? 'lista' : 'avulso', nota: '', notaPainel: '', obs: '', codigo: '', motivoFoto: '', visto: true,
      valores: [(79.9 + (n * 17) % 160).toFixed(2).replace('.', ',')], data: data(criado), cadastradoEm: criado, criado, enviadoEm: criado + 5 * 6e4,
      fotos: Array.from({ length: qt }, (_, k) => desenho(forma, n + k * 3, n + k, k % 2 === 1)), ...o.d
    };
  };
  const cod = k => String(48210 + k * 37);
  return [
    item('MODARE', '7232.102', 'tenis', { ha: .4 }),
    item('MODARE', '7178.129', 'mocassim', { ha: .5, d: { nota: 'cor caramelo' } }),
    item('MODARE', '7363.205', 'sandalia', { ha: 2 }),
    item('BEIRA RIO', '8575.106', 'salto', { ha: 1 }),
    item('BEIRA RIO', '4259.303', 'bota', { ha: 2.5, d: { nota: 'conferir se é a preta fosca ou a verniz' } }),
    item('VIZZANO', '1184.1101', 'salto', { ha: 3 }),
    item('VIZZANO', '6459.108', 'sandalia', { ha: 3.2 }),
    item('MOLEKINHA', '2562.300', 'tenis', { ha: 4 }),
    item('MOLEKINHA', '2157.501', 'sandalia', { ha: 4.2 }),
    item('ACTVITTA', '4802.208', 'tenis', { ha: 5 }),
    item('MOLECA', '5667.320', 'tenis', { ha: 1, d: { status: 'rascunho', enviadoEm: null } }),
    item('MOLECA', '5770.111', 'bota', { ha: 1, d: { status: 'rascunho', enviadoEm: null } }),
    item('VIA MARTE', '25-1302', 'bota', { ha: 30 }),
    item('VIA MARTE', '25-1410', 'tenis', { ha: 54, d: { nota: 'confirmar se é o modelo novo' } }),
    item('VIZZANO', '1384.103', 'salto', { ha: 6, semFoto: true, d: { motivoFoto: 'Falta o escritório mandar as fotos' } }),
    item('BEIRA RIO', '4307.100', 'mocassim', { ha: 7, fotos: 1, d: { motivoFoto: 'Somente foto de capa', status: 'respondido', codigo: cod(1), respondidoEm: agora - 5 * H, fotosEnviadas: true } }),
    item('MODARE', '7381.200', 'tenis', { ha: 9, fotos: 1, d: { motivoFoto: 'Foto de baixa qualidade', status: 'respondido', codigo: cod(2), respondidoEm: agora - 6 * H } }),
    item('MOLEKINHA', '2716.105', 'sandalia', { ha: 26, semFoto: true, d: { motivoFoto: 'Não tenho fotos', conferidoNaoRecebido: true } }),
    item('MODARE', '7357.105', 'sandalia', { ha: 8, d: { status: 'respondido', codigo: cod(3), respondidoEm: agora - 1 * H, visto: false } }),
    item('MODARE', '7190.100', 'mocassim', { ha: 8, d: { status: 'respondido', codigo: cod(4), codigo2: '48362', respondidoEm: agora - 1.1 * H, visto: false, obs: 'as fotos da cor nude estão na pasta 2' } }),
    item('BEIRA RIO', '4281.201', 'salto', { ha: 10, d: { status: 'respondido', codigo: cod(5), respondidoEm: agora - 3 * H } }),
    item('ACTVITTA', '4202.404', 'tenis', { ha: 11, d: { status: 'respondido', codigo: cod(6), respondidoEm: agora - 4 * H } }),
    item('VIA MARTE', '24-5402', 'tenis', { ha: 30, d: { status: 'respondido', codigo: cod(7), respondidoEm: agora - 26 * H, enviadoSite: true } }),
    item('VIZZANO', '3068.111', 'bota', { ha: 12, d: { status: 'feito', codigo: cod(8), respondidoEm: agora - 6 * H, feitoEm: agora - 2 * H, enviadoSite: true, enviadoAtacado: true } }),
    item('MOLECA', '5296.262', 'tenis', { ha: 12, d: { status: 'feito', codigo: cod(9), respondidoEm: agora - 6 * H, feitoEm: agora - 1.5 * H, enviadoSite: true, enviadoAtacado: true } }),
    item('MODARE', '7016.490', 'mocassim', { ha: 13, d: { status: 'feito', codigo: cod(10), respondidoEm: agora - 7 * H, feitoEm: agora - .6 * H, enviadoSite: true, enviadoAtacado: true } }),
    ...[['BEIRA RIO', '4076.859', 'salto'], ['BEIRA RIO', '9076.103', 'bota'], ['MODARE', '7325.109', 'sandalia'], ['VIZZANO', '6291.855', 'sandalia'], ['MOLEKINHA', '2147.329', 'tenis'], ['ACTVITTA', '4806.203', 'tenis'], ['VIA MARTE', '23-3903', 'mocassim'], ['MOLECA', '5738.107', 'bota'], ['VIZZANO', '1339.403', 'salto'], ['MODARE', '7372.101', 'tenis']]
      .map(([m, r, f], k) => {
        const ha = 30 + k * 19;
        return item(m, r, f, { ha, lista: k % 3 !== 0, d: { status: 'feito', codigo: cod(20 + k), respondidoEm: agora - ha * H + 4 * H, feitoEm: agora - ha * H + 9 * H, enviadoSite: true, enviadoAtacado: true, data: data(agora - Math.ceil(ha / 24) * D) } });
      })
  ];
}
