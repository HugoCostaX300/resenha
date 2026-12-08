// Gera duas saídas a partir de src/: o artifact (página única) e o pacote PWA para hospedar.
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'src/index.html'), 'utf8');
const palavras = fs.readFileSync(path.join(__dirname, 'src/palavras.js'), 'utf8');
const perguntas = fs.readFileSync(path.join(__dirname, 'src/perguntas.js'), 'utf8');
const escalas = fs.readFileSync(path.join(__dirname, 'src/escalas.js'), 'utf8');
const numeros = fs.readFileSync(path.join(__dirname, 'src/numeros.js'), 'utf8');
const proibidas = fs.readFileSync(path.join(__dirname, 'src/proibidas.js'), 'utf8');
const crimes = fs.readFileSync(path.join(__dirname, 'src/crimes.js'), 'utf8');
const mentiras = fs.readFileSync(path.join(__dirname, 'src/mentiras.js'), 'utf8');
const manada = fs.readFileSync(path.join(__dirname, 'src/manada.js'), 'utf8');
const humor = fs.readFileSync(path.join(__dirname, 'src/humor.js'), 'utf8');
const descubra = fs.readFileSync(path.join(__dirname, 'src/descubra.js'), 'utf8');
const palanque = fs.readFileSync(path.join(__dirname, 'src/palanque.js'), 'utf8');
const quemdisse = fs.readFileSync(path.join(__dirname, 'src/quemdisse.js'), 'utf8');
const top5 = fs.readFileSync(path.join(__dirname, 'src/top5.js'), 'utf8');
const historias = fs.readFileSync(path.join(__dirname, 'src/historias.js'), 'utf8');
const [head, corpo] = src.split('<!--CORPO-->');

function montar(pwa) {
  let h = head.replace('<!--PWA_HEAD-->', pwa ? [
    '<link rel="manifest" href="manifest.webmanifest">',
    '<meta name="theme-color" content="#1c1631">',
    '<meta name="mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
    '<link rel="icon" type="image/png" href="icon-192.png">',
    '<link rel="apple-touch-icon" href="apple-touch-icon.png">'
  ].join('\n') : '');
  let b = corpo
    .replace('<!--LIBS_REDE-->', pwa ? '<script src="peerjs.min.js"></script>\n<script src="qrcode.js"></script>' : '')
    .replace('/*__PALAVRAS__*/', () => palavras)
    .replace('/*__PERGUNTAS__*/', () => perguntas)
    .replace('/*__ESCALAS__*/', () => escalas)
    .replace('/*__NUMEROS__*/', () => numeros)
    .replace('/*__PROIBIDAS__*/', () => proibidas)
    .replace('/*__CRIMES__*/', () => crimes)
    .replace('/*__MENTIRAS__*/', () => mentiras)
    .replace('/*__MANADA__*/', () => manada)
    .replace('/*__HUMOR__*/', () => humor)
    .replace('/*__DESCUBRA__*/', () => descubra)
    .replace('/*__PALANQUE__*/', () => palanque)
    .replace('/*__QUEMDISSE__*/', () => quemdisse)
    .replace('/*__TOP5__*/', () => top5)
    .replace('/*__HISTORIAS__*/', () => historias)
    .replace('/*__PWA__*/', pwa ? 'var PWA = true;' : 'var PWA = false;');
  if (!pwa) return h + '\n' + b;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}</style>
${h}
</head>
<body>
${b}
</body>
</html>
`;
}

// docs/ = app instalável (GitHub Pages publica esta pasta); dist/ = página única para prévia
const docs = path.join(__dirname, 'docs');
fs.mkdirSync(docs, { recursive: true });
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist/resenha.html'), montar(false));
fs.writeFileSync(path.join(docs, 'index.html'), montar(true));
for (const f of fs.readdirSync(path.join(__dirname, 'pwa-static'))) {
  fs.copyFileSync(path.join(__dirname, 'pwa-static', f), path.join(docs, f));
}
for (const f of ['palavras', 'perguntas', 'escalas', 'numeros', 'proibidas', 'crimes', 'mentiras', 'manada', 'humor', 'descubra', 'palanque', 'quemdisse', 'top5', 'historias']) {
  fs.copyFileSync(path.join(__dirname, 'src', f + '.js'), path.join(docs, f + '-fonte.js'));
}
// Truco Maldito: página própria em docs/truco/ (online com PeerJS + versão solo)
fs.mkdirSync(path.join(docs, 'truco'), { recursive: true });
for (const f of fs.readdirSync(path.join(__dirname, 'truco'))) {
  fs.copyFileSync(path.join(__dirname, 'truco', f), path.join(docs, 'truco', f));
}
console.log('ok', fs.statSync(path.join(docs, 'index.html')).size, 'bytes');
