// Uso: node tools/validar.mjs   (na raiz do site) — confere data.js e os arquivos de slides.
import fs from 'fs'; import vm from 'vm';
const TIPOS = ['capa','topicos','resumo','destaque','passos','codigo','tabela','duas-colunas','pergunta','imagem'];
const OBRIG = { capa:['titulo'], topicos:['itens'], resumo:['itens'], destaque:['texto'], passos:['passos'], codigo:['codigo'], tabela:['colunas','linhas'], 'duas-colunas':['esquerda','direita'], pergunta:['pergunta','resposta'], imagem:['src','alt'] };
const erros = [], err = m => erros.push(m);
const w = {}; vm.runInNewContext(fs.readFileSync('assets/data.js','utf8'), { window: w });
const usados = new Set();
for (const a of w.CURSO.aulas) {
  const ex = a.atividades?.map(t => t.id) || [];
  for (const d of a.slides || []) {
    usados.add(d); const f = `assets/${d}.js`;
    if (!fs.existsSync(f)) { err(`Aula ${a.id}: falta ${f}`); continue; }
    let reg; vm.runInNewContext(fs.readFileSync(f,'utf8'), { registrarSlides: o => reg = o });
    if (!reg) { err(`${f}: não chama registrarSlides`); continue; }
    if (reg.id !== d) err(`${f}: id "${reg.id}" difere do nome do arquivo`);
    reg.slides.forEach((s, k) => {
      if (!TIPOS.includes(s.tipo)) return err(`${f} slide ${k+1}: tipo "${s.tipo}" desconhecido`);
      for (const im of [s.src, s.esquerda?.imagem, s.direita?.imagem, s.resposta?.imagem].filter(Boolean)) if (!fs.existsSync(im)) err(`${f} slide ${k+1}: imagem "${im}" não encontrada`);
      for (const c of OBRIG[s.tipo]) if (s[c] == null) err(`${f} slide ${k+1} (${s.tipo}): falta "${c}"`);
    });
  }
  for (const t of a.atividades || []) {
    if (!t.url) err(`Aula ${a.id}: atividade "${t.id}" sem url`);
    else if (!/^https?:/.test(t.url) && !fs.existsSync(t.url)) err(`Aula ${a.id}: arquivo da atividade "${t.id}" não encontrado (${t.url})`);
  }
  for (const t of a.atividades || []) if (t.resposta && !/^https?:/.test(t.resposta) && !fs.existsSync(t.resposta)) err(`Aula ${a.id}: arquivo de resposta da atividade "${t.id}" não encontrado (${t.resposta})`);
  for (const s of a.cronograma || []) {
    if (s.deck && !(a.slides||[]).includes(s.deck)) err(`Aula ${a.id}: cronograma usa deck "${s.deck}" que não está em slides`);
    if (s.atividade && !ex.includes(s.atividade)) err(`Aula ${a.id}: cronograma usa atividade "${s.atividade}" inexistente`);
  }
}
for (const f of fs.readdirSync('assets')) if (/^aula\d+-slide\d+\.js$/.test(f) && !usados.has(f.slice(0,-3))) err(`${f}: não está listado em nenhuma aula do data.js`);
console.log(erros.length ? erros.map(e => '✗ ' + e).join('\n') : '✓ Tudo certo: data.js e slides consistentes.');
process.exit(erros.length ? 1 : 0);
