// Meu painel: a loja cadastra, acompanha os códigos e publica no site. Exige login.
import { html, useState, useEffect, useRef, useMemo, Ico, Rola, Foto, Selo, Etiqueta, Vazio, Letras, cx, pref, porMarca, bate, faltaFoto, atrasada, pendencia, tipoPend, chegouEm, valorTxt, dia, hora, diaHora, diaLongo, ehHoje, copiar, baixar, lerLista, MOTIVOS, JA_TENHO, hojeTxt, rotuloMotivo, temCod, codTxt } from './lib.js';
import { store, useStore } from './store.js';
import { ui } from './ui.js';
import { Carrossel, ResumoPend } from './escritorio.js';
import { listaPendentes, relatorioCodigos, catalogo } from './imprimir.js';

const ROT = { rascunho: 'Rascunho', pendente: 'Aguardando código', naosei: 'Código não encontrado' };
const TOM = { rascunho: 'neutro', pendente: 'azul', naosei: 'alerta' };
const popup = ok => { if (!ok) ui.aviso('O navegador bloqueou a nova aba. Libere os pop-ups deste site para gerar o relatório.', 'erro'); };

/* ---------- Ações que se repetem ---------- */
function concluir(i, extra = {}) {
  const antes = { status: i.status, feitoEm: i.feitoEm || null, enviadoSite: !!i.enviadoSite, enviadoAtacado: !!i.enviadoAtacado, visto: i.visto };
  store.mudar(i.id, { status: 'feito', feitoEm: Date.now(), visto: true, ...extra });
  ui.aviso(`${i.marca} ${i.ref} foi para o histórico`, 'ok', { rotulo: 'Desfazer', fn: () => store.mudar(i.id, antes) });
}
async function marcarSite(i, ligado) {
  if (!ligado) return store.mudar(i.id, { enviadoSite: false });
  if (i.enviadoAtacado) return concluir(i, { enviadoSite: true });
  const r = await ui.perguntar({ titulo: 'Foi para o Atacado também?', texto: `${i.marca} · ${i.ref} — marcado como enviado ao site.`, confirmar: 'Sim, os dois', extra: { rotulo: 'Ainda não', valor: 'nao' } });
  if (r === true) concluir(i, { enviadoSite: true, enviadoAtacado: true });
  else if (r === 'nao') { store.mudar(i.id, { enviadoSite: true, visto: true }); ui.aviso('Lembrete criado: falta enviar ao Atacado.', 'info'); }
}
function marcarAtacado(i, ligado) {
  if (ligado) return concluir(i, { enviadoSite: true, enviadoAtacado: true });
  store.mudar(i.id, { enviadoAtacado: false });
}
async function excluir(itens, texto) {
  if (!itens.length) return false;
  const um = itens.length === 1;
  if (!await ui.perguntar({ titulo: um ? `Excluir ${itens[0].marca} ${itens[0].ref}?` : `Excluir ${itens.length} referências?`, texto: texto || 'Isso apaga o cadastro e não pode ser desfeito.', confirmar: 'Excluir', perigo: true })) return false;
  store.apagar(itens.map(i => i.id)); ui.aviso(um ? 'Referência excluída' : `${itens.length} referências excluídas`); return true;
}
async function editar(i) {
  const r = await ui.perguntar({ titulo: 'Editar referência', confirmar: 'Salvar alterações', campos: [
    { nome: 'marca', rotulo: 'Marca', valor: i.marca }, { nome: 'ref', rotulo: 'Referência', valor: i.ref },
    { nome: 'valor', rotulo: 'Valor no Bling (separe com ; se houver mais de um)', valor: (i.valores || []).join('; ') }, { nome: 'nota', rotulo: 'Observação', valor: i.nota || '' }] });
  if (!r) return;
  if (!r.marca.trim() || !r.ref.trim()) return ui.aviso('Marca e referência não podem ficar vazias.', 'erro');
  store.mudar(i.id, { marca: r.marca.trim().toUpperCase(), ref: r.ref.trim(), valores: r.valor.split(';').map(v => v.trim()).filter(Boolean), nota: r.nota.trim() });
  ui.aviso('Alterações salvas');
}
async function corrigirCodigo(i) {
  const r = await ui.perguntar({ titulo: 'Corrigir o código', texto: `${i.marca} · ${i.ref}`, confirmar: 'Salvar código', campos: [{ nome: 'codigo', rotulo: 'Código das cores comuns', valor: i.codigo, grande: true }, { nome: 'codigo2', rotulo: 'Código do brilhante: dourado, prata, verniz (se tiver)', valor: i.codigo2 || '', grande: true, brilho: true }] });
  if (r && (r.codigo.trim() || r.codigo2.trim())) { store.mudar(i.id, { codigo: r.codigo.trim(), codigo2: r.codigo2.trim() }); ui.aviso('Código corrigido'); }
}
async function baixarFotos(i) {
  let k = 0;
  for (const f of i.fotos || []) {
    try { const b = await (await fetch(f)).blob(), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${i.marca}-${i.ref}-${++k}.${b.type.includes('svg') ? 'svg' : 'jpg'}`.replace(/\s+/g, '_'); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }
    catch { window.open(f, '_blank'); }
  }
  ui.aviso(k ? `${k} ${k === 1 ? 'foto baixada' : 'fotos baixadas'}` : 'Esta referência não tem fotos', k ? 'ok' : 'info');
}
async function juntarFotos(i, arquivos) {
  const novas = await store.lerFotos(arquivos);
  if (novas.length) { store.mudar(i.id, x => ({ fotos: [...(x.fotos || []), ...novas] })); ui.aviso(`${novas.length} ${novas.length === 1 ? 'foto adicionada' : 'fotos adicionadas'} em ${i.ref}`); }
}

/* ---------- Peças ---------- */
function Miniatura({ item, editavel }) {
  const [sobre, setSobre] = useState(false);
  const arq = useRef(null);
  return html`<div class=${cx('mini', sobre && 'mini-solta')}
    onDragOver=${e => { if (editavel) { e.preventDefault(); setSobre(true); } }} onDragLeave=${() => setSobre(false)}
    onDrop=${e => { if (!editavel) return; e.preventDefault(); setSobre(false); juntarFotos(item, e.dataTransfer.files); }}>
    <${Foto} src=${item.fotos && item.fotos[0]} onClick=${() => item.fotos && item.fotos.length ? ui.ampliar(item.fotos, 0, `${item.marca} ${item.ref}`) : editavel && arq.current.click()}/>
    ${(item.fotos || []).length > 1 && html`<span class="mini-qt">${item.fotos.length}</span>`}
    ${editavel && html`<button class="mini-mais" onClick=${() => arq.current.click()} aria-label="Adicionar fotos" title="Adicionar fotos"><${Ico} n="mais" s=${14} w=${2.2}/></button>
      <input type="file" accept="image/*" multiple hidden ref=${arq} onChange=${e => { juntarFotos(item, e.target.files); e.target.value = ''; }}/>`}
  </div>`;
}
const Trilha = ({ item }) => {
  const passo = { rascunho: 0, pendente: 1, naosei: 1, respondido: 2, feito: 3 }[item.status];
  return html`<ol class=${cx('trilha', item.status === 'naosei' && 'trilha-alerta')} style=${`--p:${passo / 3}`}>
    ${['Cadastrado', 'Aguardando código', 'Código recebido', 'No site'].map((t, k) => html`<li class=${k < passo ? 'feito' : k === passo ? 'atual' : ''}><i></i><span>${t}</span></li>`)}</ol>`;
};
const SelMotivo = ({ item }) => html`<select class=${cx('sel sel-p', faltaFoto(item) && 'sel-alerta')} value=${item.motivoFoto || JA_TENHO} aria-label="Situação das fotos"
  onChange=${e => store.mudar(item.id, { motivoFoto: e.target.value === JA_TENHO ? '' : e.target.value, fotosEnviadas: false, conferidoNaoRecebido: false })}>${MOTIVOS.map(m => html`<option value=${m} selected=${m === (item.motivoFoto || JA_TENHO)}>${rotuloMotivo(m)}</option>`)}</select>`;
function Nota({ item, campo, dica }) {
  const [v, setV] = useState(item[campo] || '');
  useEffect(() => setV(item[campo] || ''), [item.id, item[campo]]);
  return html`<input class="entrada entrada-p" placeholder=${dica} value=${v} onInput=${e => setV(e.target.value)} onBlur=${() => v !== (item[campo] || '') && store.mudar(item.id, { [campo]: v })} onKeyDown=${e => e.key === 'Enter' && e.target.blur()}/>`;
}
const Caixa = ({ ligado, aoMudar, children }) => html`<label class=${cx('caixa', ligado && 'on')}><input type="checkbox" checked=${!!ligado} onChange=${e => aoMudar(e.target.checked)}/><i><${Ico} n="check" s=${13} w=${2.6}/></i>${children}</label>`;
const CopiaRef = ({ item }) => html`<button class="ref-copia" title="Copiar referência" onClick=${async () => { await copiar(item.ref); ui.aviso('Referência copiada'); }}><b>${item.ref}</b><${Ico} n="copiar" s=${14}/></button>`;
const Cab = ({ titulo, texto, children }) => html`<header class="tela-cab"><div><h1>${titulo}</h1>${texto && html`<p>${texto}</p>`}</div>${children && html`<div class="tela-acoes">${children}</div>`}</header>`;
const Busca = ({ q, setQ, dica = 'Buscar marca, referência ou código' }) => html`<div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder=${dica} value=${q} onInput=${e => setQ(e.target.value)}/><kbd>/</kbd></div>`;

/* ---------- Login ---------- */
export function Login() {
  const s = useStore();
  const [u, setU] = useState(''), [p, setP] = useState(''), [erro, setErro] = useState(''), [indo, setIndo] = useState(false);
  const primeiro = s.modo === 'local' && !s.usuarios.length;
  const entrar = async e => { e.preventDefault(); setIndo(true); const r = await s.entrar(u, p); setIndo(false); setErro(r); };
  return html`<div class="login">
    <div class="login-arte" aria-hidden="true"><div class="login-etq e1">7232.102</div><div class="login-etq e2">48321</div><div class="login-etq e3">8575.106</div><div class="login-etq e4">48395</div></div>
    <form class=${cx('login-cartao', erro && 'treme')} onSubmit=${entrar} key=${erro}>
      <span class="login-ico"><${Ico} n="loja" s=${22}/></span>
      <h1><${Letras} t=${primeiro ? 'Crie o primeiro acesso' : 'Meu painel'}/></h1>
      <p>${primeiro ? 'Este navegador ainda não tem acessos. Escolha um usuário e uma senha para começar.' : 'Entre para cadastrar produtos, receber os códigos e publicar no site.'}</p>
      <label class="campo"><span>Usuário</span><input class="entrada" value=${u} autocomplete="username" autocapitalize="none" autofocus onInput=${e => setU(e.target.value)}/></label>
      <label class="campo"><span>Senha</span><input class="entrada" type="password" value=${p} autocomplete="current-password" onInput=${e => setP(e.target.value)}/></label>
      ${erro && html`<p class="erro"><${Ico} n="alerta" s=${15}/> ${erro}</p>`}
      <button class="bt bt-cheio bt-grande bt-largo" data-ima disabled=${indo || !u || !p}>${indo ? 'Entrando…' : primeiro ? 'Criar acesso e entrar' : 'Entrar'}</button>
      ${s.modo === 'demo' && html`<small>Na demonstração qualquer usuário e senha funcionam.</small>`}
    </form></div>`;
}

/* ---------- Novo produto ---------- */
function Novo({ ir }) {
  const s = useStore();
  const [fotos, setFotos] = useState([]), [marca, setMarca] = useState(''), [ref, setRef] = useState(''), [motivo, setMotivo] = useState(JA_TENHO);
  const [valores, setValores] = useState(['']), [nota, setNota] = useState(''), [sobre, setSobre] = useState(false), [lendo, setLendo] = useState(false);
  const [colar, setColar] = useState(false), [txt, setTxt] = useState('');
  const arq = useRef(null), campoMarca = useRef(null);
  const marcas = useMemo(() => [...new Set(s.itens.map(i => i.marca))].sort(), [s.itens]);
  const rascunhos = s.itens.filter(i => i.status === 'rascunho');
  const lidas = useMemo(() => lerLista(txt), [txt]);

  const receber = async arquivos => { setLendo(true); const n = await s.lerFotos(arquivos); setFotos(f => [...f, ...n]); setLendo(false); };
  const adicionar = async e => {
    e.preventDefault();
    if (!marca.trim() || !ref.trim()) return ui.aviso('Preencha a marca e a referência.', 'erro');
    const igual = s.itens.find(i => i.marca === marca.trim().toUpperCase() && i.ref === ref.trim());
    if (igual && !await ui.perguntar({ titulo: 'Essa referência já existe', texto: `${igual.marca} ${igual.ref} já está cadastrada (${igual.status === 'feito' ? 'no histórico' : 'na fila'}). Adicionar mesmo assim?`, confirmar: 'Adicionar mesmo assim' })) return;
    s.adicionar([{ marca, ref, nota: nota.trim(), motivoFoto: motivo === JA_TENHO ? '' : motivo, valores: valores.map(v => v.trim()).filter(Boolean), fotos, status: 'rascunho', origem: 'avulso' }]);
    ui.aviso(`${marca.toUpperCase()} ${ref} adicionada como rascunho`);
    setFotos([]); setRef(''); setValores(['']); setNota(''); setMotivo(JA_TENHO); campoMarca.current?.focus();
  };
  const importar = async () => {
    const chave = i => (i.marca + '|' + i.ref).toUpperCase();
    const naFila = new Set(s.itens.filter(i => i.status !== 'feito').map(chave)), noHist = new Set(s.itens.filter(i => i.status === 'feito').map(chave));
    const unicas = [...new Map(lidas.map(p => [chave(p), p])).values()];
    const novas = unicas.filter(p => !naFila.has(chave(p)) && !noHist.has(chave(p))), repetidas = unicas.filter(p => !naFila.has(chave(p)) && noHist.has(chave(p)));
    let entrar = novas;
    if (repetidas.length && await ui.perguntar({ titulo: `${repetidas.length} ${repetidas.length === 1 ? 'referência já está' : 'referências já estão'} no histórico`, texto: repetidas.slice(0, 8).map(p => `${p.marca} ${p.ref}`).join(', ') + (repetidas.length > 8 ? '…' : '') + '. Cadastrar de novo?', confirmar: 'Cadastrar de novo', cancelar: 'Pular essas' })) entrar = [...novas, ...repetidas];
    if (!entrar.length) return ui.aviso('Nada novo nessa lista: tudo já está na fila.', 'info');
    s.adicionar(entrar.map(p => ({ ...p, status: 'rascunho', origem: 'lista' })));
    ui.aviso(`${entrar.length} ${entrar.length === 1 ? 'referência adicionada' : 'referências adicionadas'} como rascunho`);
    setTxt(''); setColar(false);
  };
  const enviarTodos = () => { s.mudarVarios(rascunhos.map(i => i.id), { status: 'pendente', enviadoEm: Date.now() }); ui.aviso(`${rascunhos.length} ${rascunhos.length === 1 ? 'referência enviada' : 'referências enviadas'} para preencher`); };

  return html`<div class="tela"><${Cab} titulo="Novo produto" texto="Cadastre aqui. O produto só aparece para preencher o código depois que você enviar."/>
    <div class="novo">
      <form class="novo-form" onSubmit=${adicionar}>
        <div class=${cx('solta', sobre && 'solta-on', fotos.length && 'solta-cheia')} onClick=${() => arq.current.click()} role="button" tabindex="0" onKeyDown=${e => e.key === 'Enter' && arq.current.click()}
          onDragOver=${e => { e.preventDefault(); setSobre(true); }} onDragLeave=${() => setSobre(false)} onDrop=${e => { e.preventDefault(); setSobre(false); receber(e.dataTransfer.files); }}>
          <input type="file" accept="image/*" multiple hidden ref=${arq} onChange=${e => { receber(e.target.files); e.target.value = ''; }}/>
          ${fotos.length ? html`<div class="solta-fotos">${fotos.map((f, k) => html`<div class="solta-foto" key=${f.slice(-24) + k} style=${`--k:${k}`}><img src=${f} alt=""/><button type="button" aria-label="Tirar foto" onClick=${e => { e.stopPropagation(); setFotos(fotos.filter((_, x) => x !== k)); }}><${Ico} n="x" s=${13} w=${2.4}/></button></div>`)}<span class="solta-mais"><${Ico} n="mais"/></span></div>`
            : html`<div class="solta-txt"><span class="solta-ico"><${Ico} n="foto" s=${26}/></span><b>${lendo ? 'Preparando as fotos…' : 'Arraste as fotos para cá'}</b><span>ou clique para escolher. Elas são reduzidas para no máximo 1000 px.</span></div>`}
        </div>
        <div class="novo-campos">
          <label class="campo"><span>Marca</span><input class="entrada" list="marcas" ref=${campoMarca} value=${marca} placeholder="Ex.: MODARE" onInput=${e => setMarca(e.target.value)}/><datalist id="marcas">${marcas.map(m => html`<option value=${m}/>`)}</datalist></label>
          <label class="campo"><span>Referência</span><input class="entrada" value=${ref} placeholder="Ex.: 7232.102" onInput=${e => setRef(e.target.value)}/></label>
          <label class="campo"><span>Situação das fotos</span><select class="sel" value=${motivo} onChange=${e => setMotivo(e.target.value)}>${MOTIVOS.slice().reverse().map(m => html`<option value=${m} selected=${m === motivo}>${rotuloMotivo(m)}</option>`)}</select></label>
          <div class="campo"><span>Valor no Bling</span><div class="valores">${valores.map((v, k) => html`<input class="entrada" inputmode="decimal" placeholder="0,00" value=${v} onInput=${e => setValores(valores.map((x, y) => y === k ? e.target.value : x))}/>`)}
            <button type="button" class="bt-ico" title="Adicionar outro valor" onClick=${() => setValores([...valores, ''])}><${Ico} n="mais"/></button></div></div>
          <label class="campo campo-largo"><span>Observação (se tiver alguma dúvida)</span><input class="entrada" value=${nota} placeholder="Opcional" onInput=${e => setNota(e.target.value)}/></label>
        </div>
        ${motivo !== JA_TENHO && html`<div class="falta falta-novo" role="note"><div class="falta-cab"><span class="falta-ico"><${Ico} n="foto" s=${20} w=${2}/></span><div><b>Este produto vai com aviso de fotos faltando</b>
          <p>${nota.trim() ? 'Quem preencher o código verá a sua observação em destaque.' : 'Escreva na observação o que falta, para a pessoa saber.'}</p></div></div></div>`}
        <div class="novo-pe">
          <button type="button" class="bt bt-liso" onClick=${() => setColar(!colar)}><${Ico} n="lista"/> Colar lista de texto</button>
          <button class="bt bt-cheio bt-grande" data-ima><${Ico} n="mais"/> Adicionar à lista</button>
        </div>
        ${colar && html`<div class="colar">
          <textarea class="entrada" rows="8" value=${txt} onInput=${e => setTxt(e.target.value)} placeholder=${'Fotos iniciadas em 01/12/26\nMODARE\n7232.102 — Falta código das fotos.\n7178.129 — Falta código das fotos. Observação: cor caramelo\nBEIRA RIO\n8575.106 — Falta código das fotos.'}></textarea>
          <div class="colar-pe"><span>${lidas.length ? html`<b><${Rola} v=${lidas.length}/></b> ${lidas.length === 1 ? 'referência reconhecida' : 'referências reconhecidas'} em ${new Set(lidas.map(l => l.marca)).size} ${new Set(lidas.map(l => l.marca)).size === 1 ? 'marca' : 'marcas'}` : 'Cole a lista com data, marcas e referências.'}</span>
            <button type="button" class="bt bt-contorno" disabled=${!lidas.length} onClick=${importar}>Adicionar da lista</button></div>
        </div>`}
      </form>
      <aside class="rascunhos">
        <h2>Rascunhos <span class="fila-qt"><${Rola} v=${rascunhos.length}/></span></h2>
        ${!rascunhos.length ? html`<p class="rascunhos-nada">O que você adicionar fica aqui até ser enviado para preencher.</p>` : html`
          <ul>${rascunhos.slice().reverse().map(i => html`<li key=${i.id}><${Foto} src=${i.fotos && i.fotos[0]}/><span><b>${i.ref}</b><small>${i.marca}</small></span>
            <button class="bt-ico" aria-label="Excluir rascunho" onClick=${() => excluir([i])}><${Ico} n="lixo" s=${16}/></button></li>`)}</ul>
          <button class="bt bt-cheio bt-largo" onClick=${enviarTodos}><${Ico} n="enviar"/> Enviar para preencher</button>
          <button class="bt bt-liso bt-largo bt-p" onClick=${() => ir('espera')}>Ver na fila</button>`}
      </aside>
    </div></div>`;
}

/* ---------- Esperando código ---------- */
function Espera() {
  const s = useStore();
  const [q, setQ] = useState(ui.buscaInicial || ''), [filtro, setFiltro] = useState(''), [marcados, setMarcados] = useState(new Set());
  const base = s.itens.filter(i => ['rascunho', 'pendente', 'naosei'].includes(i.status) && !faltaFoto(i));
  const lista = base.filter(i => bate(i, q) && (!filtro || i.status === filtro)).sort((a, b) => (a.cadastradoEm || 0) - (b.cadastradoEm || 0));
  const rascunhos = base.filter(i => i.status === 'rascunho');
  const alternar = id => { const n = new Set(marcados); n.has(id) ? n.delete(id) : n.add(id); setMarcados(n); };
  const escolhidos = lista.filter(i => marcados.has(i.id));
  return html`<div class="tela"><${Cab} titulo="Esperando código" texto="Produtos que ainda falta a pessoa preencher o código, e os rascunhos que você não enviou.">
      <button class="bt bt-contorno" onClick=${() => popup(listaPendentes(lista, filtro ? ROT[filtro] : ''))}><${Ico} n="imprimir"/> Lista de fotos pendentes</button></${Cab}>
    ${rascunhos.length > 0 && html`<div class="chamada"><div><b><${Rola} v=${rascunhos.length}/> ${rascunhos.length === 1 ? 'rascunho' : 'rascunhos'}</b><span>${rascunhos.length === 1 ? 'Essa referência ainda não aparece' : 'Essas referências ainda não aparecem'} para preencher o código.</span></div>
      <button class="bt bt-cheio" data-ima onClick=${() => { s.mudarVarios(rascunhos.map(i => i.id), { status: 'pendente', enviadoEm: Date.now() }); ui.aviso(`${rascunhos.length} ${rascunhos.length === 1 ? 'referência enviada' : 'referências enviadas'} para preencher`); }}><${Ico} n="enviar"/> Enviar para preencher</button></div>`}
    <div class="barra"><${Busca} q=${q} setQ=${setQ}/>
      <div class="segmento">${[['', 'Tudo'], ['rascunho', 'Rascunho'], ['pendente', 'Aguardando código']].map(([v, r]) => html`<button class=${filtro === v ? 'on' : ''} onClick=${() => setFiltro(v)}>${r}</button>`)}</div>
      ${escolhidos.length > 0 && html`<button class="bt bt-perigo" onClick=${async () => (await excluir(escolhidos)) && setMarcados(new Set())}><${Ico} n="lixo"/> Apagar ${escolhidos.length}</button>`}
    </div>
    ${!base.length ? html`<${Carrossel} titulo="Nenhuma referência esperando código" texto="Cadastre um produto em “Novo produto” quando chegarem fotos novas."/>`
      : !lista.length ? html`<${Vazio} icone="relogio" titulo="Nada neste filtro" texto="Mude a busca ou o filtro."/>`
      : porMarca(lista).map(g => html`<section class="grupo" key=${g.marca}><h2 class="grupo-nome">${g.marca}<span class="fila-qt">${g.itens.length}</span></h2>
        ${g.itens.map((i, k) => html`<article class=${cx('cartao', marcados.has(i.id) && 'cartao-marcado')} key=${i.id} style=${`--k:${Math.min(k, 10)}`}>
          <${Caixa} ligado=${marcados.has(i.id)} aoMudar=${() => alternar(i.id)}/>
          <${Miniatura} item=${i} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha"><${CopiaRef} item=${i}/><${Selo} tom=${TOM[i.status]}>${ROT[i.status]}</${Selo}>${valorTxt(i) && html`<span class="cartao-valor">${valorTxt(i)}</span>`}</div>
            <${Trilha} item=${i}/>
            ${i.status === 'naosei' && i.obs && html`<p class="cartao-obs">Observação do código: ${i.obs}</p>`}
            <div class="cartao-campos"><${SelMotivo} item=${i}/><${Nota} item=${i} campo="nota" dica="Observação"/></div>
          </div>
          <div class="cartao-acoes">
            ${i.status === 'naosei' && html`<button class="bt bt-contorno bt-p" onClick=${() => { store.mudar(i.id, { status: 'pendente', enviadoEm: Date.now(), obs: '' }); ui.aviso(`${i.ref} reenviada para preencher`); }}><${Ico} n="enviar" s=${16}/> Reenviar</button>`}
            <button class="bt-ico" title="Editar" aria-label="Editar" onClick=${() => editar(i)}><${Ico} n="lapis"/></button>
            <button class="bt-ico bt-ico-perigo" title="Excluir" aria-label="Excluir" onClick=${() => excluir([i])}><${Ico} n="lixo"/></button>
          </div>
        </article>`)}</section>`)}
  </div>`;
}

/* ---------- Códigos recebidos ---------- */
function Codigos() {
  const s = useStore();
  const [q, setQ] = useState(ui.buscaInicial || ''), [modo, setModo] = useState(pref.ler('cod-vista', 'marca')), [ativo, setAtivo] = useState(pref.ler('cod-ativo', null));
  // o produto em que você está trabalhando fica marcado até clicar em outro (ou nele de novo)
  const marcar = (e, i) => { const controle = e.target.closest('button,input,select,label,a'); const novo = ativo === i.id && !controle ? null : i.id; if (novo !== ativo) { setAtivo(novo); pref.gravar('cod-ativo', novo); } };
  const base = s.itens.filter(i => i.status === 'respondido' && !faltaFoto(i) && !(i.enviadoSite && !i.enviadoAtacado));
  const lista = base.filter(i => bate(i, q)).sort((a, b) => (a.respondidoEm || 0) - (b.respondidoEm || 0));
  // Número fixo de cada código: a posição em que ele foi enviado naquele dia, contando também os que já foram
  // concluídos. Assim, ao dar baixa no 6º, o seguinte continua sendo o 7º (não "sobe" para 6º).
  const ordem = useMemo(() => {
    const dias = new Map();
    for (const i of s.itens) if (i.respondidoEm && temCod(i)) { const d = new Date(i.respondidoEm).toDateString(); if (!dias.has(d)) dias.set(d, []); dias.get(d).push(i); }
    const m = new Map();
    for (const l of dias.values()) l.sort((a, b) => a.respondidoEm - b.respondidoEm || String(a.id).localeCompare(String(b.id))).forEach((i, k) => m.set(i.id, k + 1));
    return m;
  }, [s.itens]);
  // o que apareceu como "novo" deixa de ser novo ao sair da tela
  useEffect(() => () => { const ids = store.itens.filter(i => i.status === 'respondido' && i.visto === false).map(i => i.id); if (ids.length) store.mudarVarios(ids, { visto: true }); }, []);
  const grupos = modo === 'marca' ? porMarca(lista).sort((a, b) => (a.itens[0].respondidoEm || 0) - (b.itens[0].respondidoEm || 0)) : [{ marca: 'Ordem de envio', ordem: true, itens: lista }];
  const textoOrdem = l => l.map(i => `${ordem.get(i.id) || '-'}. ${i.marca} ${i.ref} — ${codTxt(i)}`).join('\n');
  const copiarGrupo = async g => { await copiar(g.ordem ? textoOrdem(g.itens) : `${g.marca}\n` + g.itens.map(i => `${i.ref} — ${codTxt(i)}`).join('\n')); ui.aviso(`${g.itens.length} ${g.itens.length === 1 ? 'código copiado' : 'códigos copiados'} de ${g.marca}`); };
  const todosFeito = async () => {
    if (!await ui.perguntar({ titulo: `Marcar ${lista.length} como feito?`, texto: 'Tudo o que está nesta tela vai para o histórico como publicado no site e no Atacado.', confirmar: 'Marcar todos como feito' })) return;
    store.mudarVarios(lista.map(i => i.id), { status: 'feito', feitoEm: Date.now(), enviadoSite: true, enviadoAtacado: true, visto: true }); ui.aviso(`${lista.length} referências foram para o histórico`);
  };
  return html`<div class=${cx('tela', ativo && lista.some(i => i.id === ativo) && 'tela-com-ativo')}><${Cab} titulo="Códigos recebidos" texto="Separados por marca. O número é a ordem em que o código foi enviado e não muda quando você dá baixa nos anteriores.">
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${async () => { await copiar(modo === 'ordem' ? textoOrdem(lista) : porMarca(lista).map(g => `${g.marca}\n` + g.itens.map(i => `${i.ref} — ${codTxt(i)}`).join('\n')).join('\n\n')); ui.aviso('Lista completa copiada'); }}><${Ico} n="copiar"/> Copiar todos</button>
      <button class="bt bt-cheio" disabled=${!lista.length} onClick=${todosFeito}><${Ico} n="check"/> Marcar todos como feito</button></${Cab}>
    <div class="barra"><div class="segmento">${[['marca', 'Por marca'], ['ordem', 'Ordem de envio']].map(([v, r]) => html`<button class=${modo === v ? 'on' : ''} onClick=${() => { setModo(v); pref.gravar('cod-vista', v); }}>${r}</button>`)}</div><${Busca} q=${q} setQ=${setQ}/></div>
    ${!lista.length ? html`<${Vazio} icone="etiqueta" titulo=${base.length ? 'Nada encontrado' : 'Nenhum código para publicar'} texto=${base.length ? 'Tente outra busca.' : 'Quando o código for preenchido, ele aparece aqui na hora.'}/>`
      : grupos.map(g => html`<section class=${cx('grupo grupo-codigos', ativo && g.itens.some(i => i.id === ativo) && 'grupo-com-ativo')} key=${g.marca}><h2 class="grupo-nome">${g.marca}<span class="fila-qt">${g.itens.length}</span><button class="bt bt-liso bt-p" onClick=${() => copiarGrupo(g)}><${Ico} n="copiar" s=${15}/> Copiar referência — código</button></h2>
        ${g.itens.map((i, k) => html`<article class=${cx('cartao cartao-codigo', i.visto === false && 'cartao-novo', ativo === i.id && 'cartao-ativo')} key=${i.id} style=${`--k:${Math.min(k, 10)}`} data-brilho onClick=${e => marcar(e, i)} aria-current=${ativo === i.id ? 'true' : null}>
          ${ativo === i.id && html`<span class="fazendo"><i></i>Fazendo agora</span>`}
          <span class="ordem" title="Ordem em que o código foi enviado naquele dia. O número não muda quando você conclui os anteriores.">${ordem.get(i.id) || '–'}º${!ehHoje(i.respondidoEm) && i.respondidoEm ? html`<small>${dia(i.respondidoEm).slice(0, 5)}</small>` : ''}</span>
          <${Miniatura} item=${i} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha"><span class="cartao-marca">${i.marca}</span><${CopiaRef} item=${i}/>${i.visto === false && html`<${Selo} tom="novo">novo</${Selo}>`}<span class="cartao-valor">${valorTxt(i)}</span><span class="cartao-quando">recebido ${ehHoje(i.respondidoEm) ? 'hoje às ' + hora(i.respondidoEm) : dia(i.respondidoEm)}</span></div>
            <div class="cartao-cod"><${Etiqueta} item=${i} grande onCopiar=${() => ui.aviso('Código copiado')}/>
              <button class="bt-ico" title="Corrigir código" aria-label="Corrigir código" onClick=${() => corrigirCodigo(i)}><${Ico} n="lapis"/></button>
              <button class="bt-ico" title="Ampliar fotos" aria-label="Ampliar fotos" onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}><${Ico} n="lupa"/></button></div>
            ${i.obs && html`<p class="cartao-obs cartao-obs-forte"><b>Observação do código:</b> ${i.obs}</p>`}
            <div class="cartao-campos"><${SelMotivo} item=${i}/><${Nota} item=${i} campo="notaPainel" dica="Sua observação"/></div>
          </div>
          <div class="cartao-acoes cartao-acoes-col">
            <${Caixa} ligado=${i.enviadoSite} aoMudar=${v => marcarSite(i, v)}>Enviado ao site</${Caixa}>
            <${Caixa} ligado=${i.enviadoAtacado} aoMudar=${v => marcarAtacado(i, v)}>Enviado ao Atacado</${Caixa}>
            <button class="bt bt-cheio" onClick=${() => concluir(i)}><${Ico} n="check"/> Feito</button>
          </div>
        </article>`)}</section>`)}
  </div>`;
}

/* ---------- Pendências de foto ---------- */
function Pendencias({ tipo, ir }) {
  const s = useStore();
  const [q, setQ] = useState(ui.buscaInicial || ''), [filtro, setFiltro] = useState('');
  const soFoto = tipo === 'semfoto';
  const base = soFoto ? s.itens.filter(i => i.status === 'respondido' && faltaFoto(i)) : s.itens.filter(pendencia);
  const lista = base.filter(i => bate(i, q) && (soFoto || !filtro || tipoPend(i) === filtro));
  // em Pendências os produtos ficam separados pelo que falta; em Faltam fotos, por marca
  const secoes = soFoto ? porMarca(lista) : [['fc', 'Faltam fotos e código'], ['c', 'Falta só o código (as fotos estão aqui)']].map(([t, nome]) => ({ marca: nome, tipo: t, itens: lista.filter(i => tipoPend(i) === t) })).filter(g => g.itens.length);
  const rotulo = i => atrasada(i) ? ['Tenho as fotos · falta o código', 'alerta'] : temCod(i) ? ['Código recebido · faltam as fotos', 'azul'] : ['Faltam as fotos e o código', 'alerta'];
  const recebi = i => { store.mudar(i.id, { motivoFoto: '', notaPainel: '', fotosEnviadas: false, conferidoNaoRecebido: false }); ui.aviso(temCod(i) ? `${i.ref} foi para Códigos recebidos` : `${i.ref} voltou para Esperando código`); };
  return html`<div class="tela"><${Cab} titulo=${soFoto ? 'Faltam só as fotos' : 'Pendências'} texto=${soFoto ? 'O código já chegou, mas ainda faltam as fotos oficiais para publicar. Quando receber, confirme aqui.' : 'Tudo o que está parado sem código, separado pelo que falta.'}>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(listaPendentes(lista, soFoto ? 'código recebido, faltam fotos' : 'pendências'))}><${Ico} n="lista"/> Lista</button>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(catalogo(lista, soFoto ? 'Código recebido, faltam fotos' : 'Pendências'))}><${Ico} n="imprimir"/> Relatório com fotos</button></${Cab}>
    ${!soFoto && html`<${ResumoPend} filtro=${filtro} setFiltro=${setFiltro} irFotos=${() => ir('semfoto')}/>`}
    <div class="barra"><${Busca} q=${q} setQ=${setQ}/></div>
    ${!lista.length ? html`<${Vazio} icone="foto" titulo=${base.length ? 'Nada encontrado' : soFoto ? 'Nenhum código esperando foto' : 'Nenhuma pendência'} texto=${base.length ? 'Tente outra busca.' : soFoto ? 'Todos os códigos recebidos já estão com as fotos.' : 'Nada parado sem foto ou sem código.'}/>`
      : secoes.map(g => html`<section class=${cx('grupo', g.tipo && 'grupo-pend grupo-pend-' + g.tipo)} key=${g.marca}><h2 class="grupo-nome">${g.marca}<span class="fila-qt">${g.itens.length}</span></h2>
        ${g.itens.map((i, k) => html`<article class="cartao" key=${i.id} style=${`--k:${Math.min(k, 10)}`}>
          <${Miniatura} item=${i} editavel/>
          <div class="cartao-meio">
            <div class="cartao-linha">${!soFoto && html`<span class="cartao-marca">${i.marca}</span>`}<${CopiaRef} item=${i}/><${Selo} tom=${rotulo(i)[1]}>${rotulo(i)[0]}</${Selo}>${temCod(i) && html`<${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/>`}</div>
            ${atrasada(i) && html`<p class="cartao-obs">Enviado para preencher em ${dia(chegouEm(i))} e ainda sem código.</p>`}
            <div class="cartao-campos"><${SelMotivo} item=${i}/><${Nota} item=${i} campo=${atrasada(i) ? 'nota' : 'notaPainel'} dica=${atrasada(i) ? 'Observação' : 'Sua observação'}/></div>
          </div>
          <div class="cartao-acoes">
            ${!atrasada(i) && html`<button class="bt bt-cheio bt-p" onClick=${() => recebi(i)}><${Ico} n="check" s=${16}/> Recebi as fotos</button>`}
          </div>
        </article>`)}</section>`)}
  </div>`;
}

/* ---------- Lembretes do Atacado ---------- */
function Lembretes() {
  const s = useStore();
  const lista = s.itens.filter(i => i.status === 'respondido' && i.enviadoSite && !i.enviadoAtacado);
  return html`<div class="tela"><${Cab} titulo="Lembretes do Atacado" texto="Já estão no site, mas ainda não foram enviados ao Atacado."/>
    ${!lista.length ? html`<${Vazio} icone="sino" titulo="Nenhum lembrete" texto="Quando você marcar um produto como enviado só ao site, ele fica guardado aqui."/>`
      : html`<div class="grupo">${lista.map((i, k) => html`<article class="cartao" key=${i.id} style=${`--k:${k}`}>
          <${Miniatura} item=${i}/>
          <div class="cartao-meio"><div class="cartao-linha"><${CopiaRef} item=${i}/><span class="cartao-valor">${i.marca}</span><${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/></div>
            <p class="cartao-obs">No site desde ${ehHoje(i.respondidoEm) ? 'hoje' : dia(i.respondidoEm)}. Falta o Atacado.</p></div>
          <div class="cartao-acoes"><button class="bt bt-cheio" onClick=${() => concluir(i, { enviadoAtacado: true })}><${Ico} n="check"/> Enviado ao Atacado</button></div>
        </article>`)}</div>`}
  </div>`;
}

/* ---------- Feitos hoje ---------- */
function Hoje() {
  const s = useStore();
  const [marca, setMarca] = useState('');
  const base = s.itens.filter(i => i.status === 'feito' && ehHoje(i.feitoEm)).sort((a, b) => b.feitoEm - a.feitoEm);
  const lista = base.filter(i => !marca || i.marca === marca), marcas = [...new Set(base.map(i => i.marca))].sort();
  const restaurar = async i => { if (await ui.perguntar({ titulo: `Restaurar ${i.marca} ${i.ref}?`, texto: 'Ela sai do histórico e volta para Códigos recebidos.', confirmar: 'Restaurar' })) { store.mudar(i.id, { status: 'respondido', feitoEm: null, enviadoSite: false, enviadoAtacado: false, visto: false }); ui.aviso('Restaurada para Códigos recebidos'); } };
  return html`<div class="tela"><${Cab} titulo="Feitos hoje" texto=${base.length ? `${base.length} ${base.length === 1 ? 'produto concluído' : 'produtos concluídos'} hoje.` : 'O que você concluir hoje aparece aqui.'}>
      <select class="sel" value=${marca} onChange=${e => setMarca(e.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map(m => html`<option value=${m}>${m}</option>`)}</select>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(relatorioCodigos(lista, 'Feitos hoje'))}><${Ico} n="imprimir"/> Gerar relatório</button></${Cab}>
    ${!lista.length ? html`<${Vazio} icone="check" titulo="Nada concluído hoje ainda" texto="Marque um código como feito para ele aparecer aqui."/>`
      : html`<div class="grade">${lista.map((i, k) => html`<article class="quadro" key=${i.id} style=${`--k:${Math.min(k, 14)}`}>
          <${Foto} src=${i.fotos && i.fotos[0]} onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}/>
          <div class="quadro-txt"><small>${i.marca} · ${hora(i.feitoEm)}</small><b>${i.ref}</b><${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/></div>
          <div class="quadro-caixas"><${Caixa} ligado=${i.enviadoSite} aoMudar=${v => store.mudar(i.id, { enviadoSite: v })}>Site</${Caixa}><${Caixa} ligado=${i.enviadoAtacado} aoMudar=${v => store.mudar(i.id, { enviadoAtacado: v })}>Atacado</${Caixa}></div>
          <div class="quadro-acoes"><button class="bt-ico" title="Baixar fotos" aria-label="Baixar fotos" onClick=${() => baixarFotos(i)}><${Ico} n="baixar"/></button>
            <button class="bt-ico" title="Restaurar para Códigos recebidos" aria-label="Restaurar" onClick=${() => restaurar(i)}><${Ico} n="desfazer"/></button>
            <button class="bt-ico bt-ico-perigo" title="Apagar" aria-label="Apagar" onClick=${() => excluir([i])}><${Ico} n="lixo"/></button></div>
        </article>`)}</div>`}
  </div>`;
}

/* ---------- Histórico ---------- */
function Historico() {
  const s = useStore();
  const [modo, setModo] = useState(pref.ler('hist-modo', 'catalogo')), [q, setQ] = useState(ui.buscaInicial || ''), [marca, setMarca] = useState(''), [limite, setLimite] = useState(36), [marcados, setMarcados] = useState(new Set());
  const quando = i => i.feitoEm || i.respondidoEm || 0;
  // só o que já foi feito: marcado como feito, enviado ao site ou enviado ao Atacado
  const base = useMemo(() => s.itens.filter(i => i.status === 'feito' || i.enviadoSite || i.enviadoAtacado).sort((a, b) => quando(b) - quando(a)), [s.itens]);
  const marcas = useMemo(() => [...new Set(base.map(i => i.marca))].sort(), [base]);
  const lista = base.filter(i => bate(i, q) && (!marca || i.marca === marca));
  const alternar = id => { const n = new Set(marcados); n.has(id) ? n.delete(id) : n.add(id); setMarcados(n); };
  const remessas = useMemo(() => {
    const m = new Map();
    for (const i of lista) { const k = i.origem === 'lista' ? 'L' + i.data : 'D' + dia(quando(i)); if (!m.has(k)) m.set(k, { k, lista: i.origem === 'lista', data: i.origem === 'lista' ? i.data : dia(quando(i)), itens: [] }); m.get(k).itens.push(i); }
    return [...m.values()].map(r => {
      const total = r.lista ? s.itens.filter(i => i.origem === 'lista' && i.data === r.data).length : r.itens.length;
      const fim = s.fins.filter(t => dia(t) === dia(r.itens[0].respondidoEm || r.itens[0].feitoEm)).sort().pop();
      return { ...r, total, fim };
    });
  }, [lista, s.fins]);
  return html`<div class="tela"><${Cab} titulo="Histórico" texto=${`${base.length} ${base.length === 1 ? 'produto já concluído' : 'produtos já concluídos'}.`}>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(relatorioCodigos(lista, 'Histórico de códigos'))}><${Ico} n="imprimir"/> Imprimir relatório</button>
      <button class="bt bt-contorno" disabled=${!lista.length} onClick=${() => popup(catalogo(lista))}><${Ico} n="grade"/> Catálogo com fotos</button></${Cab}>
    <div class="barra">
      <div class="segmento">${[['catalogo', 'Catálogo'], ['remessa', 'Por remessa']].map(([v, r]) => html`<button class=${modo === v ? 'on' : ''} onClick=${() => { setModo(v); pref.gravar('hist-modo', v); }}>${r}</button>`)}</div>
      <${Busca} q=${q} setQ=${setQ}/>
      <select class="sel" value=${marca} onChange=${e => setMarca(e.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map(m => html`<option value=${m}>${m}</option>`)}</select>
      ${marcados.size > 0 && html`<button class="bt bt-perigo" onClick=${async () => (await excluir(lista.filter(i => marcados.has(i.id)), 'Elas saem do histórico e não podem ser recuperadas.')) && setMarcados(new Set())}><${Ico} n="lixo"/> Apagar ${marcados.size}</button>`}
    </div>
    ${!lista.length ? html`<${Vazio} icone="historico" titulo=${base.length ? 'Nada encontrado' : 'O histórico está vazio'} texto=${base.length ? 'Mude a busca ou a marca.' : 'Os produtos concluídos ficam guardados aqui.'}/>`
      : modo === 'catalogo' ? html`
        <div class="grade">${lista.slice(0, limite).map((i, k) => html`<article class=${cx('quadro', marcados.has(i.id) && 'quadro-marcado')} key=${i.id} style=${`--k:${Math.min(k % 36, 14)}`}>
          <${Foto} src=${i.fotos && i.fotos[0]} onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}/>
          <span class="quadro-marca"><${Caixa} ligado=${marcados.has(i.id)} aoMudar=${() => alternar(i.id)}/></span>
          <div class="quadro-txt"><small>${i.marca} · ${dia(quando(i))}</small><b>${i.ref}</b><${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/></div>
        </article>`)}</div>
        ${lista.length > limite && html`<button class="bt bt-contorno bt-centro" onClick=${() => setLimite(limite + 36)}>Carregar mais (${lista.length - limite} restantes)</button>`}`
      : remessas.map(r => html`<section class="remessa" key=${r.k}>
          <header><div><h2>${r.lista ? `Fotos adicionadas em ${r.data}` : `Cadastros de ${r.data}`}</h2>
            <p>${r.itens.length} de ${r.total} ${r.total === 1 ? 'concluída' : 'concluídas'}${r.fim ? ` · tudo preenchido às ${hora(r.fim)}` : ''}</p></div>
            <div class="remessa-barra" title=${`${r.itens.length} de ${r.total}`}><i style=${`width:${Math.round(r.itens.length / Math.max(1, r.total) * 100)}%`}></i></div>
            <button class="bt bt-liso bt-p" onClick=${async () => { await copiar(porMarca(r.itens).map(g => `${g.marca}\n` + g.itens.map(i => `${i.ref} — ${codTxt(i)}`).join('\n')).join('\n\n')); ui.aviso('Remessa copiada'); }}><${Ico} n="copiar" s=${15}/> Copiar remessa</button>
            <button class="bt-ico bt-ico-perigo" title="Apagar grupo" aria-label="Apagar grupo" onClick=${() => excluir(r.itens, 'O grupo inteiro sai do histórico e não pode ser recuperado.')}><${Ico} n="lixo"/></button></header>
          <div class="remessa-itens">${r.itens.map(i => html`<div class="remessa-item" key=${i.id}><${Foto} src=${i.fotos && i.fotos[0]} onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}/><span><small>${i.marca}</small><b>${i.ref}</b></span><${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/></div>`)}</div>
        </section>`)}
  </div>`;
}

/* ---------- Configurações ---------- */
function Config() {
  const s = useStore();
  const [u, setU] = useState(''), [p, setP] = useState(''), [erro, setErro] = useState(''), [criando, setCriando] = useState(false);
  const [som, setSom] = useState(pref.ler('som', true)), [perm, setPerm] = useState(typeof Notification === 'undefined' ? 'sem' : Notification.permission);
  const arq = useRef(null);
  const antigos = s.itens.filter(i => i.status === 'respondido' && temCod(i) && !faltaFoto(i) && i.respondidoEm && !ehHoje(i.respondidoEm));
  useEffect(() => { s.listarAcessos(); }, []);
  const criar = async e => { e.preventDefault(); setCriando(true); const r = await s.criarAcesso(u, p); setCriando(false); setErro(r); if (!r) { setU(''); setP(''); ui.aviso('Acesso criado'); } };
  const importar = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!await ui.perguntar({ titulo: 'Restaurar este backup?', texto: `“${f.name}” vai substituir todos os produtos que estão no sistema agora. Isso não pode ser desfeito.`, confirmar: 'Substituir tudo', perigo: true })) return;
    try { const n = s.restaurar(await f.text()); ui.aviso(`Backup restaurado: ${n} produtos`); } catch (x) { ui.aviso(x.message || 'Arquivo de backup inválido.', 'erro'); }
  };
  const base = location.origin + location.pathname;
  return html`<div class="tela"><${Cab} titulo="Configurações" texto="Acessos, backup e avisos deste painel."/>
    <div class="config">
      <section class="bloco"><h2><${Ico} n="usuario"/> Acessos ao painel</h2>
        <ul class="acessos">${s.usuarios.map(x => html`<li key=${x.id}><span class="acesso-letra">${x.usuario[0].toUpperCase()}</span><b>${x.usuario}</b>${s.user && x.usuario === s.user.usuario ? html`<${Selo} tom="azul">você</${Selo}>`
          : html`<button class="bt-ico bt-ico-perigo" aria-label=${'Remover ' + x.usuario} title="Remover acesso" onClick=${async () => { if (await ui.perguntar({ titulo: `Remover o acesso de ${x.usuario}?`, texto: 'Essa pessoa não vai mais conseguir entrar no painel.', confirmar: 'Remover', perigo: true })) { const r = await s.removerAcesso(x); ui.aviso(r || 'Acesso removido', r ? 'erro' : 'ok'); } }}><${Ico} n="lixo"/></button>`}</li>`)}</ul>
        <form class="acesso-novo" onSubmit=${criar}>
          <label class="campo"><span>Novo usuário (mín. 3 letras)</span><input class="entrada" value=${u} autocapitalize="none" autocomplete="off" onInput=${e => setU(e.target.value)}/></label>
          <label class="campo"><span>Senha (mín. 6)</span><input class="entrada" type="password" value=${p} autocomplete="new-password" onInput=${e => setP(e.target.value)}/></label>
          <button class="bt bt-cheio" disabled=${criando || !u || !p}>${criando ? 'Criando…' : 'Criar acesso'}</button>
        </form>${erro && html`<p class="erro"><${Ico} n="alerta" s=${15}/> ${erro}</p>`}
      </section>
      <section class="bloco"><h2><${Ico} n="baixar"/> Backup</h2>
        <p>Guarde um arquivo com todos os produtos. Importar um backup substitui tudo o que está no sistema.</p>
        <div class="bloco-acoes"><button class="bt bt-contorno" onClick=${() => { baixar(`backup-codigos-${new Date().toISOString().slice(0, 10)}.json`, s.backup(), 'application/json'); ui.aviso(`Backup exportado com ${s.itens.length} produtos`); }}><${Ico} n="baixar"/> Exportar backup</button>
          <button class="bt bt-liso" onClick=${() => arq.current.click()}>Importar backup</button><input type="file" accept=".json,application/json" hidden ref=${arq} onChange=${importar}/></div>
      </section>
      <section class="bloco"><h2><${Ico} n="check"/> Concluir códigos antigos</h2>
        <p>Marca como feito (site e Atacado) tudo o que recebeu código <b>antes de hoje</b> e ainda aparece como aguardando publicação. Os de hoje não são alterados.</p>
        <button class="bt bt-contorno" disabled=${!antigos.length} onClick=${async () => {
          if (!await ui.perguntar({ titulo: `Marcar ${antigos.length} ${antigos.length === 1 ? 'produto antigo' : 'produtos antigos'} como feito?`, texto: 'Eles saem de Códigos recebidos e vão para o histórico como já publicados no site e no Atacado. Dá para restaurar um por um depois, se precisar.', confirmar: 'Marcar como feito' })) return;
          s.mudarVarios(antigos.map(i => i.id), i => ({ status: 'feito', feitoEm: i.respondidoEm || Date.now(), enviadoSite: true, enviadoAtacado: true, visto: true }));
          ui.aviso(`${antigos.length} ${antigos.length === 1 ? 'produto foi' : 'produtos foram'} para o histórico`);
        }}><${Ico} n="check"/> ${antigos.length ? `Concluir ${antigos.length} de dias anteriores` : 'Nada antigo para concluir'}</button>
      </section>
      <section class="bloco"><h2><${Ico} n="sino"/> Avisos</h2>
        <button class=${cx('chave', som && 'on')} role="switch" aria-checked=${som} onClick=${() => { pref.gravar('som', !som); setSom(!som); }}><i></i> Som ao chegar código novo</button>
        ${perm === 'default' && html`<button class="bt bt-contorno" onClick=${async () => setPerm(await Notification.requestPermission())}>Ativar notificações do navegador</button>`}
        ${perm === 'granted' && html`<p class="dica-linha"><${Ico} n="check" s=${16}/> Notificações do navegador ativadas.</p>`}
        ${perm === 'denied' && html`<p class="dica-linha"><${Ico} n="alerta" s=${16}/> As notificações estão bloqueadas neste navegador. Libere nas permissões do site.</p>`}
      </section>
      <section class="bloco"><h2><${Ico} n="wifi"/> Conexão e links</h2>
        <p>${s.modo === 'supabase' ? 'Online · Supabase. O que é feito no painel aparece na tela de códigos na hora, e vice-versa.' : s.modo === 'demo' ? 'Demonstração: dados fictícios, nada é salvo.' : 'Modo local: os dados ficam só neste navegador.'}</p>
        ${[['?modo=codigos', 'Abre direto na tela de preencher códigos'], ['?modo=painel', 'Abre direto no painel'], ['?demo=1', 'Demonstração com dados fictícios']].map(([l, t]) => html`<button class="link-copia" onClick=${async () => { await copiar(base + l); ui.aviso('Link copiado'); }}><code>${l}</code><span>${t}</span><${Ico} n="copiar" s=${15}/></button>`)}
      </section>
    </div></div>`;
}

export function Painel({ tela, ir }) {
  return { novo: html`<${Novo} ir=${ir}/>`, espera: html`<${Espera} key="e"/>`, codigos: html`<${Codigos} key="c"/>`, semfoto: html`<${Pendencias} key="sf" tipo="semfoto" ir=${ir}/>`, pend: html`<${Pendencias} key="p" tipo="pend" ir=${ir}/>`, lembretes: html`<${Lembretes}/>`, hoje: html`<${Hoje}/>`, hist: html`<${Historico} key="h"/>`, config: html`<${Config}/>` }[tela];
}
