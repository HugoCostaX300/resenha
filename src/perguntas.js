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
Quem seria o melhor apresentador de programa de auditório?
Quem conversa com a planta pra ela crescer?
Quem tem mais chance de ganhar um concurso de culinária?
Quem seria o primeiro a aprender a pilotar um avião?
Quem viraria monitor de colônia de férias?
Quem tem a risada mais contagiante?
Quem sempre tem um carregador na bolsa?
Quem leva remédio pra todo mundo na viagem?
Quem seria o melhor narrador de futebol?
Quem sabe a letra inteira de todas as músicas de festa junina?
Quem decora o aniversário de todo mundo?
Quem chega na festa com um presente melhor que o do aniversariante?
Quem é o primeiro a entrar na piscina gelada?
Quem nunca entra na água do mar?
Quem acharia um tesouro enterrado no quintal?
Quem viraria campeão de xadrez?
Quem consegue dormir em qualquer lugar?
Quem tem o melhor abraço?
Quem seria o melhor contador de histórias de terror na fogueira?
Quem montaria a melhor playlist de viagem?
Quem tem mais fotos do próprio pet no celular?
Quem fala com bebês com a voz mais engraçada?
Quem ganharia um concurso de fantasia?
Quem seria o melhor professor de dança?
Quem toparia fazer uma tatuagem de henna em todo o braço?
Quem venceria uma competição de comer cachorro-quente?
Quem faria o bolo de aniversário mais bonito?
Quem tem mais chance de virar astronauta?
Quem seria o rei ou a rainha do baile?
Quem guarda os ingressos de todos os shows que foi?
Quem lembra o que cada um pediu no restaurante da última vez?
Quem seria o melhor animador de festa infantil?
Quem toparia acampar no meio do mato sem barraca?
Quem tem a melhor memória do grupo?
Quem esquece o nome das pessoas cinco segundos depois de conhecer?
Quem já cumprimentou alguém achando que era outra pessoa?
Quem acena de volta para alguém que estava acenando para outro?
Quem fala "boa viagem" pro garçom sem querer?
Quem responde "você também" quando o atendente diz "bom filme"?
Quem empurra a porta que é de puxar?
Quem ainda não aprendeu a dobrar lençol de elástico?
Quem perde uma meia de cada par?
Quem coleciona coisas que ninguém entende?
Quem seria o melhor jurado de programa de talentos?
Quem teria a melhor banda de garagem?
Quem toparia cantar o hino nacional num estádio lotado?
Quem passaria mais tempo num museu?
Quem leria o livro antes de ver o filme?
Quem saberia montar um móvel sem olhar o manual?
Quem seria o melhor mestre de RPG?
Quem chora vendo vídeo de reencontro de cachorro com o dono?
Quem sempre escolhe o filme da noite?
Quem dorme no sofá antes do filme acabar e jura que estava acordado?
Quem pede pra pausar o filme toda hora?
Quem seria o melhor vizinho?
Quem cumprimenta todo mundo no elevador?
Quem faz amizade com o motorista de aplicativo?
Quem sai do mercado com o dobro do que estava na lista?
Quem vai no mercado sem lista e esquece o principal?
Quem seria o melhor técnico de futebol do grupo?
Quem saberia sobreviver só com o que tem na mochila?
Quem tem mais chance de encontrar um famoso na rua e não reconhecer?
Quem pediria comida pelo aplicativo mesmo com a geladeira cheia?
Quem fica mais tempo escolhendo o que assistir do que assistindo?
Quem já saiu de casa com a roupa do avesso?
Quem tira mais foto da comida antes de comer?
Quem seria o primeiro a dormir numa festa do pijama?
Quem acorda de mau humor todo santo dia?
Quem tem mais fotos de print no celular?
Quem chora em comercial de margarina?
Quem conversa com as plantas?
Quem dá nome para os objetos da casa?
Quem já ficou trancado do lado de fora de casa?
Quem perde o guarda-chuva toda vez que leva?
Quem seria um ótimo apresentador de programa de auditório?
Quem ganharia uma competição de comer cachorro-quente?
Quem anima a festa mesmo sem beber nada?
Quem esquece a senha do Wi-Fi da própria casa?
Quem acha que sabe cozinhar, mas não sabe?
Quem tem o despertador com mais sonecas?
Quem vive com a bateria do celular em 5%?
Quem seria um ótimo detetive?
Quem seria preso por engano num filme?
Quem adotaria todos os cachorros de rua se pudesse?
Quem chega na festa e vai direto para a mesa de doces?
Quem conta a mesma história toda vez que o grupo se encontra?
Quem tem o gosto musical mais duvidoso?
Quem faz a melhor imitação de alguém do grupo?
Quem planeja a viagem inteira numa planilha?
Quem vai para a viagem sem fazer mala?
Quem esquece alguma coisa em todo lugar que vai?
Quem seria jurado de programa de calouros?
Quem é o mais competitivo em jogo de tabuleiro?
Quem rouba no Uno?
Quem tem mais cara de criança?
Quem tem mais cara de vovô ou vovó?
Quem viveria tranquilo sem internet por um mês?
Quem já mandou mensagem para o grupo errado?
Quem dá o melhor conselho?
Quem dá o pior conselho com mais confiança?
Quem tem mais medo de barata?
Quem sempre sabe a fofoca antes de todo mundo?
Quem seria o primeiro a virar vegano por um desafio?
Quem lê o final do livro antes de começar?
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
Quem já caiu num golpe de site falso de promoção?
Quem compra coisa inútil na madrugada pela internet?
Quem já mandou "kkkkk" sem nem ter rido?
Quem tem mais de mil fotos de print no celular?
Quem já tropeçou na rua e fingiu que estava correndo?
Quem cantaria no karaokê a mesma música todo ano?
Quem já foi mordido por um animal que estava tentando fazer carinho?
Quem leva bronca do GPS?
Quem já pegou o ônibus errado e só percebeu no ponto final?
Quem já entrou no carro errado achando que era o Uber?
Quem já dormiu no cinema e roncou?
Quem já esqueceu o nome do próprio chefe?
Quem já riu tanto que saiu refrigerante pelo nariz?
Quem já foi pego cantando no chuveiro bem alto?
Quem cai de cara em todo golpe de "seu pacote está retido"?
Quem tem a pior sorte em sorteio?
Quem sempre pega o carrinho de supermercado com a roda torta?
Quem escolhe sempre a fila mais lenta?
Quem já ligou para alguém sem querer de dentro do bolso?
Quem já mandou foto do próprio dedo sem querer?
Quem já entrou numa reunião online com o filtro de batata?
Quem já falou mal de alguém achando que o microfone estava desligado?
Quem já marcou dois compromissos no mesmo horário?
Quem já foi no aniversário no dia errado?
Quem já chegou de fantasia numa festa que não era à fantasia?
Quem já errou o nome da noiva no discurso?
Quem já comeu algo vencido e fingiu que estava ótimo?
Quem já queimou a pipoca de micro-ondas?
Quem já explodiu um ovo no micro-ondas?
Quem já ficou preso no elevador?
Quem já trancou a chave dentro do carro?
Quem já saiu de casa de chinelo trocado?
Quem já foi trabalhar com a roupa do avesso?
Quem já ficou sem gasolina no meio da estrada?
Quem já pediu comida e deu o endereço errado?
Quem já xingou o juiz achando que ele estava ouvindo pela TV?
Quem fica mais nervoso vendo pênalti?
Quem grita "gol" antes da hora?
Quem já chorou por causa de final de novela?
Quem tem a maior coleção de canecas que não usa?
Quem guarda pote de sorvete cheio de feijão?
Quem tem a gaveta de bagunça mais cheia?
Quem já foi enganado num jogo de truco?
Quem leva o jogo de tabuleiro a sério demais?
Quem passaria o domingo inteiro de pijama?
Quem acorda e já pega o celular antes de abrir o olho?
Quem passa o dia falando que vai dormir cedo e vai dormir às três?
Quem já riu numa hora muito séria e não conseguiu parar?
Quem já fingiu entender uma piada?
Quem já fingiu saber a letra da música no show?
Quem já concordou com alguém sem ouvir o que a pessoa falou?
Quem responde "e você?" quando ninguém perguntou nada?
Quem tem a pior desculpa pra chegar atrasado?
Quem já se perdeu no próprio bairro?
Quem já deixou a panela queimar por estar no celular?
Quem já mandou mensagem de "feliz aniversário" no dia errado?
Quem fica mais bravo quando perde no videogame?
Quem tem mais apelidos?
Quem tem o apelido mais vergonhoso?
Quem já postou algo e apagou dois minutos depois?
Quem esquece que o vídeo está com som no transporte público?
Quem já fingiu que conhecia uma música para não ficar de fora?
Quem já stalkeou o ex do atual?
Quem já fingiu estar no telefone para evitar alguém?
Quem já comeu comida do chão depois da regra dos 5 segundos?
Quem já dormiu no transporte e passou do ponto?
Quem já riu num velório?
Quem já mandou figurinha sem saber o que significava?
Quem já mentiu a idade?
Quem já fingiu que estava doente para faltar em algum compromisso?
Quem já colou numa prova e se deu mal?
Quem já usou a mesma roupa três dias seguidos?
Quem já ficou bêbado num almoço de família?
Quem já saiu de uma loja sem pagar sem querer?
Quem já deu um presente que tinha ganhado de outra pessoa?
Quem já bateu o carro tentando estacionar?
Quem já fingiu que não viu alguém conhecido na rua?
Quem já falou mal de alguém que estava ouvindo?
Quem já caiu na frente de muita gente?
Quem já tomou um fora em público?
Quem já cortou o próprio cabelo e se arrependeu?
Quem já culpou o cachorro por um pum?
Quem já respondeu "kkkk" sem achar graça nenhuma?
Quem já cantou errado a letra da música com convicção?
Quem já fingiu que entendeu uma piada?
Quem já gastou o salário inteiro em uma semana?
Quem já comprou algo só porque estava em promoção e nunca usou?
Quem já fez um perfil fake?
Quem já mandou print da conversa de alguém do grupo para outra pessoa?
Quem já esqueceu o nome de alguém no meio da conversa?
Quem já chegou numa festa sem ser convidado?
Quem já dormiu na casa de alguém e saiu antes de todo mundo acordar?
Quem já fingiu ser outra pessoa no telefone?
Quem já ficou com vergonha alheia de si mesmo vendo vídeo antigo?
Quem já se perdeu voltando para casa bêbado?
Quem já usou desculpa de "minha internet caiu"?
Quem já deixou alguém no vácuo de propósito?
Quem já começou dieta na segunda e parou na terça?
Quem já pediu dinheiro emprestado e "esqueceu" de devolver?
Quem já mandou "oi sumido" às duas da manhã?
Quem seria cancelado na internet primeiro?
Quem tem o histórico de pesquisa mais vergonhoso?
Quem tem a pior foto de documento?
Quem já foi enganado por um golpe bobo?
Quem já mandou áudio xingando e depois apagou?
Quem acha que é bom de karaokê, mas não é?
Quem já confundiu a mãe de alguém com a namorada?
Quem já entrou no banheiro errado?
Quem já se escondeu de um vendedor numa loja?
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
Quem já mandou mensagem pro crush e se escondeu embaixo do travesseiro?
Quem já ensaiou na frente do espelho o que ia falar pro crush?
Quem já trocou de lugar na festa só pra ficar perto do crush?
Quem tem mais chance de casar com alguém que conheceu numa festa?
Quem já deu o primeiro beijo num lugar muito estranho?
Quem já fingiu que não estava a fim e estava?
Quem já ficou com alguém só por causa do perfume?
Quem é mais fácil de conquistar com comida?
Quem já se arrumou durante duas horas para um encontro de vinte minutos?
Quem já levou o crush num lugar caro só pra impressionar?
Quem já fingiu gostar de um esporte pra agradar alguém?
Quem já fingiu gostar de uma banda pra puxar assunto?
Quem já stalkeou até a família do crush?
Quem lê o horóscopo do crush?
Quem já fez simpatia pra conquistar alguém?
Quem é mais carente depois da meia-noite?
Quem já chorou ouvindo música de sofrência por causa de alguém?
Quem já mandou indireta em música no status?
Quem já postou foto só pra uma pessoa ver?
Quem já foi descoberto por uma curtida sem querer?
Quem já beijou alguém e se arrependeu porque estava de aparelho?
Quem já saiu com alguém e passou o encontro falando do ex?
Quem já teve um encontro que acabou em menos de meia hora?
Quem já marcou dois encontros no mesmo dia?
Quem já foi num encontro e encontrou a família inteira do outro?
Quem tem mais chance de casar escondido?
Quem já namorou à distância?
Quem já se apaixonou por alguém da internet que nunca viu?
Quem já mandou "boa noite" pro crush e ficou esperando resposta a noite toda?
Quem fica vermelho quando o assunto é paquera?
Quem já beijou na chuva?
Quem já teve um romance de cinema na vida real?
Quem toparia um date no escuro, sem ver a pessoa?
Quem já se declarou por carta?
Quem já mandou flores pra alguém?
Quem já mandou mensagem para o ex depois de beber?
Quem já teve um crush em alguém do grupo?
Quem tem o maior número de ex?
Quem já levou um fora pelo WhatsApp?
Quem já terminou namoro pelo WhatsApp?
Quem já beijou duas pessoas na mesma festa?
Quem já voltou com o ex mais de uma vez?
Quem tem mais matches no aplicativo de namoro?
Quem já foi a um encontro só pela comida de graça?
Quem já mentiu sobre a profissão para impressionar alguém?
Quem já ficou com alguém e não lembrou o nome no dia seguinte?
Quem já ficou com o crush de um amigo?
Quem tem mais lábia para paquerar?
Quem já mandou nude para a pessoa errada?
Quem já foi pego no flagra pelos pais?
Quem já deu um perdido no encontro?
Quem é mais ciumento?
Quem já stalkeou o perfil de alguém até 2015?
Quem já curtiu foto antiga sem querer?
Quem já teve um caso de verão?
Quem já ficou com alguém mais velho bem mais velho?
Quem já fingiu estar solteiro numa festa?
Quem se casaria primeiro em Las Vegas?
Quem já foi o "contatinho" de alguém?
Quem já mandou "tô com saudade" sem estar com saudade nenhuma?
Quem já usou cantada ruim e funcionou?
Quem já ficou com alguém só por causa de uma aposta?
`
}
];
if (typeof module !== "undefined") module.exports = PERGUNTAS;
