import { html, render, useState, useEffect, useRef, useMemo, Ico, Rola, Letras, cx, pref, transicao, podeTransicao, Protecao, ligarEfeitos, semMovimento, faltaFoto, pendencia, atrasada, temCod, codTxt, ehHoje, bate, bip, notificar } from './lib.js';
import { store, useStore } from './store.js';
import { Escritorio } from './escritorio.js';
import { Painel, Login } from './painel.js';

import { ui, useUi } from './ui.js';

function Avisos() {
  const u = useUi();
  return html`<div class="avisos" role="status" aria-live="polite">${u.avisos.map(a => html`
    <div class=${'aviso aviso-' + a.tom} key=${a.id}>
      <span class="aviso-ico"><${Ico} n=${a.tom === 'erro' ? 'alerta' : a.tom === 'info' ? 'sino' : 'check'} s=${16} w=${2}/></span>
      <span>${a.texto}</span>
      ${a.acao && html`<button class="aviso-acao" onClick=${() => { a.acao.fn(); u.avisos = u.avisos.filter(x => x !== a); u.avisar(); }}>${a.acao.rotulo}</button>`}
    </div>`)}</div>`;
}

function Dialogo() {
  const u = useUi(), d = u.dialogo;
  const [v, setV] = useState({});
  useEffect(() => { if (d) setV(Object.fromEntries((d.campos || []).map(c => [c.nome, c.valor || '']))); }, [d]);
  if (!d) return null;
  const fechar = r => { u.dialogo = null; u.avisar(); d.ok(r); };
  const enviar = e => { e.preventDefault(); fechar(d.campos ? v : true); };
  return html`<div class="veu" onMouseDown=${e => e.target === e.currentTarget && fechar(null)}>
    <form class="dialogo" role="dialog" aria-modal="true" aria-label=${d.titulo} onSubmit=${enviar} onKeyDown=${e => e.key === 'Escape' && fechar(null)}>
      <h3>${d.titulo}</h3>
      ${d.texto && html`<p>${d.texto}</p>`}
      ${(d.campos || []).map((c, k) => html`<label class="campo"><span>${c.rotulo}</span>
        <input class=${cx('entrada', c.grande && 'entrada-codigo', c.brilho && 'entrada-brilho')} value=${v[c.nome] || ''} placeholder=${c.dica || ''} autofocus=${k === 0}
          ref=${el => { if (el && k === 0 && !el.dataset.f) { el.dataset.f = 1; setTimeout(() => { el.focus(); el.select(); }, 40); } }}
          onInput=${e => setV({ ...v, [c.nome]: e.target.value })}/></label>`)}
      <div class="dialogo-acoes">
        <button type="button" class="bt bt-liso" onClick=${() => fechar(null)}>${d.cancelar || 'Cancelar'}</button>
        ${d.extra && html`<button type="button" class="bt bt-liso" onClick=${() => fechar(d.extra.valor)}>${d.extra.rotulo}</button>`}
        <button type="submit" class=${cx('bt', d.perigo ? 'bt-perigo' : 'bt-cheio')} ref=${el => { if (el && !d.campos && !el.dataset.f) { el.dataset.f = 1; setTimeout(() => el.focus(), 40); } }}>${d.confirmar || 'Confirmar'}</button>
      </div>
    </form></div>`;
}

function Ampliacao() {
  const u = useUi(), z = u.zoom;
  useEffect(() => {
    if (!z) return;
    const k = e => {
      if (e.key === 'Escape') { u.zoom = null; u.avisar(); }
      if (e.key === 'ArrowRight') { u.zoom = { ...z, i: (z.i + 1) % z.fotos.length }; u.avisar(); }
      if (e.key === 'ArrowLeft') { u.zoom = { ...z, i: (z.i - 1 + z.fotos.length) % z.fotos.length }; u.avisar(); }
    };
    addEventListener('keydown', k, true); return () => removeEventListener('keydown', k, true);
  }, [z]);
  if (!z) return null;
  const ir = d => { u.zoom = { ...z, i: (z.i + d + z.fotos.length) % z.fotos.length }; u.avisar(); };
  return html`<div class="zoom" onClick=${() => { u.zoom = null; u.avisar(); }}>
    <button class="zoom-x" aria-label="Fechar"><${Ico} n="x" s=${22}/></button>
    ${z.fotos.length > 1 && html`<button class="zoom-seta zoom-esq" aria-label="Foto anterior" onClick=${e => { e.stopPropagation(); ir(-1); }}><${Ico} n="voltar" s=${22}/></button>`}
    <img key=${z.i} src=${z.fotos[z.i]} alt=${z.legenda} onClick=${e => e.stopPropagation()}/>
    ${z.fotos.length > 1 && html`<button class="zoom-seta zoom-dir" aria-label="Próxima foto" onClick=${e => { e.stopPropagation(); ir(1); }}><${Ico} n="seta" s=${22}/></button>`}
    <div class="zoom-pe" onClick=${e => e.stopPropagation()}><b>${z.legenda}</b>${z.fotos.length > 1 && html`<span>${z.i + 1} de ${z.fotos.length}</span>`}
      <div class="zoom-tira">${z.fotos.map((f, k) => html`<button class=${k === z.i ? 'on' : ''} onClick=${() => { u.zoom = { ...z, i: k }; u.avisar(); }}><img src=${f} alt=""/></button>`)}</div></div>
  </div>`;
}

function Paleta({ telas, irPara, soCodigos }) {
  const u = useUi(), s = useStore();
  const [q, setQ] = useState(''), [sel, setSel] = useState(0);
  useEffect(() => { if (u.paleta) { setQ(''); setSel(0); } }, [u.paleta]);
  const linhas = useMemo(() => {
    const t = telas.filter(x => !q || x.rotulo.toLowerCase().includes(q.toLowerCase())).map(x => ({ tipo: 'tela', ...x }));
    const r = q.length > 1 ? s.itens.filter(i => bate(i, q) && (soCodigos ? ['pendente', 'naosei'].includes(i.status) || (i.status === 'respondido' && faltaFoto(i)) : true)).slice(0, 7).map(i => ({ tipo: 'ref', item: i })) : [];
    return [...r, ...t];
  }, [q, telas, s.itens, u.paleta]);
  if (!u.paleta) return null;
  const fechar = () => { u.paleta = false; u.avisar(); };
  const usar = l => { if (!l) return; fechar(); if (l.tipo === 'tela') irPara(l.id); else irPara(l.item, true); };
  return html`<div class="veu veu-topo" onMouseDown=${e => e.target === e.currentTarget && fechar()}>
    <div class="paleta" role="dialog" aria-label="Busca geral">
      <div class="paleta-busca"><${Ico} n="busca"/><input autofocus placeholder="Buscar referência, marca, código ou tela" value=${q}
        ref=${el => el && setTimeout(() => el.focus(), 30)}
        onInput=${e => { setQ(e.target.value); setSel(0); }}
        onKeyDown=${e => {
          if (e.key === 'Escape') fechar();
          if (e.key === 'ArrowDown') { e.preventDefault(); setSel(Math.min(linhas.length - 1, sel + 1)); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setSel(Math.max(0, sel - 1)); }
          if (e.key === 'Enter') usar(linhas[sel]);
        }}/><kbd>Esc</kbd></div>
      <div class="paleta-lista">${linhas.map((l, k) => l.tipo === 'tela'
        ? html`<button class=${cx('paleta-linha', k === sel && 'on')} onMouseEnter=${() => setSel(k)} onClick=${() => usar(l)}><${Ico} n=${l.ico}/><span>${l.rotulo}</span><em>Abrir tela</em></button>`
        : html`<button class=${cx('paleta-linha', k === sel && 'on')} onMouseEnter=${() => setSel(k)} onClick=${() => usar(l)}>
            ${l.item.fotos && l.item.fotos[0] ? html`<img src=${l.item.fotos[0]} alt=""/>` : html`<${Ico} n="foto"/>`}
            <span><b>${l.item.ref}</b> ${l.item.marca}</span><em>${codTxt(l.item) || ROTULO_STATUS[l.item.status]}</em></button>`)}
        ${!linhas.length && html`<p class="paleta-nada">Nada encontrado para “${q}”.</p>`}</div>
    </div></div>`;
}
const ROTULO_STATUS = { rascunho: 'Rascunho', pendente: 'Aguardando código', naosei: 'Código não encontrado', respondido: 'Código recebido', feito: 'No site' };

/* ---------- Tema claro/escuro com abertura circular ---------- */
function useTema() {
  const [tema, setTema] = useState(() => pref.ler('tema', matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'));
  useEffect(() => { document.documentElement.dataset.tema = tema; pref.gravar('tema', tema); }, [tema]);
  const trocar = e => {
    const r = e.currentTarget.getBoundingClientRect(), novo = tema === 'claro' ? 'escuro' : 'claro';
    const raiz = document.documentElement;
    raiz.style.setProperty('--tx', r.left + r.width / 2 + 'px'); raiz.style.setProperty('--ty', r.top + r.height / 2 + 'px');
    if (!podeTransicao()) return setTema(novo);
    raiz.classList.add('trocando-tema');
    const t = document.startViewTransition(() => { raiz.dataset.tema = novo; setTema(novo); return new Promise(ok => setTimeout(ok, 30)); });
    t.ready.catch(() => {}); t.finished.catch(() => {}).finally(() => raiz.classList.remove('trocando-tema'));
  };
  return [tema, trocar];
}

/* ---------- Entrada: duas portas ---------- */
function Entrada({ escolher, numeros }) {
  const [sobre, setSobre] = useState(null);
  const portas = [
    { id: 'escritorio', nome: 'Códigos', frase: 'Preencher os códigos das fotos', detalhe: 'Aberto, sem senha', ico: 'mesa', n: numeros.espera, nTxt: 'esperando código' },
    { id: 'painel', nome: 'Meu painel', frase: 'Cadastrar produtos e publicar no site', detalhe: 'Entra com usuário e senha', ico: 'loja', n: numeros.codigos, nTxt: 'códigos para publicar' }
  ];
  return html`<main class="portaria">
    <header class="portaria-topo"><span class="marca-nome"><i class="marca-ponto"></i>Códigos das Fotos</span><span class="logo24 logo24-g" role="img" aria-label="Calçados 24h"><b>Calçados</b><i>24h</i></span></header>
    <div class=${cx('portas', sobre && 'portas-' + sobre)}>
      ${portas.map((p, k) => html`<button class=${'porta porta-' + p.id} onMouseEnter=${() => setSobre(p.id)} onMouseLeave=${() => setSobre(null)} onFocus=${() => setSobre(p.id)} onBlur=${() => setSobre(null)} onClick=${() => escolher(p.id)}>
        <span class="porta-fundo" aria-hidden="true"></span>
        <span class="porta-ico"><${Ico} n=${p.ico} s=${24}/></span>
        <span class="porta-nome"><${Letras} t=${p.nome} atraso=${650 + k * 180}/></span>
        <span class="porta-frase">${p.frase}</span>
        <span class="porta-pe"><span>${p.detalhe}</span><span class="porta-num"><b><${Rola} v=${p.n}/></b> ${p.nTxt}</span></span>
        <span class="porta-ir"><${Ico} n="seta" s=${22}/></span>
      </button>`)}
    </div>
    <div class="esteira" aria-hidden="true"><div>${[0, 1].map(() => html`<span>Produto cadastrado</span><i></i><span>Código das fotos preenchido</span><i></i><span>Publicado no site e no Atacado</span><i></i><span>Guardado no histórico</span><i></i>`)}</div></div>
  </main>`;
}

/* ---------- Barra de navegação flutuante ---------- */
function Doca({ telas, tela, ir }) {
  const ref = useRef(null);
  // centraliza a aba ativa rolando só a própria barra (sem mexer na rolagem da página)
  useEffect(() => { const d = ref.current, a = d && d.querySelector('.aba.on'); if (a && d.scrollWidth > d.clientWidth) d.scrollLeft = a.offsetLeft - (d.clientWidth - a.offsetWidth) / 2; }, [tela]);
  return html`<nav class="doca" aria-label="Telas" ref=${ref}>${telas.map(t => html`
    <button class=${cx('aba', t.id === tela && 'on', t.alerta && 'aba-alerta', t.destaque && 'aba-destaque')} onClick=${() => ir(t.id)} aria-current=${t.id === tela ? 'page' : null} title=${t.rotulo}>
      <${Ico} n=${t.ico}/><span class="aba-nome">${t.curto || t.rotulo}</span>
      ${t.n > 0 && html`<span class="aba-n"><${Rola} v=${t.n}/></span>`}
    </button>`)}</nav>`;
}

function Conexao() {
  const s = useStore();
  const tom = !s.online ? 'fora' : s.modo === 'supabase' ? 'on' : s.modo === 'demo' ? 'demo' : 'local';
  const txt = !s.online ? 'Sem internet' : s.modo === 'supabase' ? 'Online · Supabase' : s.modo === 'demo' ? 'Demonstração' : 'Modo local';
  return html`<span class=${'conexao conexao-' + tom} title=${s.modo === 'local' ? 'Os dados ficam só neste navegador' : txt}><i></i>${txt}</span>`;
}

/* ---------- Aplicação ---------- */
function App() {
  const s = useStore(), u = useUi();
  const fixo = useMemo(() => { const m = new URLSearchParams(location.search).get('modo'); return m === 'escritorio' || m === 'codigos' ? 'escritorio' : m === 'painel' ? m : null; }, []);
  const [areaEsc, setArea] = useState(pref.ler('area', null));
  // quem não está logado só enxerga a tela de preencher códigos; o painel abre por ?modo=painel (com login)
  const area = fixo || (s.user ? areaEsc : 'escritorio');
  const [telaE, setTelaE] = useState('espera'), [telaP, setTelaP] = useState('codigos');
  const [tema, trocarTema] = useTema();
  const [cortina, setCortina] = useState(true);
  useEffect(() => { const t = setTimeout(() => setCortina(false), semMovimento() ? 0 : 1250); return () => clearTimeout(t); }, []);

  const it = s.itens;
  const n = useMemo(() => {
    const pend = it.filter(i => i.status === 'pendente');
    return {
      espera: pend.filter(i => !faltaFoto(i)).length,
      semFoto: it.filter(i => i.status === 'respondido' && faltaFoto(i)).length,
      pendFotoE: it.filter(i => pendencia(i) && i.status !== 'rascunho').length,
      semFotoP: it.filter(i => i.status === 'respondido' && faltaFoto(i)).length,
      pendP: it.filter(pendencia).length,
      atrasadas: it.filter(atrasada).length,
      aguardando: it.filter(i => i.status === 'respondido' && !i.enviadoSite && !i.enviadoAtacado).length,
      hoje: it.filter(i => i.status === 'feito' && ehHoje(i.feitoEm)).length,
      fila: it.filter(i => ['rascunho', 'pendente', 'naosei'].includes(i.status) && !faltaFoto(i)).length,
      rascunhos: it.filter(i => i.status === 'rascunho').length,
      codigos: it.filter(i => i.status === 'respondido' && !faltaFoto(i) && !(i.enviadoSite && !i.enviadoAtacado)).length,
      novos: it.filter(i => i.status === 'respondido' && i.visto === false && !faltaFoto(i)).length,
      pendFotoP: it.filter(i => faltaFoto(i) && i.status !== 'feito').length,
      conferir: it.filter(i => faltaFoto(i) && i.fotosEnviadas && i.status !== 'feito').length,
      lembretes: it.filter(i => i.status === 'respondido' && i.enviadoSite && !i.enviadoAtacado).length,
      pendTotal: pend.length
    };
  }, [it]);

  const telasE = [
    { id: 'espera', rotulo: 'Esperando código', curto: 'Esperando código', ico: 'relogio', n: n.espera },
    { id: 'semfoto', rotulo: 'Faltam só as fotos', curto: 'Faltam fotos', ico: 'foto', n: n.semFoto },
    { id: 'pend', rotulo: 'Pendências', ico: 'alerta', n: n.pendFotoE, alerta: n.pendFotoE > 0 }
  ];
  const telasP = [
    { id: 'novo', rotulo: 'Novo produto', curto: 'Novo', ico: 'mais', destaque: true },
    { id: 'espera', rotulo: 'Esperando código', curto: 'Falta preencher', ico: 'relogio', n: n.fila },
    { id: 'codigos', rotulo: 'Códigos recebidos', curto: 'Códigos recebidos', ico: 'etiqueta', n: n.codigos, alerta: n.novos > 0 },
    { id: 'semfoto', rotulo: 'Faltam só as fotos', curto: 'Faltam fotos', ico: 'foto', n: n.semFotoP, alerta: n.semFotoP > 0 },
    { id: 'pend', rotulo: 'Pendências', ico: 'alerta', n: n.pendP, alerta: n.pendP > 0 },
    { id: 'lembretes', rotulo: 'Lembretes do Atacado', curto: 'Atacado', ico: 'sino', n: n.lembretes },
    { id: 'hoje', rotulo: 'Feitos hoje', curto: 'Hoje', ico: 'check', n: n.hoje },
    { id: 'hist', rotulo: 'Histórico', ico: 'historico' },
    { id: 'config', rotulo: 'Configurações', curto: 'Ajustes', ico: 'engrenagem', fora: true }
  ];
  const logado = area === 'painel' && s.user;
  const telas = area === 'escritorio' ? telasE : logado ? telasP : [];
  const tela = area === 'escritorio' ? telaE : telaP;
  const ir = id => transicao(() => { ui.buscaInicial = ''; (area === 'escritorio' ? setTelaE : setTelaP)(id); scrollTo({ top: 0 }); });
  const irPara = (alvo, ehItem) => {
    if (!ehItem) return ir(alvo);
    const i = alvo; ui.buscaInicial = i.ref;
    const destino = area === 'escritorio'
      ? (i.status === 'pendente' || i.status === 'naosei' ? (faltaFoto(i) ? 'pend' : 'espera') : 'semfoto')
      : (i.status === 'feito' ? 'hist' : faltaFoto(i) ? (temCod(i) ? 'semfoto' : 'pend') : i.status === 'respondido' ? (i.enviadoSite && !i.enviadoAtacado ? 'lembretes' : 'codigos') : 'espera');
    transicao(() => (area === 'escritorio' ? setTelaE : setTelaP)(destino));
  };
  const escolher = a => transicao(() => { setArea(a); pref.gravar('area', a); });

  // Título da aba com o que está pendente + avisos de chegada
  useEffect(() => {
    const qt = area === 'escritorio' ? n.pendTotal : area === 'painel' ? n.novos : 0;
    document.title = (qt ? `(${qt}) ` : '') + 'Códigos das Fotos · Calçados 24h';
  }, [area, n.pendTotal, n.novos]);
  useEffect(() => {
    const f = (tipo, i) => {
      const som = pref.ler('som', true);
      if (area === 'escritorio' && tipo === 'chegou-produto') { ui.aviso(`Produto novo: ${i.marca} ${i.ref}`, 'info'); som && bip(740); notificar('Produto novo esperando código', `${i.marca} ${i.ref}`); }
      if (area === 'escritorio' && tipo === 'no-site') ui.aviso(`${i.marca} ${i.ref} já está no site`);
      if (area === 'painel' && tipo === 'chegou-codigo') { ui.aviso(`Código de ${i.marca} ${i.ref}: ${codTxt(i)}`, 'info'); som && bip(980); notificar('Código novo recebido', `${i.marca} ${i.ref} — ${codTxt(i)}`); }
      if (area === 'painel' && tipo === 'fotos-enviadas') ui.aviso(`As fotos de ${i.marca} ${i.ref} foram enviadas. Confira o recebimento.`, 'info');
    };
    s.eventos.add(f); return () => s.eventos.delete(f);
  }, [area]);
  useEffect(() => { if (s.erro) ui.aviso(s.erro, 'erro'); }, [s.erro]);

  // Atalhos gerais
  useEffect(() => {
    const k = e => {
      const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ui.paleta = !ui.paleta; ui.avisar(); return; }
      if (e.key === '/' && !digitando && !ui.dialogo && !ui.zoom) { const b = document.querySelector('[data-busca]'); if (b) { e.preventDefault(); b.focus(); b.select(); } }
      if (e.key === 'Escape' && digitando && e.target.matches('[data-busca]')) e.target.blur();
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);

  const nPend = area === 'escritorio' ? n.pendFotoE : n.pendP;
  const contadores = area === 'escritorio'
    ? [['esperando código', n.espera, 'laranja', 'espera'], ['faltam só as fotos', n.semFoto, 'azul', 'semfoto'], ['pendências sem código', n.pendFotoE, 'amarelo', 'pend']]
    : [['aguardando código', it.filter(i => i.status === 'pendente').length, 'laranja', 'espera'], ['códigos para publicar', n.codigos, 'verde', 'codigos'], ['faltam só as fotos', n.semFotoP, 'azul', 'semfoto'], ['pendências sem código', n.pendP, 'amarelo', 'pend']];

  return html`
    ${cortina && html`<div class="cortina" aria-hidden="true">${[0, 1, 2, 3, 4].map(k => html`<i style=${`animation-delay:${k * 70}ms`}></i>`)}<b>Códigos das Fotos</b></div>`}
    ${!s.online && html`<div class="faixa faixa-fora"><${Ico} n="wifi" s=${16}/> Este aparelho está sem internet. O que você fizer agora pode não ser salvo.</div>`}
    ${s.modo === 'demo' && html`<div class="faixa faixa-demo">Demonstração com dados fictícios — nada do que você fizer aqui é salvo.</div>`}
    ${s.modo === 'local' && s.usoLocal > .7 && html`<div class="faixa faixa-fora"><${Ico} n="alerta" s=${16}/> O armazenamento deste navegador está ${Math.round(s.usoLocal * 100)}% cheio. Faça um backup e apague itens antigos.</div>`}
    ${!s.pronto ? html`<div class="carregando"><span></span><p>Abrindo a fila…</p></div>`
      : !area ? html`<${Entrada} escolher=${escolher} numeros=${n}/>`
      : html`
      <header class="topo">
        <button class="marca-nome" onClick=${() => !fixo && s.user && transicao(() => { setArea(null); pref.gravar('area', null); })} disabled=${!!fixo || !s.user} title=${fixo || !s.user ? '' : 'Trocar de área'}><i class="marca-ponto"></i>Códigos das Fotos</button>
        <span class="logo24 logo24-topo" role="img" aria-label="Calçados 24h"><b>Calçados</b><i>24h</i></span>
        ${!fixo && s.user && html`<div class="troca" role="tablist">
          <button class=${area === 'escritorio' ? 'on' : ''} onClick=${() => escolher('escritorio')}>Preencher códigos</button>
          <button class=${area === 'painel' ? 'on' : ''} onClick=${() => escolher('painel')}>Meu painel</button>
          <span class="troca-fundo" style=${`transform:translateX(${area === 'painel' ? 100 : 0}%)`}></span></div>`}
        <div class="topo-fim">
          <button class="busca-geral" onClick=${() => { ui.paleta = true; ui.avisar(); }}><${Ico} n="busca" s=${16}/><span>Buscar</span><kbd>Ctrl K</kbd></button>
          <${Conexao}/>
          <button class=${'tema tema-' + tema} onClick=${trocarTema} role="switch" aria-checked=${tema === 'escuro'} aria-label="Trocar tema claro ou escuro" title=${tema === 'claro' ? 'Mudar para o tema escuro' : 'Mudar para o tema claro'}><span class="tema-lado"><${Ico} n="sol" s=${16}/><em>Claro</em></span><span class="tema-lado"><${Ico} n="lua" s=${16}/><em>Escuro</em></span><i></i></button>
          ${logado && html`<button class=${cx('bt-ico', telaP === 'config' && 'bt-ico-on')} onClick=${() => ir('config')} aria-label="Configurações" title="Configurações"><${Ico} n="engrenagem"/></button>`}
          ${logado && html`<button class="usuario" onClick=${async () => { if (await ui.perguntar({ titulo: 'Sair do painel?', texto: `Você está como ${s.user.usuario}.`, confirmar: 'Sair' })) s.sair(); }} title="Sair"><span>${(s.user.usuario || '?')[0].toUpperCase()}</span><${Ico} n="sair" s=${16}/></button>`}
        </div>
      </header>
      ${(area === 'escritorio' || logado) && html`<section class="placar" aria-label="Resumo" style=${`--n:${contadores.length}`}>${contadores.map(([r, v, c, alvo]) => !alvo ? html`<div class=${'placar-item placar-' + c}><b><${Rola} v=${v}/></b><span>${r}</span></div>` : html`<button class=${cx('placar-item placar-' + c, tela === alvo && 'on')} onClick=${() => ir(alvo)} title=${'Abrir: ' + r}><b><${Rola} v=${v}/></b><span>${r}</span><i class="placar-ir"><${Ico} n="seta" s=${16}/></i></button>`)}</section>`}
      ${(area === 'escritorio' || logado) && nPend > 0 && tela !== 'pend' && html`<button class="alerta-pend" onClick=${() => ir('pend')}>
        <span class="alerta-pend-ico"><${Ico} n="alerta" s=${20} w=${2}/></span>
        <span class="alerta-pend-txt"><b><${Rola} v=${nPend}/> ${nPend === 1 ? 'pendência sem código' : 'pendências sem código'}</b><small>${[nPend - n.atrasadas > 0 && `${nPend - n.atrasadas} ${nPend - n.atrasadas === 1 ? 'falta' : 'faltam'} fotos e código`, n.atrasadas > 0 && `${n.atrasadas} com as fotos aqui, ${n.atrasadas === 1 ? 'falta' : 'faltam'} só o código`].filter(Boolean).join(' · ')}</small></span>
        <span class="alerta-pend-ir">Ver pendências <${Ico} n="seta" s=${16}/></span>
      </button>`}
      <main class="palco" key=${area}>
        <${Protecao} key=${area + tela}>${area === 'escritorio' ? html`<${Escritorio} tela=${telaE} ir=${ir}/>`
          : logado ? html`<${Painel} tela=${telaP} ir=${ir} n=${n}/>` : html`<${Login}/>`}</${Protecao}>
      </main>
      ${telas.length > 0 && html`<${Doca} telas=${telas.filter(t => !t.fora)} tela=${tela} ir=${ir}/>`}
      <${Paleta} telas=${telas} irPara=${irPara} soCodigos=${area === 'escritorio'}/>`}
    <${Ampliacao}/><${Dialogo}/><${Avisos}/>`;
}

ligarEfeitos();
store.iniciar();
render(html`<${App}/>`, document.getElementById('app'));
