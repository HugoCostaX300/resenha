// Temas do Top 5. Uma por linha: tema|item|item|item|item|item
// Quem é a vez ordena do que mais gosta (1º) ao que menos gosta (5º). Os outros tentam acertar a ordem.
const TOP5 = `
Comidas de festa|Coxinha|Brigadeiro|Pastel|Kibe|Bolo
Sabores de pizza|Calabresa|Margherita|Portuguesa|Frango com catupiry|Quatro queijos
Lanches de madrugada|Miojo|Pão com ovo|Pizza fria|Cachorro-quente|Sanduíche de geladeira
Bebidas|Cerveja|Refrigerante|Suco natural|Café|Água com gás
Sobremesas|Pudim|Sorvete|Mousse de maracujá|Pavê|Torta de limão
Doces de festa junina|Paçoca|Pé de moleque|Canjica|Pamonha|Quentão
Comidas de churrasco|Picanha|Linguiça|Coração de frango|Pão de alho|Costela
Cafés da manhã|Pão com manteiga|Tapioca|Cuscuz|Ovos mexidos|Frutas
Programas de sábado|Balada|Barzinho|Cinema|Ficar em casa|Churrasco com amigos
Lugares para viajar|Praia|Serra|Cidade grande|Interior|Exterior
Estações do ano|Verão|Outono|Inverno|Primavera|Época de chuva
Animais de estimação|Cachorro|Gato|Peixe|Passarinho|Tartaruga
Gêneros de filme|Comédia|Terror|Ação|Romance|Animação
Gêneros musicais|Sertanejo|Funk|Rock|Pagode|MPB
Redes sociais|Instagram|TikTok|WhatsApp|YouTube|X
Superpoderes|Voar|Ficar invisível|Ler mentes|Teletransporte|Super força
Matérias da escola|Matemática|Português|História|Educação física|Biologia
Tarefas de casa|Lavar louça|Passar roupa|Limpar banheiro|Cozinhar|Tirar o lixo
Sabores de sorvete|Chocolate|Morango|Flocos|Creme|Limão
Jeitos de comer ovo|Frito|Mexido|Cozido|Omelete|Pochê
Esportes para assistir|Futebol|Vôlei|Fórmula 1|Basquete|MMA
Comidas de praia|Milho|Picolé|Camarão|Queijo coalho|Açaí
Salgados de padaria|Esfiha|Enroladinho|Empada|Croissant|Pão de queijo
Frutas|Manga|Morango|Uva|Banana|Abacaxi
Destinos no Brasil|Rio de Janeiro|Gramado|Fernando de Noronha|Salvador|Bonito
Meios de transporte|Carro|Moto|Bicicleta|Ônibus|Avião
Profissões|Médico|Professor|Influencer|Engenheiro|Chef de cozinha
Festas do ano|Natal|Ano-Novo|Carnaval|Festa junina|Aniversário
Dias da semana|Segunda|Quarta|Sexta|Sábado|Domingo
Coisas para fazer num domingo de chuva|Maratonar série|Dormir|Cozinhar|Jogar videogame|Ler um livro
Vícios inofensivos|Café|Chocolate|Celular|Refrigerante|Séries
Jogos de tabuleiro e cartas|Uno|Banco Imobiliário|Truco|War|Xadrez
Bichos selvagens|Leão|Golfinho|Panda|Elefante|Lobo
Massas|Lasanha|Nhoque|Espaguete à bolonhesa|Ravioli|Macarrão com queijo
Jeitos de passar as férias|Viajar|Dormir|Trabalhar extra|Visitar a família|Fazer um curso
Cheiros|Café passando|Chuva na terra|Pão saindo do forno|Roupa limpa|Livro novo
Personagens de desenho|Bob Esponja|Pica-Pau|Scooby-Doo|Homer Simpson|Pikachu
Tipos de festa|Aniversário surpresa|Churrasco|Festa à fantasia|Karaokê|Jantar em casa
Cortes de carne|Picanha|Fraldinha|Alcatra|Maminha|Costela
Coisas que dão preguiça|Acordar cedo|Ir à academia|Responder mensagem|Lavar o carro|Fazer compras
Brinquedos de parque|Montanha-russa|Roda-gigante|Carrinho bate-bate|Barco viking|Casa do terror
Sanduíches|X-salada|Misto-quente|Bauru|X-tudo|Sanduíche natural
Lugares para morar|Apartamento na cidade|Casa no interior|Casa na praia|Sítio|Cobertura
Comidas de boteco|Batata frita|Bolinho de bacalhau|Torresmo|Isca de peixe|Calabresa acebolada
Coisas para fazer na praia|Nadar|Pegar sol|Jogar futevôlei|Comer|Dormir na areia
Bebidas quentes|Café|Chocolate quente|Chá|Chimarrão|Quentão
Tipos de viagem|Mochilão|Cruzeiro|Resort com tudo incluso|Road trip|Acampamento
Jeitos de se comunicar|Áudio|Texto|Ligação|Videochamada|Pessoalmente
Momentos do dia|Manhã cedo|Hora do almoço|Fim de tarde|Noite|Madrugada
Doces|Chocolate|Bala de goma|Pirulito|Chiclete|Algodão-doce
Coisas para ganhar de presente|Roupa|Perfume|Livro|Eletrônico|Experiência
Coisas de criança que você ainda faz|Assistir desenho|Comer cereal de janta|Brincar de massinha|Dormir de pelúcia|Pular na cama
Músicas para cantar no karaokê|Sertanejo sofrência|Rock dos anos 80|Pagode dos anos 90|Funk|Música de novela
Times de super-heróis|Vingadores|Liga da Justiça|X-Men|Quarteto Fantástico|Os Incríveis
Climas|Calor de 35 graus|Frio de 5 graus|Chuva fininha|Céu nublado|Ventania
Coisas para fazer com o grupo|Viajar juntos|Jogar jogo de tabuleiro|Ir a um show|Fazer um churrasco|Sair para dançar
Sabores de salgadinho|Queijo|Presunto|Cebola e salsa|Churrasco|Bacon
Jeitos de comer batata|Frita|Purê|Assada|Chips|Rösti
Coisas que dão medo|Altura|Barata|Escuro|Palhaço|Agulha
Filmes de infância|O Rei Leão|Toy Story|Shrek|Procurando Nemo|Esqueceram de Mim
Sabores de suco|Laranja|Uva|Maracujá|Limão|Abacaxi com hortelã
Comidas de vó|Bolo de fubá|Arroz de forno|Sopa|Feijão tropeiro|Doce de leite
Lugares para um primeiro encontro|Cinema|Restaurante|Parque|Barzinho|Sorveteria
Coisas para fazer sozinho|Ir ao cinema|Viajar|Almoçar fora|Ir a um show|Fazer trilha
Bichos de fazenda|Vaca|Cavalo|Galinha|Porco|Ovelha
Cores|Azul|Vermelho|Verde|Preto|Amarelo
Instrumentos musicais|Violão|Bateria|Piano|Pandeiro|Saxofone
Talentos para ter|Cantar|Dançar|Desenhar|Cozinhar|Tocar um instrumento
Comidas japonesas|Sushi|Temaki|Hot roll|Yakisoba|Guioza
Coisas que você faz no celular|Ver vídeos|Conversar|Jogar|Ler notícias|Fazer compras
Jeitos de dormir|De barriga para cima|De lado|De bruços|Abraçado no travesseiro|Todo enrolado no cobertor
Trabalhos dos sonhos|Testador de colchão|Crítico de restaurante|Influencer de viagem|Jogador de videogame|Dono de cafeteria
Feriados|Natal|Carnaval|Páscoa|Feriado prolongado|Ano-Novo
Coisas que irritam|Barulho de mastigar|Fila|Gente atrasada|Áudio de cinco minutos|Internet lenta
Comidas brasileiras|Feijoada|Moqueca|Acarajé|Arroz carreteiro|Pão de queijo
Jeitos de ver filme|No cinema|No sofá|Na cama|No celular|No avião
Sabores de chocolate|Ao leite|Meio amargo|Branco|Com amendoim|Com castanha
Lugares da casa|Quarto|Sala|Cozinha|Varanda|Banheiro
Coisas para fazer num dia de folga|Dormir até tarde|Sair para comer|Fazer exercício|Arrumar a casa|Ficar no celular
Tipos de pão|Pão francês|Pão de forma|Pão sírio|Baguete|Pão integral
Personagens de terror|Freddy Krueger|Chucky|Jason|Pennywise|Samara
Lanches de cinema|Pipoca doce|Pipoca salgada|Chocolate|Nachos|Refrigerante
Coisas para levar numa viagem|Travesseiro|Fone de ouvido|Livro|Carregador portátil|Salgadinho
`;
if (typeof module !== "undefined") module.exports = TOP5;
