// Relatórios imprimíveis (abre em outra aba já pronta para imprimir ou salvar em PDF).
import { porMarca, dia, hora, faltaFoto, JA_TENHO, rotuloMotivo, temCod } from './lib.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mini = i => i.fotos && i.fotos[0] ? `<img class="mini" src="${esc(i.fotos[0])}">` : '<span class="mini sem-mini"></span>';
const cods = i => (i.codigo ? `<span class="cod">${esc(i.codigo)}</span>` : '') + (i.codigo2 ? ` <span class="cod cod2">brilhante ${esc(i.codigo2)}</span>` : '');
const ROT = { rascunho: 'Rascunho', pendente: 'Aguardando código', naosei: 'Código não encontrado', respondido: 'Código recebido', feito: 'No site' };
const CSS = `
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:13px/1.45 system-ui,"Segoe UI",Arial,sans-serif;color:#14161c;margin:0;padding:28px 32px}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #14161c;padding-bottom:10px;margin-bottom:18px}
h1{font-size:22px;margin:0;letter-spacing:-.02em}header p{margin:0;color:#5b6170;font-size:12px;text-align:right}
h2{font-size:13px;margin:20px 0 6px;padding:5px 9px;background:#14161c;color:#fff;display:inline-block;border-radius:4px;break-after:avoid}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:6px 8px;border-bottom:1px solid #dfe2e8;vertical-align:top}
th{font-size:11px;color:#5b6170;font-weight:600}tr{break-inside:avoid}.cod2{background:linear-gradient(110deg,#e9c46a,#fff3c4 45%,#d4a017)}.cod{font-weight:800;font-size:15px;background:#ffd23f;padding:1px 8px;border-radius:3px;display:inline-block}
.mini{width:54px;height:54px;object-fit:cover;border-radius:6px;display:block;background:#eef0f4;border:1px solid #dfe2e8}td.f{width:66px;padding-right:4px}td{vertical-align:middle}
.logo{font:italic 900 19px/1 'Arial Black',Arial,sans-serif;letter-spacing:-.03em;color:#111}.logo i{color:#e0161b}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;break-after:page}.grade:last-child{break-after:auto}
.item{border:1px solid #dfe2e8;border-radius:8px;overflow:hidden;break-inside:avoid}.item img,.item .sem{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#eef0f4}
.item div.t{padding:8px 10px}.item b{font-size:15px}.item small{display:block;color:#5b6170}
.botao{position:fixed;right:20px;top:16px;font:600 13px system-ui;padding:9px 16px;border:0;border-radius:99px;background:#2140ff;color:#fff;cursor:pointer}
@media screen{body{padding-top:70px}}@media print{.botao{display:none}body{padding:0}@page{margin:14mm}}`;

function abrir(titulo, sub, corpo) {
  const w = window.open('', '_blank');
  if (!w) return false;
  w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title><style>${CSS}</style></head><body>
    <button class="botao" onclick="print()">Imprimir ou salvar em PDF</button>
    <header><h1>${esc(titulo)}</h1><p><span class="logo"><b>Calçados</b> <i>24h</i></span><br>${esc(sub)} · gerado em ${dia(Date.now())} às ${hora(Date.now())}</p></header>${corpo}</body></html>`);
  w.document.close();
  return true;
}

export function listaPendentes(itens, filtro) {
  const corpo = porMarca(itens).map(g => `<h2>${esc(g.marca)} · ${g.itens.length}</h2><table><tr><th></th><th>Referência</th><th>Situação</th><th>Fotos</th><th>Código</th><th>Observação</th></tr>${g.itens.map(i =>
    `<tr><td class="f">${mini(i)}</td><td><b>${esc(i.ref)}</b></td><td>${ROT[i.status]}</td><td>${esc(rotuloMotivo(i.motivoFoto || JA_TENHO))}</td><td>${temCod(i) ? cods(i) : 'Falta código'}</td><td>${esc(i.nota || i.notaPainel || '')}</td></tr>`).join('')}</table>`).join('');
  return abrir('Lista de fotos pendentes', `${itens.length} referências${filtro ? ' · ' + filtro : ''}`, corpo || '<p>Nenhuma referência neste filtro.</p>');
}

export function relatorioCodigos(itens, titulo = 'Códigos preenchidos') {
  const corpo = porMarca(itens).map(g => `<h2>${esc(g.marca)} · ${g.itens.length}</h2><table><tr><th></th><th>Referência</th><th>Código</th><th>Código recebido</th><th>No site</th><th>Observação</th></tr>${g.itens.map(i =>
    `<tr><td class="f">${mini(i)}</td><td><b>${esc(i.ref)}</b></td><td>${cods(i) || '—'}</td><td>${dia(i.respondidoEm)}</td><td>${i.feitoEm ? dia(i.feitoEm) + ' ' + hora(i.feitoEm) : '—'}</td><td>${esc(i.obs || '')}</td></tr>`).join('')}</table>`).join('');
  return abrir(titulo, `${itens.length} referências`, corpo || '<p>Nada para listar.</p>');
}

export function catalogo(itens, titulo = 'Catálogo com fotos') {
  const cartoes = itens.map(i => `<div class="item">${i.fotos && i.fotos[0] ? `<img src="${esc(i.fotos[0])}">` : '<div class="sem"></div>'}<div class="t"><small>${esc(i.marca)}</small><b>${esc(i.ref)}</b> ${cods(i)}<small>${faltaFoto(i) ? esc(rotuloMotivo(i.motivoFoto)) : ROT[i.status]}</small></div></div>`);
  let corpo = '';
  for (let k = 0; k < cartoes.length; k += 12) corpo += `<div class="grade">${cartoes.slice(k, k + 12).join('')}</div>`;
  return abrir(titulo, `${itens.length} referências · 12 por página`, corpo || '<p>Nada para listar.</p>');
}
