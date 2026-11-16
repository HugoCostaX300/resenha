// Perguntas da Mentira Boa. Uma por linha: pergunta com ____|resposta verdadeira|mentira da casa
// Só curiosidades bem documentadas. A mentira da casa entra junto com as mentiras dos jogadores.
const MENTIRAS = `
Antes de se chamar Google, o buscador se chamava ____.|BackRub|Googol
A Coca-Cola foi criada por um farmacêutico e vendida no começo como ____.|remédio|bebida para atletas
O animal nacional da Escócia é o ____.|unicórnio|cervo
Os flamingos são cor-de-rosa por causa ____.|do que eles comem|do sol forte
O nome Lego vem de uma expressão dinamarquesa que significa ____.|brinque bem|peça encaixada
O formato do Pac-Man foi inspirado numa ____.|pizza sem uma fatia|moeda furada
Entre 1808 e 1821, a capital do Império Português ficou em ____.|Rio de Janeiro|Salvador
A palavra "salário" tem origem na palavra latina para ____.|sal|trabalho
Diferente de todas as outras, a bandeira do Nepal tem o formato de ____.|dois triângulos|um círculo
Em inglês, um bando de corvos é chamado de "a ____ of crows".|murder|shadow
O sangue do polvo é de cor ____.|azul|verde
Por baixo do pelo branco, a pele do urso-polar é ____.|preta|rosa
Cleópatra viveu mais perto, no tempo, ____ do que da construção da Grande Pirâmide.|do pouso na Lua|da invenção do avião
A Universidade de Oxford é mais antiga do que o Império ____.|Asteca|Romano
Na Islândia, existe um aplicativo que avisa duas pessoas se elas ____.|são parentes|estão com sono
Na Suíça, é proibido ter só um ____, porque ele precisa de companhia.|porquinho-da-índia|peixe-beta
Em 1932, o exército da Austrália entrou em guerra contra ____ e perdeu.|emus|cangurus
O primeiro produto vendido no mundo com código de barras foi um pacote de ____.|chiclete|arroz
A Nintendo foi fundada em 1889 para vender ____.|cartas de baralho|guarda-chuvas
Antes de fazer celulares, a Nokia começou fabricando ____.|papel|relógios
O Kinder Ovo é proibido nos Estados Unidos porque ____.|tem brinquedo dentro da comida|tem açúcar demais
Abraham Lincoln está no Hall da Fama do ____.|wrestling|boxe
O criador da embalagem da Pringles teve parte das cinzas enterrada ____.|numa lata de Pringles|num pacote de batata
Entre 1912 e 1948, as Olimpíadas deram medalhas para competições de ____.|arte|culinária
O cabo de guerra já foi esporte ____.|olímpico|proibido
Quando chegou à Europa, o tomate foi considerado ____ por muita gente.|venenoso|sagrado
Antes de virar laranja, a cenoura cultivada costumava ser ____.|roxa|branca e azul
Em Vênus, um dia dura mais do que ____.|um ano|uma semana na Terra
Os golfinhos dormem com ____ acordada.|metade do cérebro|a cauda
Entre os cavalos-marinhos, quem fica grávido é ____.|o macho|o mais velho
A língua da girafa é de cor ____.|roxa|amarela
Uma substância do intestino do cachalote, o âmbar-gris, é usada para fazer ____.|perfume|chiclete
O nome Big Ben, na verdade, é do ____ e não da torre.|sino|relojoeiro
Antes de se chamar Mickey, o personagem quase se chamou ____.|Mortimer|Melvin
O Mario, do Super Mario, apareceu pela primeira vez trabalhando como ____.|carpinteiro|bombeiro
A sigla Wi-Fi significa ____.|nada, é só uma marca|wireless fidelity
O "QR" de QR Code vem do inglês "quick ____".|response|reader
O primeiro vídeo publicado no YouTube foi gravado ____.|num zoológico|numa cozinha
A primeira mensagem SMS da história, em 1992, dizia ____.|Feliz Natal|Alô, tá me ouvindo?
Antes de se chamar Amazon, a loja se chamava ____.|Cadabra|Bookstore
Na primeira versão, o nome do Twitter era escrito ____.|twttr|tweetr
O nome Pepsi vem de dispepsia, que quer dizer ____.|má digestão|refrigerante gelado
No século XIX, o ketchup foi vendido nos Estados Unidos como ____.|remédio|tinta
O Pão de Açúcar ganhou esse nome por lembrar ____.|as formas cônicas de açúcar|um bolo de noiva
Vista de cima, a planta de Brasília lembra ____.|um avião|uma estrela
Em tupi, "pipoca" quer dizer ____.|pele estourada|milho que pula
Em tupi, "abacaxi" quer dizer ____.|fruta cheirosa|fruta com coroa
Em tupi, "capivara" quer dizer ____.|comedora de capim|rato da água
Os jacarés não conseguem ____.|colocar a língua para fora|nadar de costas
A única letra que não aparece no nome de nenhum estado americano é ____.|Q|Z
Os tubarões existem há mais tempo que ____.|as árvores|os oceanos
O "chu" de Pikachu imita ____.|o guincho de um rato|um espirro
A Mona Lisa não tem ____.|sobrancelhas|orelhas
No nome original de Chaves, "El Chavo del Ocho", o "Ocho" se refere ____.|ao canal 8 da TV|ao número da casa
Na primeira revista em que apareceu, o Hulk era ____.|cinza|vermelho
Nos primeiros quadrinhos, o Super-Homem não voava, ele ____.|dava saltos enormes|corria rápido
O nome completo da Barbie é Barbara Millicent ____.|Roberts|Johnson
O jogo que deu origem ao Monopoly foi criado para ____.|criticar os monopólios|ensinar matemática
Na Dinamarca, quem faz 25 anos solteiro leva um banho de ____.|canela|farinha
Na Coreia do Sul, muita gente acredita que dormir com ____ ligado pode matar.|ventilador|celular
No Japão, existe um festival em que lutadores de sumô tentam fazer ____ chorar.|bebês|os juízes
Na Finlândia, existe um campeonato mundial de carregar ____.|a esposa|troncos na neve
Na Espanha, na virada do ano, cada pessoa come doze ____.|uvas|azeitonas
O Coliseu de Roma já foi alagado para encenar ____.|batalhas navais|corridas de cavalo
A Torre Eiffel foi construída para ____ e quase foi desmontada depois.|uma feira mundial|o aniversário de Paris
As abelhas conseguem reconhecer ____.|rostos humanos|o próprio nome
Os coalas têm impressões digitais muito parecidas com as ____.|dos humanos|dos macacos
O coração de um camarão fica na ____.|cabeça|cauda
Os ratos dão risadinhas quando sentem ____.|cócegas|frio
Mel puro e bem fechado ____.|praticamente não estraga|estraga em seis meses
A cor laranja recebeu esse nome por causa ____.|da fruta|do pôr do sol
O hino nacional da Grécia tem ____ estrofes.|158|12
`;
if (typeof module !== "undefined") module.exports = MENTIRAS;
