// Dados: Supabase (tempo real), modo local (só neste navegador) ou demonstração (?demo=1).
import { uid, hojeTxt, useState, useEffect } from './lib.js';
import { dadosDemo } from './demo.js';

const K_ITENS = 'codigos-fotos-v1', K_FINS = 'codigos-fotos-fim-v1', K_USERS = 'codigos-fotos-usuarios-v1', K_SESSAO = 'codigos-fotos-sessao-v1';
const lerLS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const ouvintes = new Set();
let fila = Promise.resolve();

export const store = {
  itens: [], fins: [], user: null, usuarios: [],
  modo: 'carregando',            // 'supabase' | 'local' | 'demo'
  pronto: false, online: navigator.onLine, erro: '', usoLocal: 0,
  sb: null, cfg: null, eventos: new Set(),

  assinar(f) { ouvintes.add(f); return () => ouvintes.delete(f); },
  avisar() { ouvintes.forEach(f => f()); },
  emitir(tipo, dado) { this.eventos.forEach(f => f(tipo, dado)); },

  async iniciar() {
    addEventListener('online', () => { this.online = true; this.avisar(); });
    addEventListener('offline', () => { this.online = false; this.avisar(); });
    const demo = window.CF_DEMO === true || new URLSearchParams(location.search).get('demo') === '1';
    if (demo) {
      this.modo = 'demo'; this.itens = dadosDemo(); this.user = { usuario: 'demonstração' };
      this.pronto = true; return this.avisar();
    }
    const cfg = window.CF_CONFIG;
    if (cfg && cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
      try {
        this.cfg = cfg;
        this.sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
        const { data: s } = await this.sb.auth.getSession();
        if (s && s.session) await this.carregarPerfil(s.session.user);
        const { data, error } = await this.sb.from('itens').select('id,doc');
        if (error) throw error;
        this.itens = data.map(r => ({ ...r.doc, id: r.id }));
        const fr = await this.sb.from('fins').select('em');
        this.fins = (fr.data || []).map(r => +r.em);
        this.sb.channel('cf-itens')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'itens' }, p => this.remoto(p))
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'fins' }, p => { this.fins = [...this.fins, +p.new.em]; this.avisar(); })
          .subscribe();
        this.modo = 'supabase'; this.pronto = true; return this.avisar();
      } catch (e) { console.warn('Supabase indisponível, usando modo local:', e); this.sb = null; }
    }
    this.modo = 'local';
    this.itens = lerLS(K_ITENS, []); this.fins = lerLS(K_FINS, []); this.usuarios = lerLS(K_USERS, []);
    const sessao = lerLS(K_SESSAO, null);
    if (sessao && this.usuarios.some(u => u.usuario === sessao)) this.user = { usuario: sessao };
    addEventListener('storage', e => {
      if (e.key === K_ITENS) { const antes = this.itens; this.itens = lerLS(K_ITENS, []); this.comparar(antes, this.itens); this.avisar(); }
      if (e.key === K_FINS) { this.fins = lerLS(K_FINS, []); this.avisar(); }
    });
    this.medirUso(); this.pronto = true; this.avisar();
  },

  // Mudança que chegou de outro aparelho
  remoto(p) {
    const antes = this.itens;
    if (p.eventType === 'DELETE') this.itens = this.itens.filter(i => i.id !== p.old.id);
    else {
      const novo = { ...p.new.doc, id: p.new.id };
      this.itens = this.itens.some(i => i.id === novo.id) ? this.itens.map(i => i.id === novo.id ? novo : i) : [...this.itens, novo];
    }
    this.comparar(antes, this.itens); this.avisar();
  },
  comparar(antes, depois) {
    const mapa = new Map(antes.map(i => [i.id, i]));
    for (const i of depois) {
      const a = mapa.get(i.id);
      if (i.status === 'pendente' && (!a || a.status !== 'pendente')) this.emitir('chegou-produto', i);
      if (i.status === 'respondido' && a && a.status === 'pendente') this.emitir('chegou-codigo', i);
      if (i.status === 'feito' && a && a.status !== 'feito') this.emitir('no-site', i);
      if (i.fotosEnviadas && a && !a.fotosEnviadas) this.emitir('fotos-enviadas', i);
    }
  },

  /* ----- gravação ----- */
  persistir(up = [], del = []) {
    if (this.modo === 'demo') return;
    if (this.modo === 'local') {
      try { localStorage.setItem(K_ITENS, JSON.stringify(this.itens)); this.erro = ''; }
      catch { this.erro = 'O armazenamento deste navegador está cheio. Faça um backup em Configurações e apague itens antigos.'; }
      return this.medirUso();
    }
    fila = fila.then(async () => {
      try {
        if (up.length) {
          if (this.user) { const r = await this.sb.from('itens').upsert(up.map(d => ({ id: d.id, doc: d }))); if (r.error) throw r.error; }
          else for (const d of up) { const r = await this.sb.from('itens').update({ doc: d, atualizado: new Date().toISOString() }).eq('id', d.id); if (r.error) throw r.error; }
        }
        if (del.length) { const r = await this.sb.from('itens').delete().in('id', del); if (r.error) throw r.error; }
        if (this.erro) { this.erro = ''; this.avisar(); }
      } catch (e) { this.erro = 'Não foi possível salvar: ' + (e.message || e) + '. Confira a internet e tente de novo.'; this.avisar(); }
    });
  },
  medirUso() {
    try { let n = 0; for (const k in localStorage) if (Object.hasOwn(localStorage, k)) n += localStorage[k].length; this.usoLocal = Math.min(1, n * 2 / (5 * 1024 * 1024)); } catch { this.usoLocal = 0; }
  },

  novo(p) {
    return { id: uid(), marca: (p.marca || '').trim().toUpperCase(), ref: (p.ref || '').trim(), nota: p.nota || '', notaPainel: '', motivoFoto: p.motivoFoto || '', valores: p.valores || [], data: p.data || hojeTxt(), fotos: p.fotos || [], status: p.status || 'rascunho', origem: p.origem || 'avulso', cadastradoEm: Date.now(), criado: Date.now(), codigo: '', obs: '', visto: true };
  },
  adicionar(lista) {
    const novos = lista.map(p => this.novo(p));
    this.itens = [...this.itens, ...novos]; this.persistir(novos); this.avisar(); return novos;
  },
  mudar(id, patch) { this.mudarVarios([id], patch); },
  mudarVarios(ids, patch) {
    const set = new Set(ids), up = [];
    this.itens = this.itens.map(i => { if (!set.has(i.id)) return i; const n = { ...i, ...(typeof patch === 'function' ? patch(i) : patch) }; up.push(n); return n; });
    this.persistir(up); this.avisar();
  },
  apagar(ids) {
    const set = new Set(ids);
    this.itens = this.itens.filter(i => !set.has(i.id)); this.persistir([], [...set]); this.avisar();
  },
  registrarFim() {
    const t = Date.now(); this.fins = [...this.fins, t];
    if (this.modo === 'supabase') this.sb.from('fins').insert({ em: t }).then(() => {});
    if (this.modo === 'local') localStorage.setItem(K_FINS, JSON.stringify(this.fins));
  },

  /* ----- fotos: reduz para no máximo 1000 px antes de guardar ----- */
  async lerFotos(arquivos) {
    const out = [];
    for (const f of Array.from(arquivos || []).filter(a => a.type.startsWith('image/'))) {
      const url = await reduzir(f);
      if (!url) continue;
      if (this.modo === 'supabase') {
        try {
          const blob = await (await fetch(url)).blob(), caminho = Date.now() + '-' + uid() + '.jpg';
          const r = await this.sb.storage.from('fotos').upload(caminho, blob, { contentType: 'image/jpeg' });
          if (r.error) throw r.error;
          out.push(this.sb.storage.from('fotos').getPublicUrl(caminho).data.publicUrl);
        } catch (e) { this.erro = 'Não foi possível enviar a foto: ' + (e.message || e); this.avisar(); }
      } else out.push(url);
    }
    return out;
  },

  /* ----- acessos ----- */
  email(u) { return u + '@' + ((this.cfg && this.cfg.dominioEmail) || 'calcados24h.app'); },
  async carregarPerfil(authUser) {
    const { data } = await this.sb.from('perfis').select('id,usuario,papel').eq('id', authUser.id).maybeSingle();
    this.user = { id: authUser.id, usuario: (data && data.usuario) || (authUser.email || '').split('@')[0] };
  },
  async entrar(usuario, senha) {
    const u = usuario.trim().toLowerCase();
    if (this.modo === 'demo') { this.user = { usuario: u || 'demonstração' }; this.avisar(); return ''; }
    if (this.modo === 'supabase') {
      const { data, error } = await this.sb.auth.signInWithPassword({ email: this.email(u), password: senha });
      if (error) return 'Usuário ou senha não conferem.';
      await this.carregarPerfil(data.user); this.avisar(); return '';
    }
    if (!this.usuarios.length) {
      const e = validarAcesso(u, senha); if (e) return e;
      this.usuarios = [{ id: uid(), usuario: u, senha: await resumo(senha) }]; localStorage.setItem(K_USERS, JSON.stringify(this.usuarios));
    } else {
      const x = this.usuarios.find(a => a.usuario === u);
      if (!x || x.senha !== await resumo(senha)) return 'Usuário ou senha não conferem.';
    }
    this.user = { usuario: u }; localStorage.setItem(K_SESSAO, JSON.stringify(u)); this.avisar(); return '';
  },
  async sair() {
    if (this.modo === 'supabase') await this.sb.auth.signOut();
    if (this.modo === 'local') localStorage.removeItem(K_SESSAO);
    this.user = null; this.avisar();
  },
  async listarAcessos() {
    if (this.modo === 'supabase') { const { data } = await this.sb.from('perfis').select('id,usuario,papel').order('usuario'); this.usuarios = data || []; }
    if (this.modo === 'demo') this.usuarios = [{ id: '1', usuario: 'demonstração' }, { id: '2', usuario: 'loja' }];
    this.avisar();
  },
  async criarAcesso(usuario, senha) {
    const u = usuario.trim().toLowerCase(), e = validarAcesso(u, senha);
    if (e) return e;
    if (this.usuarios.some(a => a.usuario === u)) return 'Já existe um acesso com esse usuário.';
    if (this.modo === 'demo') return 'Na demonstração nada é salvo.';
    if (this.modo === 'supabase') {
      // cliente separado para não trocar a sessão de quem está criando
      const tmp = window.supabase.createClient(this.cfg.supabaseUrl, this.cfg.supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'cf-tmp' } });
      const { data, error } = await tmp.auth.signUp({ email: this.email(u), password: senha });
      if (error || !data.user) return 'Não foi possível criar: ' + ((error && error.message) || 'tente de novo');
      const r = await this.sb.from('perfis').insert({ id: data.user.id, usuario: u, papel: 'admin' });
      if (r.error) return 'Acesso criado, mas o perfil não foi salvo: ' + r.error.message;
    } else {
      this.usuarios = [...this.usuarios, { id: uid(), usuario: u, senha: await resumo(senha) }];
      localStorage.setItem(K_USERS, JSON.stringify(this.usuarios));
    }
    await this.listarAcessos(); return '';
  },
  async removerAcesso(x) {
    if (this.modo === 'supabase') { const r = await this.sb.from('perfis').delete().eq('id', x.id); if (r.error) return r.error.message; }
    if (this.modo === 'local') { this.usuarios = this.usuarios.filter(a => a.id !== x.id); localStorage.setItem(K_USERS, JSON.stringify(this.usuarios)); }
    await this.listarAcessos(); return '';
  },

  /* ----- backup ----- */
  backup() { return JSON.stringify({ app: 'codigos-das-fotos', exportadoEm: new Date().toISOString(), itens: this.itens, fins: this.fins }, null, 1); },
  restaurar(txt) {
    const d = JSON.parse(txt), lista = Array.isArray(d) ? d : d.itens;
    if (!Array.isArray(lista) || lista.some(i => !i || !i.id || !('ref' in i))) throw new Error('Arquivo de backup inválido.');
    const novos = new Set(lista.map(i => i.id)), sumiram = this.itens.filter(i => !novos.has(i.id)).map(i => i.id);
    this.itens = lista; this.persistir(lista, sumiram); this.avisar(); return lista.length;
  }
};

const validarAcesso = (u, s) => !/^[a-z0-9._-]{3,}$/.test(u) ? 'O usuário precisa de pelo menos 3 letras, sem espaços.' : (s || '').length < 6 ? 'A senha precisa de pelo menos 6 caracteres.' : '';
async function resumo(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('cf:' + s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function reduzir(arquivo, max = 1000) {
  return new Promise(ok => {
    const img = new Image(), url = URL.createObjectURL(arquivo);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .86));
    };
    img.onerror = () => { URL.revokeObjectURL(url); ok(null); };
    img.src = url;
  });
}

export function useStore() {
  const [, set] = useState(0);
  useEffect(() => store.assinar(() => set(n => n + 1)), []);
  return store;
}
