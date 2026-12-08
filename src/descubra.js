// Perguntas do Descubra a Pergunta. Uma por linha: pergunta|resposta.
// Só fatos estáveis e bem conhecidos. A pergunta aparece escondida, palavra por palavra.
const DESCUBRA = `
Quem foi o general francês que se tornou imperador e foi derrotado na Batalha de Waterloo?|Napoleão Bonaparte
Qual artista italiano pintou a Mona Lisa, que está exposta no Museu do Louvre?|Leonardo da Vinci
Qual escultor italiano esculpiu a estátua de Davi e pintou o teto da Capela Sistina?|Michelangelo
Qual é o maior planeta do Sistema Solar, conhecido pela sua Grande Mancha Vermelha?|Júpiter
Qual planeta do Sistema Solar é famoso pelos anéis e é o sexto a partir do Sol?|Saturno
Qual planeta é conhecido como planeta vermelho e é o quarto a partir do Sol?|Marte
Qual é o planeta mais próximo do Sol em todo o Sistema Solar?|Mercúrio
Qual é a estrela mais próxima da Terra, que fica no centro do Sistema Solar?|O Sol
Qual é o único satélite natural da Terra, visitado por astronautas em 1969?|A Lua
Quem foi o primeiro ser humano a pisar na Lua, durante a missão Apollo 11?|Neil Armstrong
Qual foi o primeiro ser humano a viajar para o espaço, em 1961, a bordo da Vostok 1?|Iuri Gagarin
Qual cientista formulou a teoria da relatividade e ficou famoso pela equação E igual a mc ao quadrado?|Albert Einstein
Qual cientista inglês formulou a lei da gravitação universal, segundo a história, depois de ver uma maçã cair?|Isaac Newton
Qual naturalista inglês propôs a teoria da evolução por seleção natural no livro A Origem das Espécies?|Charles Darwin
Qual cientista polonesa ganhou o Prêmio Nobel em física e em química por suas pesquisas sobre radioatividade?|Marie Curie
Qual brasileiro é conhecido como o pai da aviação e voou com o 14-Bis em Paris em 1906?|Santos Dumont
Qual navegador português comandou a frota que chegou ao Brasil em 1500?|Pedro Álvares Cabral
Qual navegador genovês chegou à América em 1492 navegando a serviço da Espanha?|Cristóvão Colombo
Quem proclamou a independência do Brasil em 1822 às margens do riacho do Ipiranga?|Dom Pedro I
Qual princesa assinou a Lei Áurea, que aboliu a escravidão no Brasil em 1888?|Princesa Isabel
Qual militar proclamou a República no Brasil em 15 de novembro de 1889?|Marechal Deodoro da Fonseca
Qual inconfidente mineiro, conhecido por um apelido ligado à sua profissão de dentista, foi enforcado em 1792?|Tiradentes
Qual cidade foi a capital do Brasil antes de Brasília, até o ano de 1960?|Rio de Janeiro
Qual cidade foi a primeira capital do Brasil, durante o período colonial?|Salvador
Qual presidente brasileiro inaugurou Brasília como nova capital do país em 1960?|Juscelino Kubitschek
Quais arquitetos projetaram os principais prédios de Brasília e o plano da cidade?|Oscar Niemeyer e Lúcio Costa
Qual é o maior país da América do Sul em área e também em população?|Brasil
Qual é o maior país do mundo em área, que fica entre a Europa e a Ásia?|Rússia
Qual é o maior oceano do planeta Terra, que banha a costa oeste das Américas?|Oceano Pacífico
Qual é o oceano que banha todo o litoral brasileiro?|Oceano Atlântico
Qual é o rio que atravessa a maior floresta tropical do mundo e despeja mais água no oceano?|Rio Amazonas
Qual é a montanha mais alta do mundo, localizada na cordilheira do Himalaia?|Monte Everest
Qual é o maior deserto quente do mundo, que ocupa boa parte do norte da África?|Deserto do Saara
Qual cordilheira atravessa a costa oeste da América do Sul, passando por Chile e Peru?|Cordilheira dos Andes
Qual país tem formato de bota e tem Roma como capital?|Itália
Qual é a capital da França, onde fica a Torre Eiffel?|Paris
Qual é a capital da Argentina, cidade famosa pelo tango?|Buenos Aires
Qual é a capital do Japão, que sediou os Jogos Olímpicos de 1964 e de 2021?|Tóquio
Qual é a capital da Inglaterra, cortada pelo rio Tâmisa?|Londres
Qual é a capital da Espanha, onde fica o Museu do Prado?|Madri
Qual é a capital de Portugal, cidade das sete colinas às margens do rio Tejo?|Lisboa
Qual é a capital da Alemanha, cidade que ficou dividida por um muro até 1989?|Berlim
Qual é a capital do Egito, perto de onde ficam as pirâmides de Gizé?|Cairo
Qual é a capital dos Estados Unidos, onde fica a Casa Branca?|Washington
Qual é a capital do Rio Grande do Sul, cidade às margens do Guaíba?|Porto Alegre
Qual é a capital da Bahia, cidade conhecida pelo Pelourinho e pelo Elevador Lacerda?|Salvador
Qual é a capital de Minas Gerais, planejada e inaugurada no fim do século 19?|Belo Horizonte
Qual é a capital do Amazonas, onde fica o Teatro Amazonas e o encontro das águas?|Manaus
Qual é a capital de Pernambuco, conhecida como a Veneza brasileira por causa das pontes?|Recife
Qual é a capital do Paraná, famosa pelo Jardim Botânico e pelo frio?|Curitiba
Em qual cidade brasileira ficam o Cristo Redentor e o Pão de Açúcar?|Rio de Janeiro
Em qual cidade fica a Estátua da Liberdade, presente da França aos Estados Unidos?|Nova York
Em qual país fica Machu Picchu, a cidade inca no alto das montanhas?|Peru
Em qual país ficam as pirâmides de Gizé e a Grande Esfinge?|Egito
Em qual país fica o Taj Mahal, mausoléu de mármore branco construído por um imperador?|Índia
Em qual país fica a Grande Muralha, construída ao longo de séculos para proteger o império?|China
Em qual cidade fica o Coliseu, onde gladiadores lutavam na antiguidade?|Roma
Qual autor brasileiro escreveu Dom Casmurro, livro em que Bentinho desconfia de Capitu?|Machado de Assis
Qual escritor inglês escreveu Romeu e Julieta e Hamlet?|William Shakespeare
Qual escritor espanhol escreveu Dom Quixote, a história de um cavaleiro que luta contra moinhos de vento?|Miguel de Cervantes
Qual escritor brasileiro criou o Sítio do Picapau Amarelo, com Emília e Visconde de Sabugosa?|Monteiro Lobato
Qual escritor francês escreveu O Pequeno Príncipe?|Antoine de Saint-Exupéry
Qual autora britânica escreveu a série de livros Harry Potter?|J. K. Rowling
Qual escritor brasileiro escreveu Grande Sertão: Veredas, com o personagem Riobaldo?|Guimarães Rosa
Qual autor escreveu O Alquimista, um dos livros brasileiros mais vendidos no mundo?|Paulo Coelho
Qual compositor alemão continuou compondo mesmo surdo e escreveu a Nona Sinfonia?|Ludwig van Beethoven
Qual compositor austríaco foi uma criança prodígio e compôs A Flauta Mágica?|Wolfgang Amadeus Mozart
Qual pintor holandês cortou parte da própria orelha e pintou A Noite Estrelada?|Vincent van Gogh
Qual pintor espanhol pintou Guernica e é um dos criadores do cubismo?|Pablo Picasso
Qual pintora brasileira do modernismo pintou o quadro Abaporu, em 1928?|Tarsila do Amaral
Qual cantor e compositor brasileiro gravou Garota de Ipanema com Tom Jobim e é chamado de pai da bossa nova?|João Gilberto
Qual banda inglesa de Liverpool tinha John, Paul, George e Ringo?|The Beatles
Qual cantor americano ficou conhecido como o Rei do Pop e lançou o álbum Thriller?|Michael Jackson
Qual cantor americano é chamado de Rei do Rock e morava em Graceland?|Elvis Presley
Qual jogador brasileiro é o único a ganhar três Copas do Mundo e ficou conhecido como Rei do Futebol?|Pelé
Qual piloto brasileiro foi tricampeão de Fórmula 1 e morreu em Ímola em 1994?|Ayrton Senna
Em qual ano a seleção brasileira ganhou sua primeira Copa do Mundo, na Suécia?|1958
Qual seleção eliminou o Brasil por 7 a 1 na semifinal da Copa do Mundo de 2014?|Alemanha
Qual país sediou a primeira Copa do Mundo de futebol, em 1930?|Uruguai
Qual esporte é disputado em Wimbledon, o torneio mais antigo do mundo na modalidade?|Tênis
Em qual cidade grega foram realizados os primeiros Jogos Olímpicos da era moderna, em 1896?|Atenas
Quantos jogadores de cada time ficam em campo numa partida oficial de futebol?|11
Quantos anéis aparecem na bandeira dos Jogos Olímpicos?|5
Quantos lados tem um hexágono?|6
Qual número é ao mesmo tempo os segundos de um minuto e os minutos de uma hora?|60
Quantos dias tem um ano bissexto?|366
Quantos estados tem o Brasil, sem contar o Distrito Federal?|26
Qual é o maior órgão do corpo humano, que cobre todo o corpo?|A pele
Qual órgão do corpo humano bombeia o sangue para todo o corpo?|O coração
Qual órgão do corpo humano filtra o sangue e produz a urina?|Os rins
Qual é o osso mais longo do corpo humano, que fica na coxa?|Fêmur
Qual gás os seres humanos respiram para viver e as plantas liberam na fotossíntese?|Oxigênio
Qual é a fórmula química da água, formada por hidrogênio e oxigênio?|H2O
Qual é o símbolo químico do ouro na tabela periódica?|Au
Qual é o animal terrestre mais rápido do mundo, que vive na África?|Guepardo
Qual é o maior animal do planeta, um mamífero que vive no oceano?|Baleia-azul
Qual é o maior felino das Américas, comum no Pantanal e na Amazônia?|Onça-pintada
Qual ave brasileira de bico enorme e colorido é símbolo de muitas florestas tropicais?|Tucano
Qual é o maior roedor do mundo, que vive em rios e lagoas do Brasil?|Capivara
Qual animal é o único mamífero capaz de voar de verdade?|Morcego
Qual inseto produz o mel e vive em colmeias com uma rainha?|Abelha
Qual personagem do folclore brasileiro tem uma perna só, usa gorro vermelho e fuma cachimbo?|Saci-Pererê
Qual personagem do folclore brasileiro tem os pés virados para trás para enganar os caçadores?|Curupira
Qual empresa de tecnologia foi fundada por Steve Jobs e Steve Wozniak numa garagem?|Apple
Qual empresa criou o sistema operacional Windows e foi fundada por Bill Gates?|Microsoft
Quem criou o Facebook quando ainda era estudante da Universidade Harvard?|Mark Zuckerberg
Qual personagem de Walt Disney é um rato com orelhas redondas e luvas brancas?|Mickey Mouse
Qual personagem de quadrinhos é o alter ego de Bruce Wayne em Gotham City?|Batman
Qual super-herói vem do planeta Krypton e trabalha como jornalista no Planeta Diário?|Super-Homem
Qual saga de filmes tem Luke Skywalker, Darth Vader e a Estrela da Morte?|Star Wars
Em qual filme da Pixar um peixe-palhaço atravessa o oceano procurando o filho?|Procurando Nemo
Qual navio de luxo afundou em 1912 depois de bater num iceberg na primeira viagem?|Titanic
Qual cientista inglês criou a primeira vacina, contra a varíola, no final do século XVIII?|Edward Jenner
Qual cientista escocês descobriu a penicilina em 1928, ao observar um fungo no laboratório?|Alexander Fleming
Qual cientista italiano aperfeiçoou o telescópio e defendeu que a Terra gira em torno do Sol?|Galileu Galilei
Qual inventor americano ficou famoso pela lâmpada elétrica incandescente e pelo fonógrafo?|Thomas Edison
Qual cientista russo organizou a primeira tabela periódica dos elementos químicos?|Dmitri Mendeleiev
Qual navegador português chegou à Índia por mar em 1498, contornando a África?|Vasco da Gama
Qual é o planeta mais quente do Sistema Solar, coberto por nuvens grossas de ácido sulfúrico?|Vênus
Qual planeta do Sistema Solar gira quase deitado, com o eixo inclinado em relação à órbita?|Urano
Qual é o planeta mais distante do Sol desde que Plutão deixou de ser considerado planeta?|Netuno
Qual é o maior continente do mundo, tanto em área quanto em população?|Ásia
Qual é a capital da Austrália, que muita gente confunde com Sydney?|Camberra
Qual é a capital do Canadá, que muita gente confunde com Toronto?|Ottawa
Qual país europeu é famoso pelos moinhos de vento, pelas tulipas e pelos tamancos de madeira?|Holanda
Qual cidade italiana é famosa pelos canais e pelos passeios de gôndola?|Veneza
Qual país deu a Estátua da Liberdade de presente aos Estados Unidos?|França
Qual é a montanha mais alta da América do Sul, na Cordilheira dos Andes?|Aconcágua
Qual é o maior bioma do Brasil, que ocupa quase metade do território nacional?|Amazônia
Qual planície alagável fica em Mato Grosso e Mato Grosso do Sul e é famosa pelos jacarés?|Pantanal
Qual é o estado brasileiro com a maior população do país?|São Paulo
Qual é o maior estado brasileiro em área territorial, no norte do país?|Amazonas
Qual é o menor estado brasileiro em área territorial, no Nordeste?|Sergipe
Qual cidade planejada no Planalto Central é a capital do Brasil desde 1960?|Brasília
Qual compositor brasileiro escreveu Garota de Ipanema junto com Vinicius de Moraes?|Tom Jobim
Qual poeta mineiro escreveu o poema No meio do caminho, sobre uma pedra no caminho?|Carlos Drummond de Andrade
Qual escritor baiano escreveu Capitães da Areia e Gabriela, Cravo e Canela?|Jorge Amado
Qual escritora brasileira, nascida na Ucrânia, escreveu A Hora da Estrela?|Clarice Lispector
Qual pintor espanhol surrealista pintou relógios derretidos e tinha um bigode famoso?|Salvador Dalí
Qual banda britânica de rock lançou o álbum The Dark Side of the Moon?|Pink Floyd
Qual cantor brasileiro é chamado de Rei e gravou Detalhes e Emoções?|Roberto Carlos
Qual cantora carioca ficou famosa com Show das Poderosas e Envolver?|Anitta
Qual jogador brasileiro foi eleito o melhor do mundo em 2007, quando jogava no Milan?|Kaká
Qual nadador americano ganhou 23 medalhas de ouro olímpicas, o maior recordista da história?|Michael Phelps
Qual velocista jamaicano é o recordista mundial dos 100 metros rasos, com 9,58 segundos?|Usain Bolt
Qual seleção ganhou a Copa do Mundo de 2022, no Catar, com Messi como capitão?|Argentina
Qual gás as plantas absorvem do ar para fazer a fotossíntese?|Gás carbônico
Qual é o símbolo químico do ferro na tabela periódica?|Fe
Qual é o maior animal terrestre do mundo, que tem tromba e orelhas enormes?|Elefante-africano
Qual é a ave mais rápida do mundo, que passa de 300 km/h num mergulho?|Falcão-peregrino
Qual é a maior ave do mundo, que não voa mas corre muito rápido?|Avestruz
Qual animal australiano anda pulando e carrega o filhote numa bolsa na barriga?|Canguru
Qual Pokémon amarelo de bochechas vermelhas acompanha o Ash no desenho?|Pikachu
Qual encanador bigodudo de boné vermelho é o mascote mais famoso da Nintendo?|Mario
Qual personagem de Mauricio de Sousa é dentuça e anda com um coelho azul de pelúcia?|Mônica
Qual ogro verde mora num pântano e se casa com a princesa Fiona?|Shrek
Qual detetive criado por Arthur Conan Doyle morava na Baker Street, em Londres?|Sherlock Holmes
Em que ano caiu o Muro de Berlim, que dividia a cidade em duas?|1989
Qual povo antigo construiu a cidade de Machu Picchu, nos Andes peruanos?|Incas
Qual líder indiano conduziu a independência da Índia com resistência não violenta?|Mahatma Gandhi
Qual líder sul-africano passou 27 anos preso e se tornou presidente em 1994?|Nelson Mandela
Qual empresa é dona do sistema operacional Android, usado na maioria dos celulares?|Google
Qual empresa sul-coreana fabrica os celulares da linha Galaxy?|Samsung
Qual é o órgão do corpo humano responsável por bombear o sangue?|Coração
Qual é o único satélite natural da Terra?|Lua
Qual compositor alemão continuou compondo mesmo depois de ficar surdo e escreveu a Nona Sinfonia?|Beethoven
Qual é o nome da moeda usada no Japão?|Iene
Qual é o deserto mais quente e maior da África?|Saara
Qual é o idioma oficial do Brasil?|Português
`;
if (typeof module !== "undefined") module.exports = DESCUBRA;
