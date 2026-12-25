# Resenha — jogos de grupo

Dezesseis jogos num app só: **Boca Fechada** (mímica em times), **Dedo-Duro** (quem é mais provável de...), **Impostor** (todos sabem a palavra, menos um), **Termômetro** (dica numa escala), **Desenha Aí** (desenho na tela), **Passou do Ponto** (chute o número sem passar da resposta), **Leilão** (duplas disputam quem acerta com menos dicas, com o modo 5 palavras e 12 dicas), **Palavra Proibida** (dicas sem falar as palavras proibidas), **Crime** (mistérios resolvidos com perguntas de sim ou não), **Mentira Boa** (invente a mentira mais convincente), **Efeito Manada** (responda igual à maioria e fuja da vaca rosa), **Deus do Humor** (a resposta mais engraçada leva o ponto), **Descubra a Pergunta** (revele palavras e responda com o mínimo de pistas), **De 1 a 100** (encaixe palavras numa lista de 1 a 100), **Quem Sou Eu?** (celular na testa) e **Palanque** (debate absurdo de candidatos malucos). Ao abrir, o app pergunta quantas pessoas vão jogar e recomenda os jogos certos para esse grupo. Seis jogos também funcionam com cada um no seu celular.

Pasta pronta para virar app no Android. Depois da primeira abertura, o jogo roda sem internet.

## 1. Publicar (grátis, GitHub Pages)

1. Crie um repositório público no GitHub, por exemplo `resenha`.
2. Envie **todos os arquivos desta pasta** para a raiz do repositório (Add file > Upload files).
3. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`, e salve.
4. Em 1 ou 2 minutos o jogo fica em `https://SEU-USUARIO.github.io/resenha/`.

## 2. Instalar no celular (PWA)

Abra o link no Chrome do Android > menu ⋮ > "Instalar app" (ou "Adicionar à tela inicial").
O ícone aparece junto dos outros apps e abre em tela cheia, sem a barra do navegador.

## 3. Gerar um APK de verdade (opcional)

1. Acesse https://www.pwabuilder.com e cole o link do GitHub Pages.
2. Clique em "Package for stores" > Android > "Generate Package".
3. Baixe o .zip, extraia e instale o `.apk` no celular (permita "instalar apps de fontes desconhecidas").
   O mesmo pacote traz o `.aab`, usado para publicar na Google Play.

## Cada um no seu celular (modo em rede)

Mentira Boa, Impostor, Efeito Manada, Deus do Humor, Chute o número (o Passou do Ponto em rede) e Palanque também podem ser jogados com um celular por pessoa:

1. Todo mundo abre o Resenha instalado (pelo link do GitHub Pages).
2. Uma pessoa toca em **Cada um no seu celular** > **Criar sala**. Aparece um código de 4 letras e um QR code.
3. Os outros tocam em **Cada um no seu celular**, escrevem o nome e o código (ou leem o QR code com a câmera).
4. Quem criou a sala escolhe o jogo e toca em **Começar**.

Como funciona: o celular de quem criou a sala guarda o jogo e conversa direto com os outros (WebRTC).
A internet só é usada no começo, para os aparelhos se encontrarem, pelo servidor gratuito do PeerJS (0.peerjs.com).
Depois disso os dados vão direto de um celular para o outro, normalmente pelo próprio Wi-Fi.

Cuidados:
- Precisa de internet para conectar. No Wi-Fi de casa costuma funcionar bem. Em Wi-Fi de empresa ou alguns 4G a conexão pode falhar.
- O celular de quem criou a sala precisa ficar com o Resenha aberto. Se ele fechar sem querer, abra de novo e toque em **Retomar a sala**.
- Se alguém cair, o celular tenta voltar sozinho. Se não voltar, é só abrir o Resenha e tocar em **Voltar para a sala**. Entrar com o mesmo nome por outro celular ou navegador também recupera o lugar e os pontos.
- No meio do jogo, o botão de pessoas no canto de cima mostra quem está conectado. Quem criou a sala pode **Tirar** alguém que travou: se o jogo estava esperando só por essa pessoa, ele segue sozinho, e ela pode entrar de novo com o código sem perder os pontos.
- No **Truco Maldito online**, o botão **Mesa** (no topo, e também dentro da loja e da tela do copo) mostra quem está conectado. Quem criou a sala pode **Tirar** alguém: o lugar fica vago e o Diabo joga por ele até alguém sentar, a própria pessoa ou outra, entrando com o código.
- Esse modo não funciona na página de prévia do Claude, só no app instalado.
- No Efeito Manada, as respostas iguais são agrupadas sozinhas (sem ligar para acento, artigo ou plural). Se duas respostas com o mesmo sentido ficarem separadas, quem criou a sala junta antes de confirmar.

## Quem Sou Eu? (celular na testa)

O celular vai na testa, deitado, com a tela virada para o grupo. Incline para baixo quando acertar e para cima para passar. Também dá para tocar no lado direito (acertou) ou esquerdo (passar). No app instalado, a tela fica cheia e deitada sozinha. Se o acerto e o passar estiverem trocados no seu celular, ligue "Inverter a inclinação" nas opções do jogo.

## Arquivos

- `index.html` — o jogo inteiro (código + biblioteca de palavras embutida)
- `manifest.webmanifest` — nome, cores e ícones do app
- `sw.js` — guarda o jogo para funcionar sem internet
- `icon-*.png`, `apple-touch-icon.png` — ícones
- `peerjs.min.js` — biblioteca PeerJS 1.5.5 (MIT), usada no modo em rede
- `qrcode.js` — gerador de QR code de Kazuhiko Arase (MIT), usado para entrar na sala
- `palavras-fonte.js` — palavras do Boca Fechada em formato fácil de editar (não é carregado pelo jogo)
- `perguntas-fonte.js` — perguntas do Dedo-Duro, uma por linha (não é carregado pelo jogo)
- `escalas-fonte.js` — escalas do Termômetro, uma por linha no formato `Esquerda|Direita` (não é carregado pelo jogo)
- `numeros-fonte.js` — perguntas do Passou do Ponto, no formato `Pergunta|Resposta|Nota` (não é carregado pelo jogo)
- `proibidas-fonte.js` — cartas da Palavra Proibida, no formato `Palavra: 15 proibidas separadas por vírgula` (não é carregado pelo jogo)
- `crimes-fonte.js` — casos do Crime, com título, nível, situação, pista e solução (não é carregado pelo jogo)
- `mentiras-fonte.js` — curiosidades da Mentira Boa, no formato `pergunta com ____|verdade|mentira da casa` (não é carregado pelo jogo)
- `manada-fonte.js` — perguntas do Efeito Manada, uma por linha (não é carregado pelo jogo)
- `humor-fonte.js` — frases do Deus do Humor, uma por linha, com `____` onde entra a resposta (não é carregado pelo jogo)
- `descubra-fonte.js` — perguntas do Descubra a Pergunta, no formato `pergunta|resposta` (não é carregado pelo jogo)
- `palanque-fonte.js` — cartas do Palanque: personalidades, perguntas com `____` e lacunas (não é carregado pelo jogo)

## Editar palavras e perguntas

Em `palavras-fonte.js`, cada categoria tem três listas separadas por `|`:
`f` (fácil), `m` (médio) e `d` (difícil). Depois de editar, copie o conteúdo do arquivo
para dentro do `index.html`, no bloco `const BANCO = [...]`.

Em `perguntas-fonte.js`, cada baralho (Leve, Zoeira, Picante) tem uma pergunta por linha.
Depois de editar, copie o conteúdo para o bloco `const PERGUNTAS = [...]` do `index.html`.

Em `escalas-fonte.js`, cada linha é uma escala do Termômetro. Copie para o bloco `const ESCALAS` do `index.html`.

Em `numeros-fonte.js`, cada linha é `pergunta|resposta|nota`, e `# Nome` abre uma categoria. A resposta precisa ser um número inteiro. Copie para o bloco `const NUMEROS` do `index.html`.

Em `proibidas-fonte.js`, cada linha é uma carta com 15 proibidas, da mais óbvia para a menos óbvia: o nível fácil usa as 5 primeiras, o médio as 10 primeiras e o difícil todas. Copie para o bloco `const PROIBIDAS` do `index.html`.

Em `crimes-fonte.js`, cada caso começa com `## Título | nível` (f, m ou d) e tem as linhas `S:` (situação), `P:` (pista) e `R:` (solução). Copie para o bloco `const CRIMES` do `index.html`.

Em `mentiras-fonte.js`, cada linha é `pergunta com ____|resposta verdadeira|mentira da casa`. Copie para o bloco `const MENTIRAS` do `index.html`.

Em `manada-fonte.js`, `humor-fonte.js` e `descubra-fonte.js`, cada linha é uma pergunta ou frase. Copie para os blocos `const MANADA`, `const HUMOR` e `const DESCUBRA` do `index.html`.

Em `palanque-fonte.js`, as cartas ficam em três blocos: `# Personalidades`, `# Perguntas` (com `____` onde entra a carta) e `# Lacunas` (já com o artigo, como "os pombos da praça"). Copie para o bloco `const PALANQUE` do `index.html`.

Impostor, Desenha Aí, Leilão, Quem Sou Eu? e as palavras de partida do De 1 a 100 usam as mesmas palavras do Boca Fechada.

## Atualizar o app nos aparelhos

Suba o `index.html` novo e troque `resenha-v19` por `resenha-v20` no `sw.js`.
