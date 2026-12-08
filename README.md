# Resenha

**Jogar:** https://hugocostax300.github.io/resenha/

Biblioteca de 19 jogos de grupo para celular e tablet (PWA, Android primeiro): Boca Fechada, Dedo-Duro, Impostor, Termômetro, Desenha Aí, Passou do Ponto, Leilão, Palavra Proibida, Crime, Mentira Boa, Efeito Manada, Deus do Humor, Descubra a Pergunta, De 1 a 100, Quem Sou Eu?, Palanque, Quem Disse?, Top 5 e História Falsa.

Ao abrir, o app pergunta quantas pessoas vão jogar e recomenda os jogos para o grupo. Mentira Boa, Impostor, Efeito Manada, Deus do Humor, Chute o número, Palanque, Quem Disse?, Top 5 e História Falsa também têm o modo "Cada um no seu celular", em que cada pessoa joga no próprio aparelho (PeerJS/WebRTC).

## Estrutura

- `src/index.html` — o app inteiro (HTML, CSS e JS)
- `src/*.js` — conteúdo dos jogos (palavras, perguntas, frases, casos)
- `pwa-static/` — manifest, service worker, ícones, PeerJS e gerador de QR code
- `build.js` — junta tudo e gera o app em `docs/`
- `docs/` — app pronto, publicado pelo GitHub Pages

## Gerar o app

```
node build.js
```

Depois de mudar o app, troque a versão do cache em `pwa-static/sw.js` (por exemplo `resenha-v14` para `resenha-v15`) para os celulares que já instalaram baixarem a atualização.

## Publicar

No GitHub: Settings > Pages > Deploy from a branch > `main`, pasta `/docs`.
O app fica em `https://<usuário>.github.io/<repositório>/`. No Chrome do Android: menu ⋮ > Instalar app.
