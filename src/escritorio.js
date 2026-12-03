// Área do Escritório: quem digita os códigos das fotos. Aberta, sem senha.
import { html, useState, useEffect, useRef, useMemo, Ico, Rola, Foto, Selo, Etiqueta, Vazio, atrasada, pendencia, tipoPend, rotuloMotivo, temCod, codTxt, cx, pref, porMarca, bate, faltaFoto, valorTxt, dia, hora, diaLongo, ehHoje, useInclina, festa, baixar, norm } from './lib.js';
import { store, useStore } from './store.js';
import { ui } from './ui.js';

const chegada = i => i.enviadoEm || i.cadastradoEm || i.criado || 0;

/* ---------- Fotos grandes do produto ---------- */
export function Vitrine({ item }) {
  const [k, setK] = useState(0);
  const ref = useInclina(6);
  useEffect(() => setK(0), [item.id]);
  const fotos = item.fotos || [];
  if (!fotos.length) return html`<div class="vitrine vitrine-vazia"><${Ico} n="foto" s=${34}/><p>Sem foto cadastrada</p><span>${rotuloMotivo(item.motivoFoto) || 'Esta referência foi cadastrada sem imagem.'}</span></div>`;
  return html`<div class="vitrine">
    <div class="vitrine-cena" ref=${ref}>
      <button class="vitrine-foto" key=${item.id + k} onClick=${() => ui.ampliar(fotos, k, `${item.marca} ${item.ref}`)} aria-label="Ampliar foto">
        <img src=${fotos[k]} alt=${`${item.marca} ${item.ref}`} draggable=${false}/><span class="vitrine-brilho"></span>
        <span class="vitrine-lupa"><${Ico} n="lupa" s=${16}/> Ampliar</span>
      </button>
    </div>
    ${fotos.length > 1 && html`<div class="vitrine-tira">${fotos.map((f, x) => html`<button class=${x === k ? 'on' : ''} onClick=${() => setK(x)} aria-label=${'Foto ' + (x + 1)}><img src=${f} alt=""/></button>`)}</div>`}
  </div>`;
}

/* ---------- Ficha da referência com o campo de código ---------- */
function Ficha({ item, modo, aoResolver }) {
  const [codigo, setCodigo] = useState(''), [codigo2, setCodigo2] = useState(''), [obs, setObs] = useState('');
  const [carimbo, setCarimbo] = useState('');
  const campo = useRef(null);
  useEffect(() => { setCodigo(''); setCodigo2(''); setObs(''); setCarimbo(''); if (item.status !== 'respondido' && matchMedia('(min-width: 900px)').matches) setTimeout(() => campo.current?.focus(), 60); }, [item.id]);

  const enviar = async () => {
    const r = await ui.perguntar({
      titulo: 'Enviar este código para colocar nas fotos?', texto: `${item.marca} · ${item.ref}`, confirmar: 'Enviar código',
      campos: [{ nome: 'codigo', rotulo: 'Código das cores comuns', valor: codigo.trim(), grande: true }, { nome: 'codigo2', rotulo: 'Código do brilhante: dourado, prata, verniz (se tiver)', valor: codigo2.trim(), grande: true, brilho: true }, { nome: 'obs', rotulo: 'Observação (opcional)', valor: obs.trim(), dica: 'Ex.: fotos da cor nude estão na pasta 2' }]
    });
    if (!r) return campo.current?.focus();
    const c = (r.codigo || '').trim(), c2 = (r.codigo2 || '').trim();
    if (!c && !c2) { ui.aviso('Digite o código antes de enviar.', 'erro'); return campo.current?.focus(); }
    setCarimbo(c || c2);
    setTimeout(() => {
      store.mudar(item.id, { status: 'respondido', codigo: c, codigo2: c2, obs: (r.obs || '').trim(), respondidoEm: Date.now(), visto: false });
      ui.aviso(`Código enviado: ${item.ref} — ${[c, c2].filter(Boolean).join(' e ')}`);
      aoResolver(item);
    }, 620);
  };

  const tam = Math.max(26, 58 - Math.max(0, codigo.length - 5) * 3.4);
  return html`<article class=${cx('ficha', carimbo && 'ficha-carimbada')} key=${item.id}>
    <${Vitrine} item=${item}/>
    <div class="ficha-lado">
      <header class="ficha-cab">
        <span class="ficha-marca">${item.marca}</span>
        <h2>${item.ref}</h2>
        <dl class="ficha-dados">
          ${valorTxt(item) && html`<div><dt>Valor no Bling</dt><dd>${valorTxt(item)}</dd></div>`}
          <div><dt>Fotos de</dt><dd>${item.data || dia(chegada(item))}</dd></div>
          <div><dt>Chegou</dt><dd class=${atrasada(item) ? 'atraso' : ''}>${ehHoje(chegada(item)) ? 'hoje, ' + hora(chegada(item)) : dia(chegada(item))}</dd></div>
        </dl>
      </header>
      ${item.nota && html`<div class="recado recado-obs" role="note"><span class="recado-obs-ico"><${Ico} n="alerta" s=${20} w=${2}/></span><div><b>Leia antes de preencher</b><p>${item.nota}</p></div></div>`}
      ${faltaFoto(item) && html`<div class="falta" role="note">
        <div class="falta-cab"><span class="falta-ico"><${Ico} n="foto" s=${20} w=${2}/></span><div><b>${temCod(item) ? 'Faltam as fotos' : 'Faltam as fotos e o código'}</b><p>${rotuloMotivo(item.motivoFoto)}</p></div></div>
        <ul class="falta-lista">
          <li class="nao"><${Ico} n="x" s=${14} w=${2.6}/> Fotos: faltam</li>
          <li class=${temCod(item) ? 'sim' : 'nao'}><${Ico} n=${temCod(item) ? 'check' : 'x'} s=${14} w=${2.6}/> Código: ${temCod(item) ? 'já enviado' : 'falta preencher'}</li>
        </ul>
        <small>${temCod(item) ? 'Só aviso: quando as fotos chegarem, o recebimento é confirmado no painel.' : 'Pode preencher o código normalmente. O aviso das fotos continua até o recebimento ser confirmado no painel.'}</small>
      </div>`}

      ${item.status === 'pendente' || item.status === 'naosei' ? html`
        <form class="codigo" onSubmit=${e => { e.preventDefault(); if (codigo.trim() || codigo2.trim()) enviar(); }}>
          <label for="campo-codigo">Código das cores <small>branco, preto, amarelo…</small></label>
          <div class="codigo-caixa" data-brilho>
            <input id="campo-codigo" ref=${campo} value=${codigo} inputmode="text" autocomplete="off" spellcheck=${false} placeholder="Digite o código" style=${`font-size:${tam}px`} onInput=${e => setCodigo(e.target.value)}/>
            <span class="codigo-tecla">Enter</span>
          </div>
          <label for="campo-codigo2">Código do brilhante <small>dourado, prata, ouro, verniz — só se tiver</small></label>
          <div class="codigo-caixa codigo-caixa-brilho" data-brilho>
            <input id="campo-codigo2" value=${codigo2} inputmode="text" autocomplete="off" spellcheck=${false} placeholder="Outro código, se houver" onInput=${e => setCodigo2(e.target.value)}/>
          </div>
          <label class="campo codigo-obs-campo"><span>Observação (opcional)</span><input class="entrada" value=${obs} placeholder="Algum aviso sobre este código ou as fotos" onInput=${e => setObs(e.target.value)}/></label>
          <div class="codigo-acoes">
            <button type="submit" class="bt bt-cheio bt-grande" data-ima disabled=${!codigo.trim() && !codigo2.trim()}><${Ico} n="enviar"/> Enviar ${codigo.trim() && codigo2.trim() ? 'os dois códigos' : 'código'}</button>
          </div>
        </form>` : html`
        <div class="codigo codigo-pronto">
          <label>Código já enviado</label>
          ${temCod(item) && html`<${Etiqueta} item=${item} grande onCopiar=${() => ui.aviso('Código copiado')}/>`}
          ${item.obs && html`<p class="codigo-obs">Sua observação: ${item.obs}</p>`}
        </div>`}

    </div>
    ${carimbo && html`<div class="carimbo" aria-hidden="true"><span>${carimbo}</span></div>`}
  </article>`;
}

/* ---------- Carrossel do que já foi feito (aparece quando a fila zera) ---------- */
export function Carrossel({ titulo, texto }) {
  const s = useStore();
  const feitos = useMemo(() => s.itens.filter(i => i.status === 'feito' && i.fotos && i.fotos[0]).sort((a, b) => (b.feitoEm || 0) - (a.feitoEm || 0)).slice(0, 24), [s.itens]);
  if (!feitos.length) return html`<${Vazio} icone="check" titulo=${titulo} texto=${texto}/>`;
  const voltas = feitos.length < 6 ? [0, 1, 2, 3] : [0, 1];
  return html`<div class="zerada">
    <div class="zerada-txt"><span class="vazio-ico"><${Ico} n="check" s=${26}/></span><h3>${titulo}</h3><p>${texto}</p></div>
    <p class="zerada-sub">Já publicados no site</p>
    <div class="carrossel" style=${`--dur:${Math.max(24, feitos.length * voltas.length * 2.2)}s`}><div class="carrossel-fita">
      ${voltas.map(v => feitos.map(i => html`<button class="carrossel-item" key=${v + i.id} aria-hidden=${v > 0} tabindex=${v > 0 ? -1 : 0} onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}>
        <img src=${i.fotos[0]} alt=${`${i.marca} ${i.ref}`} loading="lazy" draggable=${false}/>
        <span class="carrossel-txt"><small>${i.marca} · ${ehHoje(i.feitoEm) ? 'hoje' : dia(i.feitoEm)}</small><b>${i.ref}</b>${temCod(i) && html`<em>${codTxt(i)}</em>`}</span>
      </button>`))}
    </div></div>
  </div>`;
}

/* ---------- Visão geral quando nada está selecionado ---------- */
function VisaoGeral({ grupos, novos, abrir, total }) {
  const s = useStore();
  const [som, setSom] = useState(pref.ler('som', true));
  const [perm, setPerm] = useState(typeof Notification === 'undefined' ? 'sem' : Notification.permission);
  const hoje = s.itens.filter(i => ehHoje(i.respondidoEm) && i.status !== 'naosei').length;
  const noSite = s.itens.filter(i => i.status === 'feito' && ehHoje(i.feitoEm)).length;
  if (!total) return html`<${Carrossel} titulo="Fila zerada" texto="Nenhuma referência esperando código. Quando chegarem produtos novos, eles aparecem aqui na hora."/>`;
  return html`<div class="geral">
    <div class="geral-frase">
      <p class="geral-data">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h2><b><${Rola} v=${total}/></b> ${total === 1 ? 'referência espera' : 'referências esperam'} o código das fotos</h2>
      <p class="geral-sub">Hoje você já enviou ${hoje} ${hoje === 1 ? 'código' : 'códigos'} e ${noSite} ${noSite === 1 ? 'produto entrou' : 'produtos entraram'} no site.</p>
      ${novos > 0 && html`<p class="geral-novos"><i></i>${novos} ${novos === 1 ? 'chegou' : 'chegaram'} depois da sua última visita</p>`}
    </div>
    <div class="geral-marcas">${grupos.map((g, k) => html`
      <button class="marca-cartao" data-brilho style=${`--k:${k}`} onClick=${() => abrir(g.itens[0].id)}>
        <span class="marca-pilha">${g.itens.slice(0, 3).map((i, x) => html`<${Foto} src=${i.fotos && i.fotos[0]} classe=${'pilha-' + x}/>`)}</span>
        <span class="marca-cartao-txt"><b>${g.marca}</b><span>${g.itens.length} ${g.itens.length === 1 ? 'referência' : 'referências'}</span></span>
        <span class="marca-cartao-ir">Começar <${Ico} n="seta" s=${16}/></span>
      </button>`)}</div>
    <div class="geral-avisos">
      <button class=${cx('chave', som && 'on')} onClick=${() => { pref.gravar('som', !som); setSom(!som); }} role="switch" aria-checked=${som}><i></i><${Ico} n="som" s=${16}/> Som quando chega produto novo</button>
      ${perm === 'default' && html`<button class="bt bt-liso bt-p" onClick=${async () => setPerm(await Notification.requestPermission())}><${Ico} n="sino" s=${16}/> Ativar notificações do navegador</button>`}
      ${perm === 'granted' && html`<span class="dica-linha"><${Ico} n="sino" s=${16}/> Notificações ativadas</span>`}
      <span class="dica-linha dica-teclas"><${Ico} n="teclado" s=${16}/> <kbd>↑</kbd><kbd>↓</kbd> navegar <kbd>Enter</kbd> enviar <kbd>/</kbd> buscar</span>
    </div>
  </div>`;
}

/* ---------- Resumo das pendências, separado pelo que falta ---------- */
export function ResumoPend({ filtro, setFiltro, irFotos }) {
  const s = useStore();
  const n = t => s.itens.filter(i => i.status !== 'rascunho' && tipoPend(i) === t).length;
  const caixas = [
    ['fc', 'Faltam fotos e código', 'Não tem as fotos oficiais nem o código.', 'foto'],
    ['c', 'Falta só o código', 'As fotos estão aqui; o código não veio no mesmo dia.', 'etiqueta'],
    ['f', 'Faltam só as fotos', 'O código já chegou. Fica na tela “Faltam fotos”.', 'check']
  ];
  return html`<div class="resumo-pend">${caixas.map(([t, titulo, texto, ico]) => html`
    <button class=${cx('resumo-caixa resumo-' + t, filtro === t && 'on')} onClick=${() => t === 'f' ? irFotos() : setFiltro(filtro === t ? '' : t)}>
      <span class="resumo-ico"><${Ico} n=${ico} s=${18} w=${2}/></span>
      <b><${Rola} v=${n(t)}/></b>
      <span class="resumo-txt"><strong>${titulo}</strong><small>${texto}</small></span>
      <em>${t === 'f' ? 'Abrir' : filtro === t ? 'Mostrando só estes' : 'Filtrar'}</em>
    </button>`)}</div>`;
}

/* ---------- Bancada: lista por marca + ficha ---------- */
function Bancada({ modo, lista: listaTotal, vazio, ir }) {
  const [sel, setSel] = useState(null), [tipo, setTipo] = useState('');
  const lista = useMemo(() => tipo ? listaTotal.filter(i => tipoPend(i) === tipo) : listaTotal, [listaTotal, tipo]);
  const [q, setQ] = useState(ui.buscaInicial || '');
  const [fechadas, setFechadas] = useState({});
  const vistoAte = useRef(pref.ler('esc-visto', 0));
  useEffect(() => { const t = setTimeout(() => pref.gravar('esc-visto', Date.now()), 4000); return () => clearTimeout(t); }, []);

  const filtrada = useMemo(() => lista.filter(i => bate(i, q)).sort((a, b) => chegada(a) - chegada(b)), [lista, q]);
  const grupos = useMemo(() => porMarca(filtrada), [filtrada]);
  const ordem = useMemo(() => grupos.flatMap(g => fechadas[g.marca] ? [] : g.itens), [grupos, fechadas]);
  const item = lista.find(i => i.id === sel) || null;
  const ehNovo = i => chegada(i) > vistoAte.current && vistoAte.current > 0;
  const novos = lista.filter(ehNovo).length;

  useEffect(() => { if (ui.buscaInicial && filtrada.length === 1) setSel(filtrada[0].id); }, []);

  const aoResolver = feito => {
    const resto = ordem.filter(i => i.id !== feito.id);
    const mesma = resto.filter(i => i.marca === feito.marca);
    const depois = mesma.find(i => chegada(i) >= chegada(feito)) || mesma[0] || (modo === 'espera' ? resto[0] : null);
    setSel(depois ? depois.id : null);
    if (modo !== 'semfoto' && !store.itens.some(i => i.status === 'pendente')) { store.registrarFim(); festa(); ui.aviso('Tudo preenchido. Não há mais nada esperando código.'); }
  };

  useEffect(() => {
    const k = e => {
      if (ui.dialogo || ui.zoom || ui.paleta) return;
      const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      const sobe = e.key === 'ArrowUp' || (!digitando && e.key === 'k'), desce = e.key === 'ArrowDown' || (!digitando && e.key === 'j');
      if (!sobe && !desce) return;
      if (digitando && e.target.matches('[data-busca]') === false && !/^campo-codigo/.test(e.target.id)) return;
      e.preventDefault();
      const idx = ordem.findIndex(i => i.id === sel);
      const prox = ordem[Math.max(0, Math.min(ordem.length - 1, idx + (desce ? 1 : -1)))] || ordem[0];
      if (prox) { setSel(prox.id); document.querySelector(`[data-linha="${prox.id}"]`)?.scrollIntoView({ block: 'nearest' }); }
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [ordem, sel]);

  return html`${modo === 'pend' && html`<${ResumoPend} filtro=${tipo} setFiltro=${t => { setTipo(t); setSel(null); }} irFotos=${() => ir('semfoto')}/>`}
  <div class=${cx('bancada', item && 'bancada-aberta', !lista.length && 'bancada-zerada')}>
    <aside class="fila">
      <div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder="Buscar marca ou referência" value=${q} onInput=${e => setQ(e.target.value)}/><kbd>/</kbd></div>
      <div class="fila-lista">
        ${grupos.map(g => html`<section class="fila-grupo" key=${g.marca}>
          <button class="fila-marca" onClick=${() => setFechadas({ ...fechadas, [g.marca]: !fechadas[g.marca] })} aria-expanded=${!fechadas[g.marca]}>
            <span class=${cx('fila-seta', fechadas[g.marca] && 'fechada')}><${Ico} n="baixo" s=${14} w=${2}/></span><b>${g.marca}</b><span class="fila-qt">${g.itens.length}</span></button>
          <div class=${cx('fila-itens', fechadas[g.marca] && 'fechado')}><div>
            ${g.itens.map((i, k) => html`<button class=${cx('linha', i.id === sel && 'on')} key=${i.id} data-linha=${i.id} style=${`--k:${Math.min(k, 12)}`} onClick=${() => setSel(i.id)}>
              <${Foto} src=${i.fotos && i.fotos[0]}/>
              <span class="linha-txt"><b>${i.ref}</b><span>${valorTxt(i) || 'Fotos de ' + (i.data || '')}</span></span>
              <span class="linha-fim">
                ${i.nota && html`<span class="selo-obs" title=${'Observação: ' + i.nota}><${Ico} n="alerta" s=${13} w=${2.2}/> obs.</span>`}
                ${ehNovo(i) && html`<i class="ponto-novo" title="Chegou depois da sua última visita"></i>`}
                ${atrasada(i) && modo === 'pend' && html`<${Selo} tom="alerta">falta só o código · desde ${dia(chegada(i)).slice(0, 5)}</${Selo}>`}
                ${faltaFoto(i) && html`<${Selo} tom="alerta">${temCod(i) ? 'falta foto' : 'falta foto e código'}</${Selo}>`}
                ${temCod(i) ? html`<span class="linha-cod">${codTxt(i)}</span>` : html`<span class="linha-nf">${(i.fotos || []).length} ${(i.fotos || []).length === 1 ? 'foto' : 'fotos'}</span>`}
              </span>
            </button>`)}</div></div>
        </section>`)}
        ${!grupos.length && html`<p class="fila-nada">${q ? `Nada encontrado para “${q}”.` : vazio.titulo}</p>`}
      </div>
    </aside>
    <section class="mesa">
      ${item && html`<button class="bt bt-liso bt-p mesa-voltar" onClick=${() => setSel(null)}><${Ico} n="voltar" s=${16}/> Voltar para a lista</button>`}
      ${item ? html`<${Ficha} item=${item} modo=${modo} aoResolver=${aoResolver}/>`
        : modo === 'espera' ? html`<${VisaoGeral} grupos=${porMarca(lista)} novos=${novos} total=${lista.length} abrir=${setSel}/>`
        : lista.length ? html`<${Vazio} icone="foto" titulo=${vazio.escolha} texto="Selecione uma referência na lista ao lado para ver as fotos e os detalhes."/>`
        : html`<${Vazio} icone="check" titulo=${vazio.titulo} texto=${vazio.texto}/>`}
    </section>
  </div>`;
}

/* ---------- Histórico (somente leitura) ---------- */
function Historico() {
  const s = useStore();
  const [q, setQ] = useState(ui.buscaInicial || ''), [marca, setMarca] = useState(''), [periodo, setPeriodo] = useState(30), [sit, setSit] = useState('');
  const situacao = () => 'site';
  // só entra no histórico o que já foi feito: marcado como feito, enviado ao site ou enviado ao Atacado
  const base = useMemo(() => s.itens.filter(i => i.status === 'feito' || i.enviadoSite || i.enviadoAtacado), [s.itens]);
  const marcas = useMemo(() => [...new Set(base.map(i => i.marca))].sort(), [base]);
  const lista = useMemo(() => {
    const corte = periodo ? Date.now() - periodo * 864e5 : 0;
    return base.filter(i => bate(i, q) && (!marca || i.marca === marca) && (!sit || situacao(i) === sit) && (i.feitoEm || i.respondidoEm || 0) >= corte)
      .sort((a, b) => (b.respondidoEm || 0) - (a.respondidoEm || 0));
  }, [base, q, marca, periodo, sit]);
  const dias = useMemo(() => { const m = new Map(); for (const i of lista) { const k = new Date(i.respondidoEm || i.feitoEm || 0).toDateString(); if (!m.has(k)) m.set(k, []); m.get(k).push(i); } return [...m.values()]; }, [lista]);
  const rot = { site: 'No site', naosei: 'Sem código', aguardando: 'Aguardando publicação' };
  const csv = () => {
    const c = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const linhas = [['Marca', 'Referência', 'Código', 'Situação', 'Faltam fotos', 'Código enviado em', 'Entrou no site em', 'Observação'].map(c).join(';'),
      ...lista.map(i => [i.marca, i.ref, codTxt(i), rot[situacao(i)], faltaFoto(i) ? 'sim' : 'não', i.respondidoEm ? dia(i.respondidoEm) + ' ' + hora(i.respondidoEm) : '', i.feitoEm ? dia(i.feitoEm) + ' ' + hora(i.feitoEm) : '', i.obs].map(c).join(';'))];
    baixar(`historico-codigos-${new Date().toISOString().slice(0, 10)}.csv`, '﻿' + linhas.join('\r\n'), 'text/csv;charset=utf-8');
    ui.aviso(`Planilha exportada com ${lista.length} ${lista.length === 1 ? 'linha' : 'linhas'}`);
  };
  return html`<div class="hist">
    <div class="barra">
      <div class="busca"><${Ico} n="busca" s=${16}/><input data-busca placeholder="Buscar referência, marca, código ou observação" value=${q} onInput=${e => setQ(e.target.value)}/><kbd>/</kbd></div>
      <select class="sel" value=${marca} onChange=${e => setMarca(e.target.value)} aria-label="Marca"><option value="">Todas as marcas</option>${marcas.map(m => html`<option value=${m}>${m}</option>`)}</select>
      <div class="segmento" role="group" aria-label="Período">${[[7, '7 dias'], [30, '30 dias'], [90, '90 dias'], [0, 'Tudo']].map(([v, r]) => html`<button class=${periodo === v ? 'on' : ''} onClick=${() => setPeriodo(v)}>${r}</button>`)}</div>
      <button class="bt bt-contorno" onClick=${csv} disabled=${!lista.length}><${Ico} n="baixar"/> Exportar CSV</button>
    </div>
    ${!lista.length ? html`<${Vazio} icone="historico" titulo="Nada neste filtro" texto="Aqui só aparecem os produtos já feitos. Mude o período, a marca ou a busca para ver outros."/>` : html`
    <div class="tabela-rolo"><table class="tabela">
      <thead><tr><th></th><th>Marca</th><th>Referência</th><th>Código</th><th>Situação</th><th>Enviado</th><th>No site</th><th>Observação</th></tr></thead>
      ${dias.map(d => html`<tbody key=${d[0].id}>
        <tr class="tabela-dia"><td colspan="8"><b>${diaLongo(d[0].respondidoEm || d[0].feitoEm)}</b><span>${d.length} ${d.length === 1 ? 'código' : 'códigos'}</span></td></tr>
        ${d.map(i => html`<tr key=${i.id}>
          <td><${Foto} src=${i.fotos && i.fotos[0]} onClick=${() => ui.ampliar(i.fotos, 0, `${i.marca} ${i.ref}`)}/></td>
          <td>${i.marca}</td><td><b>${i.ref}</b></td>
          <td>${temCod(i) ? html`<${Etiqueta} item=${i} onCopiar=${() => ui.aviso('Código copiado')}/>` : '—'}</td>
          <td><${Selo} tom=${{ site: 'ok', naosei: 'neutro', aguardando: 'azul' }[situacao(i)]}>${rot[situacao(i)]}</${Selo}></td>
          <td class="num">${dia(i.respondidoEm)} <small>${hora(i.respondidoEm)}</small></td>
          <td class="num">${i.feitoEm ? html`${dia(i.feitoEm)} <small>${hora(i.feitoEm)}</small>` : '—'}</td>
          <td class="obs">${i.obs || ''}</td>
        </tr>`)}
      </tbody>`)}
    </table></div>`}
  </div>`;
}

export function Escritorio({ tela, ir }) {
  const s = useStore();
  const listas = useMemo(() => ({
    espera: s.itens.filter(i => (i.status === 'pendente' || i.status === 'naosei') && !faltaFoto(i)),
    semfoto: s.itens.filter(i => i.status === 'respondido' && faltaFoto(i)),
    pend: s.itens.filter(i => pendencia(i) && i.status !== 'rascunho')
  }), [s.itens]);
  const cab = {
    espera: ['Esperando código', 'Abra uma referência, confira as fotos e digite o código.'],
    semfoto: ['Faltam só as fotos', 'O código já foi informado. Só aviso: as fotos são confirmadas no painel.'],
    pend: ['Pendências', 'Tudo o que está parado sem código, separado pelo que falta.'],
    hist: ['Histórico', 'Só os produtos que já foram feitos e publicados. Aqui nada é alterado.']
  }[tela];
  return html`<div class="tela" key=${tela}>
    <header class="tela-cab"><h1>${cab[0]}</h1><p>${cab[1]}</p></header>
    ${tela === 'hist' ? html`<${Historico}/>`
      : html`<${Bancada} key=${tela} modo=${tela} ir=${ir} lista=${listas[tela]} vazio=${{
          espera: { titulo: 'Fila zerada', texto: '' },
          semfoto: { titulo: 'Nenhuma referência com código e sem foto', texto: 'Quando um produto já respondido for marcado com falta de foto, ele aparece aqui.', escolha: 'Escolha uma referência' },
          pend: { titulo: 'Nenhuma pendência', texto: 'Não há referência parada sem foto ou sem código.', escolha: 'Escolha uma pendência' }
        }[tela]}/>`}
  </div>`;
}
