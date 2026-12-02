// Avisos na tela, perguntas de confirmação, ampliação de foto e busca geral (estado compartilhado).
import { useState, useEffect } from './lib.js';

const ouv = new Set();
export const ui = {
  avisos: [], dialogo: null, zoom: null, paleta: false, buscaInicial: '',
  avisar() { ouv.forEach(f => f()); },
  aviso(texto, tom = 'ok', acao) {
    const a = { id: Math.random(), texto, tom, acao };
    this.avisos = [...this.avisos.slice(-3), a]; this.avisar();
    setTimeout(() => { this.avisos = this.avisos.filter(x => x !== a); this.avisar(); }, acao ? 6500 : 3400);
  },
  // { titulo, texto, confirmar, cancelar, perigo, extra, campos:[{nome,rotulo,valor,grande,dica}] } → valores, true ou null
  perguntar(o) { return new Promise(ok => { this.dialogo = { ...o, ok }; this.avisar(); }); },
  ampliar(fotos, i = 0, legenda = '') { if (fotos && fotos.length) { this.zoom = { fotos, i, legenda }; this.avisar(); } }
};
export function useUi() {
  const [, s] = useState(0);
  useEffect(() => { const f = () => s(n => n + 1); ouv.add(f); return () => ouv.delete(f); }, []);
  return ui;
}
