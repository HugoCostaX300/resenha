// Perguntas do Passou do Ponto. Respostas numéricas e estáveis (não mudam com o tempo).
// "# Categoria" abre uma categoria. Cada linha: pergunta|resposta|nota opcional mostrada junto da resposta.
const NUMEROS = `
# Corpo humano
Quantos ossos tem o corpo humano adulto?|206|ossos
Quantos dentes tem um adulto com a dentição completa, contando os sisos?|32|dentes
Quantos dentes de leite tem uma criança?|20|dentes
Quantos pares de costelas tem o ser humano?|12|pares
Quantos cromossomos tem uma célula humana comum?|46|cromossomos (23 pares)
Quantos ossos tem uma mão humana, contando o punho?|27|ossos
Quantos ossos tem um pé humano?|26|ossos
Quantos ossos formam o crânio humano?|22|ossos (8 do crânio e 14 da face)
Quantas falanges tem uma mão?|14|falanges
Quantos pares de nervos cranianos tem o ser humano?|12|pares
Quantas semanas dura, em média, uma gestação humana?|40|semanas
Quantas câmaras tem o coração humano?|4|câmaras: dois átrios e dois ventrículos
Quantos litros de sangue tem, em média, um adulto?|5|litros, aproximadamente
Quantas vértebras tem a coluna cervical humana, a do pescoço?|7|vértebras, o mesmo número da girafa
Quantos ossinhos tem o ouvido médio?|3|ossos: martelo, bigorna e estribo
Quantas vértebras tem a coluna de um adulto?|33|vértebras (algumas se fundem no sacro e no cóccix)
Quantos pulmões tem o ser humano?|2|pulmões

# Brasil
Quantos estados tem o Brasil, sem contar o Distrito Federal?|26|estados
Em que ano os portugueses chegaram ao Brasil?|1500|
Em que ano foi proclamada a Independência do Brasil?|1822|
Em que ano foi proclamada a República no Brasil?|1889|
Em que ano foi assinada a Lei Áurea?|1888|
Em que ano Brasília foi inaugurada?|1960|
Quantas estrelas tem a bandeira do Brasil?|27|estrelas
Em que ano o Brasil ganhou sua primeira Copa do Mundo?|1958|na Suécia
Em que ano o Brasil foi tricampeão mundial no México?|1970|
Em que ano o Brasil foi pentacampeão mundial?|2002|
Em que ano aconteceu o 7 a 1 contra a Alemanha?|2014|
Em que ano o real passou a ser a moeda do Brasil?|1994|
Em que ano foi promulgada a Constituição brasileira atual?|1988|
Com quantos países o Brasil faz fronteira?|10|países
Quantos metros de altura tem a estátua do Cristo Redentor, sem o pedestal?|30|metros (38 com o pedestal)
Em que ano o Cristo Redentor foi inaugurado?|1931|
Quantos metros de altura tem o Pão de Açúcar?|396|metros
Em que ano a família real portuguesa chegou ao Brasil?|1808|
Quantos municípios tem o Rio Grande do Sul?|497|municípios
Em que ano começou a Revolução Farroupilha?|1835|
Quantos anos durou a Guerra dos Farrapos?|10|anos (1835 a 1845)
Em que ano Porto Alegre foi fundada?|1772|
Em que ano a cidade de São Paulo foi fundada?|1554|
Em que ano a cidade do Rio de Janeiro foi fundada?|1565|
Qual é o DDD de Porto Alegre?|51|
Qual é o DDD da cidade de São Paulo?|11|
Qual é o DDD da cidade do Rio de Janeiro?|21|
Qual é o DDD de Salvador?|71|
Qual é o DDD de Brasília?|61|
Quantos anos dura o mandato de um senador?|8|anos
Quantos senadores tem cada estado?|3|senadores
Quantos senadores tem o Senado Federal?|81|senadores
Qual a idade mínima para ser presidente do Brasil?|35|anos
A partir de que idade o voto é permitido no Brasil?|16|anos (facultativo até os 18)
Em que ano foi feita a primeira transmissão de TV no Brasil?|1950|pela TV Tupi
Em que ano o Pix foi lançado?|2020|
Em que ano começou o regime militar no Brasil?|1964|
Em que ano aconteceu a Semana de Arte Moderna?|1922|
Em que ano morreu Getúlio Vargas?|1954|
Em que ano as mulheres conquistaram o direito ao voto no Brasil?|1932|
Em que ano o Brasil sediou sua primeira Copa do Mundo?|1950|
Em que ano o Maracanã foi inaugurado?|1950|
Em que ano Fernando Collor sofreu impeachment?|1992|
Quantas ilhas formam o arquipélago de Fernando de Noronha?|21|ilhas
Quantas regiões tem o Brasil, segundo o IBGE?|5|regiões
Em que ano a cidade de Salvador foi fundada?|1549|
Em que ano Dom Pedro II foi coroado imperador?|1841|
Em que ano o Brasil foi bicampeão mundial, no Chile?|1962|
Em que ano o Brasil foi tetracampeão mundial, nos Estados Unidos?|1994|
Quantos quilômetros tem a Ponte Rio-Niterói, arredondando?|13|km
Em que ano a Lei Áurea aboliu a escravidão no Brasil?|1888|

# Mundo
Quantos países são membros da ONU?|193|países
Quantos estados tem os Estados Unidos?|50|estados
Quantos fusos horários tem a Rússia?|11|fusos
Em que ano a Torre Eiffel foi inaugurada?|1889|
Quantos países fazem parte da União Europeia?|27|países
Quantos países fazem parte da Comunidade dos Países de Língua Portuguesa (CPLP)?|9|países
Quantas listras tem a bandeira dos Estados Unidos?|13|listras
Quantas estrelas tem a bandeira dos Estados Unidos?|50|estrelas
Em que ano caiu o Muro de Berlim?|1989|
Quantos metros de altura tem o Monte Everest, desprezando os centímetros?|8848|metros (8.848,86 m na medição de 2020)
Qual a distância média da Terra até a Lua, em quilômetros?|384400|km
Quantos quilômetros tem a circunferência da Terra na linha do Equador?|40075|km
Em que ano Cristóvão Colombo chegou à América?|1492|
Em que ano o Titanic afundou?|1912|
Quantas províncias tem a Argentina?|23|províncias, mais a cidade de Buenos Aires
Quantos países independentes tem a América do Sul?|12|países
Quantos países tem a África?|54|países
Quantos metros de altura tem o Burj Khalifa?|828|metros
Quantos metros tem a Estátua da Liberdade, contando o pedestal?|93|metros
Quantos estados tem a Austrália, sem contar os territórios?|6|estados
Quantas províncias tem o Canadá, sem contar os territórios?|10|províncias
Em que ano o homem pisou na Lua pela primeira vez?|1969|

# Ciência e natureza
Quantos planetas tem o Sistema Solar?|8|planetas
Quantas luas tem Marte?|2|luas (Fobos e Deimos)
Quantos elementos tem a tabela periódica?|118|elementos
Qual é o número atômico do ouro?|79|
Qual é o número atômico do oxigênio?|8|
Qual é o número atômico do carbono?|6|
A que temperatura a água ferve ao nível do mar, em graus Fahrenheit?|212|°F
Quantas patas tem uma aranha?|8|patas
Quantas patas tem um inseto?|6|patas
Quantos corações tem um polvo?|3|corações
Quantos dias a Terra leva para dar uma volta no Sol, desprezando as horas?|365|dias
Quantos dias terrestres Marte leva para dar uma volta no Sol?|687|dias
Quantos minutos inteiros a luz do Sol leva para chegar à Terra?|8|minutos (8 min e 20 s)
Quantos meses dura a gestação de uma elefanta?|22|meses
Quantas vértebras tem o pescoço de uma girafa?|7|vértebras, igual ao nosso
Quantos olhos tem uma abelha?|5|olhos (2 grandes e 3 pequenos)
Em quantas partes se divide o estômago de uma vaca?|4|partes
Qual é o pH da água pura?|7|
Qual a velocidade da luz no vácuo, em quilômetros por segundo, desprezando os metros?|299792|km/s
Qual a velocidade do som no ar a 20 °C, em metros por segundo?|343|m/s
Qual é o número atômico do hidrogênio?|1|
Qual é o número atômico do ferro?|26|
A que temperatura a água congela, em graus Fahrenheit?|32|°F
Quantos braços tem um polvo?|8|braços
Quantas patas tem um caranguejo, contando as pinças?|10|patas
Quantos planetas anões são reconhecidos oficialmente no Sistema Solar?|5|Ceres, Plutão, Haumea, Makemake e Éris
A quantos graus Celsius a água ferve ao nível do mar?|100|°C
Quantos minutos, aproximadamente, a luz do Sol leva para chegar à Terra?|8|minutos, mais ou menos

# Números e contas
Quantos lados tem um icoságono?|20|lados
Quantas arestas tem um cubo?|12|arestas
Quantos vértices tem um cubo?|8|vértices
Quantos graus somam os ângulos internos de um triângulo?|180|graus
Quantos graus somam os ângulos internos de um hexágono?|720|graus
Quanto é 2 elevado a 10?|1024|
Qual é a raiz quadrada de 144?|12|
Quantos segundos tem um dia?|86400|segundos
Quantos minutos tem uma semana?|10080|minutos
Quantas horas tem um ano que não é bissexto?|8760|horas
Quantos metros tem uma milha terrestre, desprezando os centímetros?|1609|metros
Quantos bits tem um byte?|8|bits
Quantas faces tem o dado de RPG chamado d20?|20|faces
Quanto dá a soma de todas as faces de um dado comum?|21|
Quantos lados tem um dodecágono?|12|lados
Quantos zeros tem um bilhão?|9|zeros
Quantos graus tem uma volta completa?|360|graus
Quanto é 15 ao quadrado?|225|
Quantos minutos tem um dia?|1440|minutos
Quantos números primos existem entre 1 e 100?|25|primos
Quantas faces tem um dodecaedro?|12|faces

# História
Em que ano o ser humano pisou na Lua pela primeira vez?|1969|
Em que ano começou a Segunda Guerra Mundial?|1939|
Em que ano terminou a Segunda Guerra Mundial?|1945|
Em que ano começou a Primeira Guerra Mundial?|1914|
Em que ano começou a Revolução Francesa?|1789|
Em que ano os Estados Unidos declararam independência?|1776|
Em que ano aconteceu o ataque às Torres Gêmeas?|2001|
Em que ano foi lançado o primeiro iPhone?|2007|
Em que ano o Google foi fundado?|1998|
Em que ano o Facebook foi criado?|2004|
Em que ano o YouTube foi lançado?|2005|
Em que ano o WhatsApp foi lançado?|2009|
Em que ano Santos Dumont voou com o 14-Bis em Paris?|1906|
Quantos anos durou a Guerra dos Cem Anos?|116|anos (1337 a 1453)
Em que ano morreu Michael Jackson?|2009|
Em que ano aconteceu o acidente nuclear de Chernobyl?|1986|
Em que ano a União Soviética acabou?|1991|
Em que ano Nelson Mandela se tornou presidente da África do Sul?|1994|
Quantos anos Nelson Mandela passou preso?|27|anos
Em que ano aconteceu o primeiro Rock in Rio?|1985|
Em que ano estreou o primeiro Big Brother Brasil?|2002|
Em que ano a OMS declarou a pandemia de covid-19?|2020|
Em que ano Alexander Fleming descobriu a penicilina?|1928|
Em que ano aconteceu a Revolução Russa?|1917|
Em que ano Napoleão foi derrotado na Batalha de Waterloo?|1815|
Em que ano o primeiro ser humano foi ao espaço?|1961|Iuri Gagarin
Em que ano o Orkut foi lançado?|2004|
Em que ano o Instagram foi lançado?|2010|
Em que ano o Twitter foi lançado?|2006|

# Esportes
Quantos minutos tem o tempo regulamentar de um jogo de futebol?|90|minutos
Quantos minutos tem o tempo regulamentar de um jogo da NBA?|48|minutos
Quantos pontos vale um touchdown no futebol americano?|6|pontos
Quantos metros tem uma maratona?|42195|metros
Quantos metros de comprimento tem uma piscina olímpica?|50|metros
Quantas casas tem um tabuleiro de xadrez?|64|casas
Com quantas peças cada jogador começa no xadrez?|16|peças
Com quantas peças cada jogador começa no jogo de damas?|12|peças
Quantos centímetros de altura tem o aro de basquete?|305|cm
Quantos centímetros de altura tem a rede de vôlei masculino?|243|cm
Quantos centímetros de altura tem uma trave de futebol?|244|cm
Quantos centímetros de largura tem um gol de futebol?|732|cm
Quantos buracos tem um campo de golfe completo?|18|buracos
Quantos pinos tem o boliche?|10|pinos
Quantos rounds tem uma luta de boxe profissional valendo título mundial?|12|rounds
Quantos jogadores um time de rúgbi tem em campo?|15|jogadores
Qual a pontuação máxima possível no boliche?|300|pontos
Qual a maior tacada possível na sinuca, sem faltas do adversário?|147|pontos
Quantos minutos dura cada tempo de um jogo de handebol?|30|minutos
Quantos pontos fecham um set de vôlei, sem contar o tie-break?|25|pontos
Quantas voltas tem o Grande Prêmio de Mônaco de Fórmula 1?|78|voltas
Em que ano aconteceu a primeira Copa do Mundo?|1930|no Uruguai
Em que ano o Rio de Janeiro sediou as Olimpíadas?|2016|
Quantas medalhas de ouro olímpicas Michael Phelps ganhou?|23|ouros
Quantas medalhas olímpicas Michael Phelps ganhou no total?|28|medalhas
Quantos títulos mundiais de Fórmula 1 Michael Schumacher conquistou?|7|títulos
Quantos títulos mundiais de Fórmula 1 Ayrton Senna conquistou?|3|títulos
Em que ano morreu Ayrton Senna?|1994|
Em que ano o Grêmio foi fundado?|1903|
Em que ano o Internacional foi fundado?|1909|
Quantos anéis tem o símbolo olímpico?|5|anéis
Quantos jogadores cada time tem em quadra no vôlei?|6|jogadores
Quantos jogadores cada time tem em quadra no basquete?|5|jogadores
Quantos títulos mundiais de Fórmula 1 Nelson Piquet conquistou?|3|títulos
Quantos games, no mínimo, um jogador precisa vencer para fechar um set de tênis?|6|games
Quantos buracos tem um campo de golfe oficial?|18|buracos
Quantos quilômetros tem uma maratona, arredondando?|42|km (42,195 km)
Quantas peças cada jogador tem no início de uma partida de xadrez?|16|peças

# Cultura pop
Quantas teclas tem um piano comum?|88|teclas
Quantas teclas brancas tem um piano comum?|52|teclas
Quantas cordas tem um violino?|4|cordas
Quantos filmes tem a saga original de Harry Potter?|8|filmes
Quantos livros tem a saga original de Harry Potter?|7|livros
Quantos episódios tem a série Friends?|236|episódios
Quantas temporadas tem a série Friends?|10|temporadas
Quantos episódios tem Breaking Bad?|62|episódios
Quantos episódios tem Game of Thrones?|73|episódios
Em que ano foi lançado o primeiro Toy Story?|1995|
Em que ano foi lançado o filme Titanic?|1997|
Quantos Oscars o filme Titanic ganhou?|11|Oscars
Em que ano estreou o primeiro filme de Star Wars?|1977|
Quantos filmes tem a saga principal de Star Wars, a dos Skywalker?|9|filmes
Quantos Pokémon existiam na primeira geração?|151|Pokémon
Em que ano foi lançado o primeiro Super Mario Bros.?|1985|
Em que ano foi lançado o primeiro PlayStation?|1994|no Japão
Em que ano foi lançado o álbum Thriller, de Michael Jackson?|1982|
Quantos integrantes tinham os Mamonas Assassinas?|5|integrantes
Em que ano aconteceu o acidente com os Mamonas Assassinas?|1996|
Quantos integrantes tem o BTS?|7|integrantes
Quantos dedos tem cada mão de um personagem dos Simpsons?|4|dedos
Quantas Joias do Infinito existem nos filmes da Marvel?|6|joias
Em que ano Os Simpsons estrearam como série?|1989|
Em que ano Chaves estreou no SBT?|1984|
Em que ano foi lançado o filme Cidade de Deus?|2002|
Quantas indicações ao Oscar teve Cidade de Deus?|4|indicações
Em que ano foi lançado o filme O Auto da Compadecida?|2000|
Em que ano foi lançado o filme Tropa de Elite?|2007|
Quantas peças tem um dominó comum?|28|peças
Quantos quadradinhos coloridos tem um cubo mágico 3x3?|54|quadradinhos
Quantos blocos tem um jogo de Jenga?|54|blocos
Quantas casas tem o tabuleiro do Banco Imobiliário?|40|casas
Quantos anões acompanham a Branca de Neve?|7|anões
Quantas cordas tem um violão comum?|6|cordas
Quantos integrantes tinham os Beatles?|4|integrantes
Em que ano foi lançado o primeiro filme do Shrek?|2001|
Em que ano estreou nos cinemas o primeiro filme de Harry Potter?|2001|
Em que ano foi lançado o primeiro filme do Homem de Ferro?|2008|
Em que ano estreou a animação original de O Rei Leão?|1994|

# Dia a dia
Quantos mililitros tem uma lata de refrigerante comum no Brasil?|350|ml
Quantas folhas tem uma resma de papel sulfite?|500|folhas
Quantos dígitos tem um CPF?|11|dígitos
Quantos dígitos tem um CEP?|8|dígitos
Quantos dígitos tem um número de celular no Brasil, sem o DDD?|9|dígitos
Qual o valor da nota de real de maior valor?|200|reais
Quantos valores diferentes de moeda o real tem, contando a de 1 centavo?|6|moedas (1, 5, 10, 25 e 50 centavos e 1 real)
Quantas cores tem o arco-íris, na divisão tradicional?|7|cores
Qual a idade mínima para tirar carteira de motorista no Brasil?|18|anos
Quantos anos de casamento celebram as bodas de prata?|25|anos
Quantos anos de casamento celebram as bodas de ouro?|50|anos
Quantos anos de casamento celebram as bodas de diamante?|60|anos
Quantos centímetros tem uma régua escolar comum?|30|cm
Quantas cartas tem um baralho comum, sem os coringas?|52|cartas
Com quantas cartas se joga truco no Brasil?|40|cartas
Quantos signos tem o zodíaco?|12|signos
Quantas letras tem o alfabeto da língua portuguesa?|26|letras
Quantos dias dura a Quaresma?|40|dias
Quantos ovos tem uma dúzia e meia?|18|ovos
Quantas casas tem um jogo da velha?|9|casas
Quantas horas tem uma semana?|168|horas
Quantos dias tem um ano bissexto?|366|dias
Quantos dígitos tem um CNPJ?|14|dígitos
Quantos meses do ano têm 31 dias?|7|meses
Quantos dias tem fevereiro num ano bissexto?|29|dias
Quantos segundos tem uma hora?|3600|segundos
Quantas cores tem o arco-íris, na divisão mais comum?|7|cores
`;
if (typeof module !== "undefined") module.exports = NUMEROS;
