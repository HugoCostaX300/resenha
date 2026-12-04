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
`;
if (typeof module !== "undefined") module.exports = PALANQUE;
