// Utilitários compartilhados: escape, formatação inline e realce de código Java.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Markup inline permitido nos textos: `código` e **negrito**
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const KW = 'public|private|protected|static|void|class|interface|record|enum|int|double|float|long|boolean|char|String|final|new|return|if|else|for|while|do|break|continue|switch|case|import|package|true|false|null|var|extends|implements|this|try|catch|throw|throws';
const HL = new RegExp(`(\\/\\/[^\\n]*)|(&quot;.*?&quot;)|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(${KW})\\b`, 'g');
const hl = code => esc(code).replace(HL, (m, c, s, n) => `<i class="${c ? 'c' : s ? 's' : n ? 'n' : 'k'}">${m}</i>`);
const par = t => [].concat(t).map(x => `<p>${fmt(x)}</p>`).join('');
