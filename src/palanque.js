// Cartas do Palanque. Três blocos: personalidades, perguntas (com ____ onde entra uma carta de lacuna) e lacunas.
// As lacunas já trazem o artigo ("os pombos da praça") para encaixar em qualquer pergunta.
const PALANQUE = `
# Personalidades
Coach quântico que vende curso de respirar
Ex-participante de reality que chora em toda frase
Vovó que acha que tudo é culpa do celular
Robô que acabou de descobrir o que é emoção
Influencer de pão de fermentação natural
Astrólogo que culpa Mercúrio retrógrado por tudo
Gamer que fala como se estivesse no meio de uma partida
Fiscal de condomínio que adora aplicar multa
Tia do grupo da família que acredita em toda corrente
Fantasma de um nobre do século 18, ofendido com tudo
Vendedor de consórcio que nunca aceita um não
Cachorro que virou gente ontem e ainda se distrai com bolinha
Detetive que desconfia de todo mundo da mesa
Mágico que tenta resolver tudo com um truque
Chef de cozinha que compara tudo com uma receita
Surfista zen que não se estressa com nada
Professor de cursinho que faz musiquinha para tudo
Narrador de futebol que grita em todo lance
Vampiro que só sai à noite e tem pavor de alho
Síndico mandão que fala do regimento interno
Personal trainer que transforma tudo em treino
Viajante do tempo que veio de 2099 e está decepcionado
Poeta dramático que declama cada resposta
Galã de novela mexicana com muitas pausas dramáticas
Pirata aposentado que ainda procura o tesouro
Fada madrinha cansada de realizar desejo
Alienígena disfarçado que erra coisas óbvias da Terra
Bebê muito eloquente que acabou de aprender a falar
Super-herói sem nenhum superpoder
Locutor de rádio AM que manda abraço para todo mundo
Cientista maluco que já explodiu três laboratórios
Influencer de viagem que nunca saiu da cidade
Cavaleiro medieval que chegou por engano no século 21
Hipnotizador que acha que todo mundo está hipnotizado
Gato que finge não ligar para nada
Árbitro de futebol que dá cartão para tudo
Corretor de imóveis que vende até o chão que pisa
Youtuber que pede like a cada frase
Monge em silêncio que só pode usar 10 palavras por vez
Chefe de torcida organizada animadíssimo
Bibliotecário que pede silêncio o tempo todo
Agente secreto que acha que está sendo seguido
Dono de food truck que sempre puxa a conversa para pastel
Apresentador de programa de auditório que distribui prêmios
Professora de jardim de infância muito paciente
Mestre de RPG que narra tudo como uma aventura
Sommelier que avalia tudo pelo aroma
Animador de festa infantil sem energia nenhuma
Médico de série de TV que sempre faz um diagnóstico raro
Rei deposto que exige ser chamado de Vossa Majestade
Robô aspirador que tomou consciência
Escoteiro que tem um plano para cada emergência
Ex-astronauta que compara tudo com o espaço
Influencer fitness que só come brócolis
Repórter de TV ao vivo com o microfone na mão
Fofoqueiro do bairro que sabe da vida de todo mundo
Cantor de karaokê que responde cantando
Treinador de time de várzea que vive escalando o time
Pombo que finalmente conseguiu falar
Herdeiro rico que nunca pegou um ônibus
Professor de autoescola que freia o tempo todo
Dono de pet shop que trata todo mundo como cachorro
Cigana que lê a mão de todo mundo sem pedir
Velejador que só fala de vento e maré
Influencer de unboxing que abre tudo com emoção
Caminhoneiro filósofo com frase de para-choque pra tudo
DJ que solta efeito sonoro a cada resposta
Taxista que já viu de tudo nessa vida
Comentarista de reality show que analisa cada movimento
Vendedor de churros que enxerga oportunidade em tudo
Paleontólogo que acha que tudo é fóssil
Dentista que só consegue falar de escovação
Torcedor que culpa o juiz por tudo
Mãe preocupada que manda levar casaco
Cantor de ópera que não consegue falar sem cantar
Hacker de filme que digita muito rápido
Jardineiro que conversa com as plantas antes de responder
Faxineira perfeccionista que vê sujeira em tudo
Estagiário no primeiro dia, morrendo de medo
Lutador de luta livre que fala na terceira pessoa
Estátua viva que não pode se mexer
Guia de museu que dá aula sobre tudo
Ex-galã de comercial de margarina
Bruxa simpática que resolve tudo com poção
Leiloeiro que fala rápido demais
Maquinista de trem que anuncia cada frase como estação
Organizador de casamento à beira de um ataque de nervos
Instrutor de ioga que respira fundo entre cada palavra
Cozinheira de festa junina que oferece quentão pra tudo
Agente de viagens que vende pacote até para a Lua

Síndico que acha que é dono do prédio
Motoboy que conhece todos os atalhos da cidade
Professor de cursinho que faz rima com tudo
Pastor de igreja de garagem com microfone sem fio
Fã de novela que confunde ficção com realidade
Ex-BBB que ainda vive do primeiro paredão
Jogador de várzea que se acha craque da Seleção
Corretor de imóveis que vende até apartamento sem chão
Tio do churrasco que só fala de política e carne
Gato que aprendeu a falar mas continua desprezando todo mundo
Pirata perdido no século 21
Personal trainer que só come coxinha
Chef de cozinha que só sabe fazer miojo
Viajante do tempo vindo de 1985
Cantor de pagode que só sabe um refrão
Cientista maluco que explode tudo sem querer
Funcionário público que vai dar uma voltinha e já volta
Dono de pet shop que fala com os bichos
Criança de oito anos que mentiu a idade para se candidatar
# Perguntas
Qual é o seu plano para acabar com ____?
Como você vai usar ____ para resolver o trânsito da cidade?
Por que devemos proibir ____ imediatamente?
Se eleito, o que você vai fazer com ____ no primeiro dia?
Como ____ pode salvar a economia do país?
Explique por que ____ é culpa do seu adversário.
Qual a sua proposta para levar ____ a todas as escolas?
Como você vai juntar ____ e ____ numa lei só?
Por que ____ merece um feriado nacional?
Você trocaria ____ por ____? Justifique para o eleitor.
Qual o seu plano para mandar ____ para a Lua?
Como você explicaria ____ para um eleitor alienígena?
Defenda a criação do Ministério de ____.
O que você faria se ____ invadisse a prefeitura?
Convença a mesa de que ____ é melhor que ____.
Como transformar ____ em ponto turístico?
Como você vai cobrar imposto de ____?
Por que ____ deveria virar o novo símbolo da cidade?
Qual a sua estratégia para vencer ____ numa queda de braço?
Como ____ vai ajudar a acabar com a fila do posto de saúde?
Por que ____ é a solução para a segurança pública?
Como você vai usar ____ na cerimônia de posse?
Qual a sua proposta para o transporte público usando ____?
Se ____ fosse seu vice, como seria o governo?
Explique o seu escândalo envolvendo ____.
Prometa algo sobre ____ que você nunca vai cumprir.
Como você vai negociar a paz entre ____ e ____?
Por que ____ deveria estar na nota de 200 reais?
Qual o seu plano para exportar ____ para o mundo inteiro?
Como ____ vai melhorar a educação das crianças?
Por que o seu adversário tem medo de ____?
Qual a sua solução para a falta de ____ no verão?
Como você vai usar ____ para ganhar a Copa do Mundo?
O que você faria com o dinheiro arrecadado com ____?
Explique como ____ resolve o problema da internet lenta.
Por que ____ deveria ser obrigatório em todo casamento?
Como você vai transformar ____ em energia renovável?
Defenda a construção de um museu dedicado a ____.
Qual o seu plano de emergência se ____ entrar em greve?
Como você vai convencer ____ a pagar os impostos?
Por que ____ é patrimônio cultural do bairro?
Qual a sua proposta para ____ nas férias escolares?
Se eleito, você vai privatizar ____? Explique.
Como você vai lidar com a crise de ____?
Faça uma promessa de campanha usando ____ e ____.
Como ____ vai acabar com o calor do verão?
Por que ____ deveria ter direito a voto?
Qual o seu plano para levar ____ às Olimpíadas?
Como você vai usar ____ para diminuir o preço do pão?
O que ____ representa para a sua campanha?
Como você vai acabar com a fila do Detran usando ____?
Por que ____ deveria ganhar uma estátua na praça?
Qual o seu plano para ensinar ____ nas escolas?
Como você convenceria ____ a votar em você?
Explique por que ____ é perigoso para a sociedade.
Qual a sua proposta para o feriado de ____?
Como você vai resolver a briga entre ____ e ____?
Por que a cidade precisa de mais ____?
Se eleito, como você vai premiar ____?
Explique o que ____ tem a ver com o preço da gasolina.
Como você vai patrocinar ____ nas Olimpíadas?
Qual a sua promessa para os fãs de ____?
Por que ____ deveria ter uma secretaria própria na prefeitura?
Como você vai transformar ____ em atração turística?
Qual a primeira lei que você criaria sobre ____?
Por que ____ é a maior ameaça do século?
Como você vai usar ____ para combater o tédio?
Explique por que você foi visto ao lado de ____ ontem à noite.
Qual o seu plano para ____ não faltar em nenhuma casa?
Como você responderia a um eleitor que odeia ____?
Por que ____ e ____ são a dupla perfeita para o país?
Qual a sua estratégia para tirar ____ das redes sociais?
Como você vai usar ____ no seu horário eleitoral?
Defenda que ____ seja servido na merenda escolar.
O que você faria se descobrisse que ____ é seu vice?
Como você vai proteger ____ das mudanças climáticas?
Qual o seu plano para dar ____ de presente a cada eleitor?
Explique o seu jingle de campanha sobre ____.
Por que ____ merece entrar para a história do país?
Como você vai negociar com ____ para baixar os impostos?

Qual o seu plano para tornar ____ patrimônio da humanidade?
Por que ____ deveria ser ensinado na escola?
Como você vai convencer ____ a pagar impostos?
O que ____ tem a ver com a crise no país?
Prometa ao eleitor o que vai acontecer com ____ no seu governo.
Por que o seu adversário tem pavor de ____?
Como ____ vai acabar com a fila do SUS?
Qual seria o hino do seu governo, cantado por ____?
Como você vai transformar ____ em ponto turístico?
Por que ____ deveria ser a nova moeda do Brasil?
Explique o escândalo envolvendo você e ____.
Como ____ e ____ vão trabalhar juntos no seu ministério?
Qual a sua opinião sincera sobre ____?
Por que ____ deveria ganhar direito a voto?
Como você vai usar ____ para vencer a Copa do Mundo?
O que você responde a quem diz que você é igual a ____?
Qual a sua proposta para tirar ____ da cidade de vez?
Por que ____ é a solução para o calor do verão?
O que você vai fazer se ____ ganhar mais votos que você?
Como ____ vai melhorar o transporte público?
# Lacunas
os pombos da praça
o grupo da família no WhatsApp
a segunda-feira
o pagode de domingo
as tomadas de três pinos
o chinelo da mãe
o tio do pavê
a fila do banco
o despertador
o carrinho de supermercado com a roda torta
os patinetes elétricos
o pão de queijo
o horário de verão
a música do caminhão do gás
o vizinho da furadeira
as figurinhas da Copa
o controle remoto perdido
o boleto vencido
a sogra
o cachorro caramelo
o ventilador de teto
o ar-condicionado do escritório
o trânsito das seis da tarde
a pipoca de micro-ondas
o carnaval fora de época
o pastel de feira
o Wi-Fi do vizinho
os áudios de cinco minutos
a dancinha da internet
as capivaras
o sorvete de flocos
o guarda-chuva esquecido no ônibus
a tia que pergunta dos namoradinhos
o amigo secreto da firma
os jacarés do lago
o meme da semana
o pacote de biscoito que quebra inteiro
a feijoada de sábado
os gatos de rua
o reality show do momento
o carro do ovo
a geladeira sem nada dentro
os boletos do mês
o chá de revelação
as calças de cintura baixa
o tênis com luzinha
a massagem de pé
a planta que ninguém rega
a vovó do bingo
o picolé de limão
os motoqueiros de aplicativo
a sirene da escola
o fone de ouvido embolado
o tapete da sala
o liquidificador às sete da manhã
o mosquito da madrugada
a máquina de lavar que anda
o bolo de cenoura com cobertura
os dinossauros
o carregador que nunca está onde deveria
a casquinha de sorvete
o síndico do prédio
o salgadinho de festa
a calculadora do celular
a barba por fazer
as meias sem par
o elevador que demora
o cheiro de gasolina
os unicórnios
o cafezinho requentado
o anão de jardim
a novela das nove
a buzina dos carros
o samba-enredo
as abelhas
o pombo-correio
a lanterna do celular
os sapatos de bico fino
o assobio
o rodízio de pizza
a fila do pão
o sono depois do almoço
os palhaços de festa infantil
os vendedores de praia
a chuva de granizo
o tobogã
o pão com ovo
a escova de dentes
o bigode
os carrinhos de pipoca
o pagodeiro do ônibus
os estagiários
o patinho de borracha
o forró
os vizinhos de cima
o leite que ferve e derrama
os cartões de fidelidade
o gnomo da floresta
o cosplay de super-herói
as roupas no varal
a mensagem "vamos marcar"
o canudo de papel
o miojo das três da manhã
a camiseta do Brasil
o fiscal do ônibus
o cuscuz
o churrasco na laje
o abacaxi
o espelho do banheiro
o cobrador de pedágio
o boné virado para trás
o sapo-cururu
o dono do mercadinho
a tampinha de garrafa
o slime
os balões de festa
o pirulito
o tio que conta piada no churrasco
a fila do Detran
os grupos de corrida da madrugada
a tomada atrás do sofá
o pão francês dormido
o carrinho de cachorro-quente
os pernilongos de verão
o carro de som de propaganda
os panfletos de rua
o celular que trava toda hora
a bateria em 1%
o cheiro de pipoca do cinema
as caixas de papelão guardadas
o chuveiro elétrico que dá choque
o portão automático lento
a vaga de estacionamento disputada
o cachorro do vizinho que late a noite toda
o bolo de aniversário com vela de número
a música do caminhão de sorvete
o chocolate derretido no carro
as plantas de plástico
a calça de moletom
o guarda-roupa que não fecha
o ônibus que não para no ponto
o frio da serra gaúcha
o chimarrão gelado
a bergamota
o domingo chuvoso
a segunda-feira de feriado
a reunião que podia ser um e-mail
o e-mail com "conforme conversado"
o carimbo do cartório
o boleto que chegou duas vezes
o pix errado
o golpe do falso parente
a fila do caixa rápido com carrinho cheio
o pastel de vento
o refrigerante sem gás
a pizza de ontem
o feijão da vó
o arroz queimado no fundo da panela
o ovo de Páscoa trincado
o panetone com uva-passa
a uva-passa do arroz de Natal
as luzinhas de Natal piscando
o amigo oculto da família
o enfeite de flamingo
os bonecos de posto de gasolina
o dinossauro inflável
o guarda de trânsito
a placa de "proibido estacionar"
o radar de velocidade escondido
o quebra-mola
o buraco da rua principal
o canteiro de obras eterno
a sirene da fábrica
o sino da igreja
a máquina de bichinho de pelúcia
o fliperama
a vitrola do avô
o rádio de pilha
o videocassete
a fita de videogame que precisava soprar
o tamagotchi
os bonequinhos de chumbo
o cubo mágico
o ioiô
o pião
os patins de quatro rodas
o carrinho de rolimã
a cama elástica
a piscina de bolinhas
o pula-pula da festa
o palhaço de semáforo
os malabaristas do sinal
o vendedor de bala no ônibus
o mágico de aniversário
o coral da escola
a banda marcial
a fanfarra
o carro alegórico
a bateria da escola de samba
o abadá
o pipoqueiro da praça
o caldo de cana
o pastel de feira de queijo
a coxinha sem catupiry
o pão com mortadela
o cachorro-quente prensado
o xis gaúcho
o sagu de vinho
a ambrosia da tia
o churrasco de domingo
a cuia de chimarrão
o galpão crioulo
a bombacha
o chimarródromo
o tiozão do pavê
o motoboy apressado
o boletim de ocorrência
o fiscal da Receita
o pão de queijo frio
a promoção de Black Friday
o jingle de campanha
o gato do vizinho
a pamonha de Piracicaba
o carro de som
o Big Brother
o trem-bala que nunca saiu do papel
o dinossauro de plástico
o micro-ondas da firma
o cartão de crédito estourado
o influencer de dancinha
a tomada de três pinos
o horário eleitoral
o mosquito da dengue
o pé de feijão
a Copa do Mundo
a picanha
o pagodeiro de bar
o técnico da Seleção
o aplicativo de namoro
o funk de academia
o boné de feira
a chinela de dedo
o jacaré do Pantanal
a coxinha de frango
a capivara
a bandeja de esfiha
o pacote de bolacha
o pombo que mora na estátua
`;
if (typeof module !== "undefined") module.exports = PALANQUE;
