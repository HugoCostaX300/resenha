// Baralhos do Dedo-Duro. Uma pergunta por linha.
const PERGUNTAS = [
{
  id: "leve", nome: "Leve", cor: "#7cc4ff",
  desc: "Pra jogar com qualquer um, até com a família.",
  lista: `
Quem morreria primeiro num apocalipse zumbi?
Quem sobreviveria mais tempo numa ilha deserta?
Quem se perderia dentro de um shopping?
Quem chegaria atrasado no próprio casamento?
Quem esquece o aniversário dos amigos?
Quem dorme no meio do filme?
Quem viraria meme primeiro?
Quem já disse "tô chegando" ainda em casa?
Quem ganharia um reality show?
Quem gastaria todo o prêmio da loteria em um mês?
Quem viraria coach?
Quem tem mais abas abertas no navegador?
Quem responde áudio com outro áudio de cinco minutos?
Quem conta spoiler sem querer?
Quem chora em filme de animação?
Quem seria eleito síndico do prédio?
Quem cuidaria melhor de uma planta?
Quem mataria um cacto de sede?
Quem é o primeiro a pedir pra ir embora da festa?
Quem é o último a sair da festa?
Quem dança em qualquer lugar?
Quem canta a letra errada com toda a confiança?
Quem tem a playlist mais vergonhosa?
Quem tem a pior letra?
Quem lê os termos de uso?
Quem guarda sacola dentro de sacola?
Quem tira foto da comida antes de comer?
Quem pede sempre o mesmo prato no restaurante?
Quem demora mais pra escolher o que comer?
Quem come a sobremesa antes do almoço?
Quem se daria melhor num filme de ação?
Quem seria o vilão num filme da Disney?
Quem viraria influenciador de dancinha?
Quem tem mais chance de ficar famoso?
Quem ganharia um Oscar?
Quem vai ter mais filhos?
Quem vai ter mais bichos de estimação?
Quem conversa com animais como se fossem gente?
Quem fala sozinho na rua?
Quem perde o celular dentro de casa?
Quem procura os óculos com os óculos na cabeça?
Quem tem mais notificações não lidas?
Quem anda com o celular sempre com 1% de bateria?
Quem vira a noite jogando videogame?
Quem ri da própria piada antes de terminar de contar?
Quem conta a mesma história toda vez?
Quem sabe todas as fofocas do grupo?
Quem seria o melhor detetive?
Quem resolveria um escape room sozinho?
Quem se assusta mais fácil?
Quem acredita em horóscopo?
Quem já foi numa cartomante?
Quem seria abduzido por alienígenas?
Quem juraria que viu um fantasma?
Quem viajaria o mundo de mochilão?
Quem nunca sairia da cidade natal?
Quem faz a mala na última hora?
Quem leva mala grande pra viagem de dois dias?
Quem esquece algo importante em toda viagem?
Quem dirige pior?
Quem seria multado por andar devagar demais?
Quem canta mais alto no carro?
Quem sempre fica com o controle do som na viagem?
Quem dorme no carro em vez de ajudar o motorista?
Quem chega primeiro no churrasco?
Quem só aparece na hora de comer?
Quem é o melhor churrasqueiro do grupo?
Quem queimaria a carne?
Quem colocaria ketchup na picanha?
Quem come pizza com garfo e faca?
Quem bebe café o dia inteiro?
Quem é o mais saudável do grupo?
Quem promete começar a academia na segunda?
Quem paga academia e não vai?
Quem correria uma maratona?
Quem desistiria da maratona no primeiro quilômetro?
Quem perderia uma briga para um ganso?
Quem adotaria todos os cachorros de rua?
Quem seria o melhor professor?
Quem colava nas provas?
Quem só estudava na véspera?
Quem era o queridinho dos professores?
Quem era o palhaço da turma?
Quem escreveria um TCC de 300 páginas?
Quem manda "bom dia" com figurinha no grupo da família?
Quem mais mente a idade?
Quem tem mais chance de ficar milionário?
Quem guardaria dinheiro embaixo do colchão?
Quem é mais generoso com presentes?
Quem dá o pior presente de amigo secreto?
Quem descobre o amigo secreto antes de todo mundo?
Quem embrulha presente pior?
Quem monta a árvore de Natal em novembro?
Quem pede desculpa para o móvel depois de bater nele?
Quem conversa com a assistente virtual como se fosse amiga?
Quem acha que entende de tudo?
Quem ganha qualquer discussão?
Quem muda de opinião no meio da discussão?
Quem resolveria uma briga com uma piada?
Quem seria o melhor conselheiro amoroso?
Quem dá conselho que nunca segue?
Quem é o mais organizado?
Quem tem o quarto mais bagunçado?
Quem tem mais pares de tênis?
Quem se veste melhor?
Quem demora mais para se arrumar?
Quem tira cem selfies para postar uma?
Quem tem o melhor senso de humor?
Quem ri na hora errada?
Quem seria o melhor pai ou mãe?
Quem seria o tio ou tia mais divertido?
Quem sabe cozinhar de verdade?
Quem só sabe fazer miojo?
Quem aguentaria mais tempo sem celular?
Quem montaria a barraca do jeito errado?
Quem sairia correndo de uma barata voadora?
Quem salvaria o grupo num incêndio?
Quem entraria em pânico primeiro numa emergência?
Quem sobreviveria até o fim de um filme de terror?
Quem usaria um superpoder só pra bobagem?
Quem viraria o super-herói do bairro?
Quem acorda cedo no feriado sem motivo?
Quem dorme até meio-dia?
Quem perde a hora mesmo com cinco despertadores?
Quem é o mais pontual do grupo?
Quem diz "vamos marcar" e nunca marca?
Quem organiza todos os rolês?
Quem seria o melhor guia turístico?
Quem largaria tudo para virar monge?
Quem vai casar primeiro?
Quem casaria em Las Vegas?
Quem pediria alguém em casamento no telão do estádio?
Quem faria um casamento com 500 convidados?
Quem viraria vegano por uma semana e desistiria?
Quem venderia tudo para morar na praia?
Quem abriria um food truck?
Quem seria o chefe mais legal?
Quem responde e-mail de trabalho nas férias?
Quem esquece o microfone ligado na reunião?
Quem pergunta "tá me ouvindo?" em toda chamada?
Quem seria o melhor parceiro numa gincana?
Quem ganharia um concurso de soletrar?
Quem decora todas as falas do filme favorito?
Quem assiste à mesma série pela décima vez?
Quem toparia pular de paraquedas agora?
Quem chora no final de todo casamento?
`
},
{
  id: "zoeira", nome: "Zoeira", cor: "#ffb547",
  desc: "Constrangedor e sem dó do grupo.",
  lista: `
Quem seria preso por um motivo muito idiota?
Quem seria cancelado primeiro na internet?
Quem tem o histórico de pesquisa mais estranho?
Quem stalkeou o ex esta semana?
Quem passaria vergonha em rede nacional?
Quem venderia um amigo por uma pizza?
Quem trairia o grupo num reality show?
Quem seria o primeiro a espalhar um segredo?
Quem guarda print de tudo?
Quem fala mal de todo mundo pelas costas?
Quem finge que está ocupado pra não ajudar?
Quem some na hora da conta?
Quem diz que esqueceu a carteira?
Quem deve dinheiro pra metade do grupo?
Quem pega emprestado e nunca devolve?
Quem come a comida dos outros na geladeira?
Quem demora mais no banheiro?
Quem entope o vaso na casa dos outros?
Quem tem o pior chulé?
Quem ronca mais alto?
Quem baba no travesseiro?
Quem já dormiu no ônibus e passou do ponto?
Quem já levou um tombo na frente de todo mundo?
Quem já mandou mensagem no grupo errado?
Quem manda áudio bêbado?
Quem é o primeiro a ficar bêbado?
Quem faz declaração de amor bêbado?
Quem chora quando bebe?
Quem some da festa sem avisar?
Quem acorda sem lembrar da noite anterior?
Quem jura que nunca mais vai beber no dia seguinte?
Quem acabaria num vídeo viral de briga?
Quem perderia uma queda de braço para uma criança?
Quem já fingiu estar doente pra não sair de casa?
Quem dá a desculpa mais esfarrapada?
Quem mente pior?
Quem mente melhor?
Quem conta vantagem de tudo?
Quem posta indireta?
Quem posta foto da academia todo dia?
Quem já curtiu uma foto antiga sem querer stalkeando alguém?
Quem tem a foto de perfil mais cafona?
Quem tem o pior gosto musical?
Quem sempre se apaixona pela pessoa errada?
Quem volta com o ex toda vez?
Quem é o mais dramático?
Quem faz drama por uma unha quebrada?
Quem fica insuportável com fome?
Quem é o mais mal-humorado de manhã?
Quem reclama de tudo?
Quem pede para falar com o gerente?
Quem devolve o prato no restaurante?
Quem nunca dá gorjeta?
Quem banca o rico sem ter dinheiro?
Quem compraria um curso de "como ficar rico em 30 dias"?
Quem cairia numa pirâmide financeira?
Quem apostaria o salário no jogo do tigrinho?
Quem faria qualquer coisa por fama?
Quem já fingiu que não viu um conhecido na rua?
Quem atravessa a rua pra não cumprimentar alguém?
Quem visualiza e não responde?
Quem demora três dias pra responder mensagem?
Quem já mandou um áudio falando mal da pessoa para a própria pessoa?
Quem seria o pior colega de quarto?
Quem nunca lava a louça?
Quem deixa a toalha molhada em cima da cama?
Quem cheira a roupa pra ver se ainda dá pra usar?
Quem usaria a mesma roupa íntima dois dias seguidos?
Quem tira meleca escondido?
Quem come o que caiu no chão?
Quem lambe o prato quando ninguém está vendo?
Quem solta pum e culpa o cachorro?
Quem já fez xixi na piscina?
Quem canta no karaokê sem saber cantar?
Quem dança pior?
Quem acha que dança bem e não dança?
Quem já se machucou tentando impressionar alguém?
Quem já foi expulso de algum lugar?
Quem seria barrado na balada?
Quem já brigou na fila do mercado?
Quem tem mais boletos atrasados?
Quem gasta mais com delivery?
Quem pede comida e jura que cozinhou?
Quem leva marmita da festa pra casa?
Quem rouba docinho da mesa antes dos parabéns?
Quem pega o último pedaço sem perguntar?
Quem come de boca aberta?
Quem fala mais alto do que o necessário?
Quem conta piada sem graça e insiste?
Quem precisa explicar a própria piada?
Quem ri da desgraça alheia?
Quem riria num velório?
Quem faria o discurso mais constrangedor num casamento?
Quem esqueceria as alianças no altar?
Quem tem o ex mais maluco?
Quem passaria a madrugada stalkeando o crush?
Quem cairia num perfil fake?
Quem mandaria Pix para um golpista?
Quem esquece a senha do banco toda semana?
Quem seria o primeiro eliminado do BBB?
Quem seria o vilão do BBB?
Quem sairia do BBB e tentaria virar cantor?
Quem seria deixado para trás de propósito no apocalipse zumbi?
Quem o grupo sacrificaria primeiro num filme de terror?
Quem venderia um rim por um celular novo?
Quem passaria mais vergonha numa entrevista de emprego?
Quem já chamou a professora de mãe?
Quem já mandou "te amo" pro chefe sem querer?
Quem seria demitido primeiro?
Quem finge trabalhar no home office?
Quem já assistiu série escondido no trabalho?
Quem seria pego dormindo no trabalho?
Quem chora quando perde no jogo?
Quem rouba no jogo de tabuleiro?
Quem vira a mesa no Banco Imobiliário?
Quem é o pior perdedor?
Quem é o pior ganhador?
Quem se acha mais bonito do que é?
Quem passa mais tempo na frente do espelho?
Quem usa filtro em todas as fotos?
Quem mentiu no currículo?
Quem diz que fala inglês fluente e não fala?
Quem seria expulso do grupo do condomínio?
Quem briga no grupo do condomínio?
Quem tem mais inimigos?
Quem guarda rancor por anos?
Quem se vingaria de um jeito exagerado?
Quem só liga quando precisa de favor?
Quem seria o pior amigo pra guardar um segredo?
Quem some do grupo quando começa a namorar?
Quem leva o crush novo em todo rolê?
Quem fica no celular no meio da conversa?
Quem tem as figurinhas mais bizarras do WhatsApp?
Quem já pagou mico tentando fazer uma dancinha?
Quem tem a risada mais escandalosa?
Quem fala "a gente se fala" e nunca mais fala?
Quem passaria o Natal discutindo política com o tio?
Quem faria barraco num casamento?
Quem seria preso por fazer algo idiota numa viagem?
`
},
{
  id: "picante", nome: "Picante", cor: "#ff5c8a", mais18: true,
  desc: "Pegação e segundas intenções. Só para maiores de 18.",
  lista: `
Quem já mandou mensagem pro ex depois das duas da manhã?
Quem já levou chifre e foi o último a saber?
Quem beijaria alguém do grupo numa festa?
Quem já ficou com alguém e esqueceu o nome no dia seguinte?
Quem tem mais contatinhos salvos com apelido?
Quem tem o histórico de navegação mais comprometedor?
Quem já foi pego no flagra?
Quem já deu match com alguém conhecido?
Quem tem perfil secreto em aplicativo de namoro?
Quem já fingiu estar solteiro?
Quem cai mais fácil numa cantada ruim?
Quem tem a pior cantada?
Quem já ficou com duas pessoas na mesma festa?
Quem tem mais cara de beijar mal?
Quem tem mais cara de beijar bem?
Quem já mandou foto ousada pra pessoa errada?
Quem tem uma pasta escondida no celular?
Quem já ficou com o ex de um amigo?
Quem já ficou com alguém do trabalho?
Quem teria um caso com o chefe?
Quem faria strip num desafio?
Quem tem roupa íntima "de ocasião especial"?
Quem já se arriscou num lugar público?
Quem conhece todos os motéis da cidade?
Quem tem mais experiência do que aparenta?
Quem tem menos experiência do que conta?
Quem conta vantagem de pegação e é tudo mentira?
Quem tem um amigo colorido?
Quem não consegue ser só amigo do ex?
Quem já dormiu no sofá depois de uma briga de casal?
Quem já mandou foto sem camisa "sem querer"?
Quem já chamou alguém pra casa só "pra ver um filme"?
Quem nunca terminou o filme do "vamos ver um filme"?
Quem já se arrependeu de uma ficada no mesmo minuto?
Quem fica mais atirado depois de duas cervejas?
Quem dá em cima até do garçom?
Quem flerta sem perceber?
Quem acha que todo mundo está a fim?
Quem já chamou alguém pelo nome do ex?
Quem já foi chamado pelo nome errado num momento íntimo?
Quem é mais escandaloso entre quatro paredes?
Quem tem o fetiche mais estranho?
Quem tem uma queda por uniforme?
Quem tem a playlist "especial" mais brega?
Quem espalharia pétalas de rosa na cama?
Quem já deixou uma "verdade ou consequência" sair do controle?
Quem toparia sete minutos no paraíso?
Quem perderia a roupa toda num strip pôquer?
Quem já fugiu de um encontro dizendo que estava sem internet?
Quem já foi num encontro às cegas?
Quem já deu ghosting depois do primeiro encontro?
Quem já levou ghosting e mandou mensagem mesmo assim?
Quem manda "acordado?" de madrugada?
Quem responde "acordado?" em um segundo?
Quem já fez a caminhada da vergonha na manhã seguinte?
Quem já acordou sem saber onde estava?
Quem já saiu escondido pela janela?
Quem já se escondeu no armário quando alguém chegou?
Quem já perdeu uma peça de roupa numa noite?
Quem tem a maior coleção de ex?
Quem mente o número de pessoas com quem já ficou?
Quem nunca conta nada da vida amorosa e é o mais safado?
Quem tem cara de santo e é o mais safado do grupo?
Quem manda mais sacanagem no grupo?
Quem tem as figurinhas mais safadas?
Quem já foi pego vendo o que não devia?
Quem já curtiu foto do crush às três da manhã?
Quem usa foto antiga no aplicativo de namoro?
Quem usa mais filtro no aplicativo de namoro?
Quem toparia um relacionamento aberto?
Quem perdoaria uma traição?
Quem já fuçou o celular do namorado ou da namorada?
Quem é o mais ciumento?
Quem já stalkeou o novo namorado do ex?
Quem já se declarou e levou um fora?
Quem já deu o fora mais épico?
Quem já ficou com alguém só pra fazer ciúme?
Quem já voltou com o ex depois de jurar que nunca mais?
Quem namoraria alguém só pelo dinheiro?
Quem casaria com um milionário de 90 anos?
Quem seria o sugar baby do grupo?
Quem já saiu com alguém que conheceu no mesmo dia?
Quem vive um romance de verão todo ano?
Quem já se apaixonou numa viagem?
Quem já se declarou no primeiro encontro?
Quem se muda pra casa do crush rápido demais?
Quem sempre dá o primeiro passo?
Quem espera o outro tomar a iniciativa pra sempre?
Quem é o mais romântico?
Quem é o mais safado?
Quem tem mais lábia?
Quem já ficou com alguém do grupo e ninguém sabe?
Quem tem um crush secreto em alguém daqui?
Quem toparia beijar alguém daqui num desafio?
Quem já sonhou com alguém daqui?
Quem dorme pelado?
Quem tem a roupa íntima mais engraçada?
Quem toparia fazer um ensaio sensual?
Quem tem tatuagem em lugar escondido?
Quem já mandou mensagem safada no grupo da família?
Quem tem mais seguidores suspeitos no Instagram?
Quem já teve um romance no trabalho?
Quem beija mais gente no Carnaval?
Quem já ficou com alguém no Carnaval sem ver o rosto direito?
Quem já pediu o telefone de alguém com uma cantada?
Quem já trocou mensagem quente e mandou pra pessoa errada?
Quem faria uma tatuagem com o nome do crush?
Quem já deu um beijo que ninguém do grupo pode saber?
Quem seria o primeiro a aceitar um date com um famoso?
`
}
];
if (typeof module !== "undefined") module.exports = PERGUNTAS;
