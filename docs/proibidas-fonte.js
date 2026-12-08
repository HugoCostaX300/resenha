// Cartas da Palavra Proibida. Uma por linha: Palavra: 15 proibidas separadas por vírgula,
// da mais óbvia para a menos óbvia. Fácil usa as 5 primeiras, médio as 10 primeiras, difícil todas.
const PROIBIDAS = `
Carro: automóvel, dirigir, roda, motor, volante, pneu, estrada, gasolina, garagem, veículo, buzina, motorista, placa, estacionar, câmbio
Praia: mar, areia, sol, onda, verão, biquíni, guarda-sol, litoral, água, sunga, protetor solar, concha, férias, surfe, beira
Cachorro: cão, latir, animal, rabo, osso, pet, coleira, focinho, filhote, ração, patas, au-au, passear, vira-lata, melhor amigo
Pizza: queijo, massa, forno, fatia, mussarela, calabresa, italiana, borda, molho, tomate, entrega, pedaço, redonda, orégano, delivery
Escola: aluno, professor, aula, sala, estudar, quadro, recreio, prova, uniforme, mochila, caderno, colégio, série, diretor, lição
Futebol: bola, gol, chute, time, jogador, campo, juiz, torcida, estádio, goleiro, Copa, pênalti, esporte, camisa, falta
Hospital: médico, doente, enfermeiro, remédio, cirurgia, emergência, ambulância, cama, internar, saúde, paciente, consulta, maca, plantão, UTI
Chuva: água, nuvem, sombrinha, molhar, tempo, céu, trovão, cair, gota, temporal, garoa, frio, inverno, tempestade, enchente
Aniversário: bolo, festa, vela, parabéns, presente, idade, anos, comemorar, convidados, balão, docinho, data, cantar, surpresa, nascimento
Celular: telefone, ligar, mensagem, aplicativo, tela, bateria, carregador, WhatsApp, chip, smartphone, Android, iPhone, toque, foto, internet
Café: xícara, preto, manhã, cafeína, açúcar, quente, bebida, coador, grão, expresso, leite, padaria, acordar, cafeteira, beber
Gato: miau, felino, bigode, rato, unha, ronronar, bichano, pet, novelo, animal, caixa de areia, pelo, sete vidas, arranhar, telhado
Avião: voar, aeroporto, piloto, asa, céu, viagem, passagem, decolar, pousar, comissário, turbina, voo, embarque, mala, cinto
Natal: Papai Noel, dezembro, presente, árvore, peru, ceia, rena, Jesus, nascimento, família, enfeite, pisca-pisca, neve, amigo secreto, panetone
Dentista: dente, boca, cárie, consultório, broca, aparelho, escova, obturação, sorriso, canal, limpeza, extrair, médico, motorzinho, anestesia
Geladeira: frio, gelar, cozinha, freezer, comida, porta, gelo, eletrodoméstico, conservar, branca, ímã, leite, água, Brastemp, guardar
Banho: chuveiro, água, sabonete, toalha, lavar, xampu, banheiro, limpar, quente, banheira, ensaboar, espuma, molhado, corpo, cheiroso
Sol: quente, calor, luz, estrela, céu, dia, amarelo, verão, brilho, praia, raios, nascer, protetor, queimar, sistema solar
Livro: ler, página, autor, história, biblioteca, capa, escrever, leitura, capítulo, papel, romance, estante, editora, palavras, literatura
Música: cantar, ouvir, som, canção, banda, ritmo, nota, melodia, letra, cantor, instrumento, show, rádio, dançar, Spotify
Casamento: noiva, noivo, aliança, igreja, festa, vestido, padrinho, casar, bolo, buquê, altar, lua de mel, sim, marido, esposa
Bicicleta: pedalar, roda, pedal, guidão, selim, corrente, capacete, ciclista, ciclovia, bike, duas, andar, freio, magrela, pneu
Dinheiro: real, nota, moeda, banco, rico, pagar, comprar, carteira, salário, grana, conta, troco, gastar, cifrão, Pix
Cinema: filme, tela, pipoca, sala, ingresso, ator, assistir, escuro, sessão, cadeira, trailer, estreia, diretor, 3D, Hollywood
Fogo: queimar, quente, chama, fumaça, bombeiro, fósforo, isqueiro, vela, lareira, incêndio, calor, vermelho, lenha, apagar, fogueira
Polícia: policial, ladrão, crime, prender, viatura, sirene, delegacia, farda, arma, segurança, lei, PM, investigar, algema, bandido
Leão: rei, selva, juba, felino, rugir, África, animal, savana, zoológico, Simba, caçar, leoa, garras, circo, Mufasa
Chocolate: doce, cacau, barra, Páscoa, ovo, marrom, bombom, leite, amargo, brigadeiro, açúcar, Nestlé, Lacta, derreter, sobremesa
Inverno: frio, estação, casaco, neve, julho, gelo, cobertor, lareira, chuva, agasalho, vento, geada, sopa, frente fria, junho
Computador: tela, teclado, mouse, internet, notebook, programa, PC, digitar, Windows, arquivo, processador, monitor, ligar, máquina, jogo
Mãe: pai, filho, mulher, família, materno, mamãe, cuidar, amor, avó, gravidez, maio, maternidade, colo, bebê, carinho
Professor: aluno, escola, aula, ensinar, sala, quadro, prova, matéria, mestre, faculdade, giz, explicar, nota, educação, turma
Supermercado: compras, carrinho, caixa, prateleira, comida, mercado, fila, comprar, corredor, cesta, promoção, produto, sacola, pagar, atacado
Maçã: fruta, vermelha, verde, árvore, Branca de Neve, torta, suco, morder, Apple, pomar, semente, Newton, doce, casca, Adão
Cama: dormir, quarto, travesseiro, lençol, colchão, deitar, sono, cobertor, casal, solteiro, descansar, edredom, noite, acordar, beliche
Peixe: água, nadar, mar, rio, aquário, pescar, escama, nadadeira, guelra, anzol, frito, Nemo, aquático, isca, pescador
Carnaval: samba, fevereiro, fantasia, bloco, folia, escola de samba, desfile, Rio, Salvador, máscara, confete, trio elétrico, festa, feriado, marchinha
Bebê: criança, nenê, recém-nascido, fralda, chupeta, mamadeira, chorar, mãe, berço, colo, pequeno, nascer, gravidez, carrinho, filho
Relógio: hora, tempo, ponteiro, minuto, pulso, segundo, despertador, parede, tique-taque, marcar, atraso, digital, horas, pilha, Rolex
Óculos: ver, lente, olho, enxergar, grau, armação, oculista, miopia, rosto, nariz, sol, vista, embaçar, óptica, ler
Chave: porta, abrir, fechar, fechadura, trancar, casa, chaveiro, carro, cadeado, girar, entrar, segurança, metal, perder, cópia
Elefante: tromba, grande, animal, cinza, presas, marfim, África, Índia, orelhas, pesado, Dumbo, zoológico, memória, mamífero, gigante
Banana: fruta, amarela, macaco, casca, cacho, nanica, prata, escorregar, vitamina, potássio, doce, bananeira, comer, tropical, split
Basquete: cesta, bola, quadra, NBA, arremesso, jogador, alto, tabela, aro, quicar, Jordan, esporte, time, enterrar, pontos
Piscina: água, nadar, mergulhar, cloro, boia, verão, sol, raia, natação, molhar, borda, trampolim, clube, azul, funda
Trem: trilho, estação, vagão, maquinista, apito, ferrovia, locomotiva, passageiro, viagem, metrô, Maria-fumaça, carga, linha, plataforma, bilhete
Pão: padaria, trigo, farinha, massa, francês, manteiga, café, forno, fermento, padeiro, sanduíche, fatia, migalha, integral, torrada
Copa do Mundo: futebol, seleção, Fifa, taça, quatro anos, campeão, Brasil, hexa, jogo, mundial, torcida, gol, país, álbum, final
Médico: doutor, hospital, doente, consulta, remédio, receita, jaleco, estetoscópio, saúde, paciente, curar, diagnóstico, enfermeiro, plantão, clínica
Bombeiro: fogo, incêndio, apagar, mangueira, caminhão, sirene, resgate, água, vermelho, salvar, escada, herói, emergência, capacete, quartel
Neve: frio, branca, gelo, inverno, boneco, esquiar, floco, nevar, montanha, cair, Europa, gelada, trenó, derreter, Natal
Lua: noite, céu, cheia, nova, crescente, minguante, astronauta, satélite, estrela, brilho, Terra, lunar, foguete, maré, lobisomem
Jacaré: crocodilo, réptil, rio, Pantanal, dentes, boca, verde, couro, pântano, lagarto, cauda, escamas, animal, perigoso, Lacoste
Escova de dentes: escovar, dente, pasta, creme dental, boca, higiene, banheiro, cerdas, limpar, manhã, dentista, fio dental, sorriso, cárie, cabo
Guarda-chuva: chuva, molhar, abrir, sombrinha, proteger, cabo, dobrar, vento, tempestade, segurar, capa, gota, Mary Poppins, varetas, esquecer
Montanha: alto, pico, escalar, neve, subir, trilha, serra, morro, Everest, alpinista, cume, rocha, paisagem, altitude, vale
Ônibus: transporte, motorista, ponto, passageiro, passagem, cobrador, linha, viagem, rodoviária, coletivo, banco, parar, catraca, lotado, terminal
Sorvete: gelado, casquinha, doce, picolé, verão, sabor, chocolate, baunilha, morango, derreter, sobremesa, bola, sorveteria, frio, creme
Tênis: raquete, bola, quadra, rede, saque, Wimbledon, Guga, set, game, jogar, esporte, Nadal, Federer, saibro, sapato
Árvore: folha, tronco, galho, raiz, planta, verde, floresta, madeira, sombra, fruto, natureza, plantar, semente, copa, mato
Fantasma: assombração, espírito, morto, lençol, medo, alma, casa mal-assombrada, aparecer, branco, vulto, susto, invisível, terror, Gasparzinho, bu
Dinossauro: extinto, réptil, jurássico, fóssil, Tiranossauro, grande, pré-histórico, meteoro, osso, Jurassic Park, ovo, rugido, museu, Rex, paleontólogo
Vampiro: sangue, Drácula, morder, presas, noite, caixão, alho, morcego, Transilvânia, imortal, estaca, sol, monstro, Crepúsculo, pescoço
Pipoca: milho, estourar, cinema, panela, manteiga, sal, doce, micro-ondas, saco, festa junina, branca, salgada, assistir, filme, grão
Churrasco: carne, picanha, grelha, carvão, espeto, linguiça, domingo, fogo, assar, churrasqueira, sal grosso, costela, gaúcho, amigos, cerveja
Chimarrão: erva-mate, cuia, bomba, gaúcho, quente, água, chaleira, garrafa térmica, roda, verde, Rio Grande do Sul, amargo, chá, tomar, mate
Mochila: costas, bolsa, escola, carregar, alça, livros, zíper, viagem, bolso, estudante, guardar, material, acampar, pesada, bagagem
Espelho: reflexo, imagem, vidro, ver, banheiro, rosto, refletir, olhar, quebrar, Branca de Neve, maquiagem, parede, aparência, sete anos de azar, selfie
Avó: neta, neto, idosa, mãe, família, velhinha, vovó, bolo, tricô, colo, cabelo branco, aposentada, netinhos, carinho, Dona Benta
Dormir: sono, cama, sonhar, noite, deitar, descansar, cochilar, roncar, travesseiro, acordar, olhos, cansado, pijama, soneca, insônia
Correr: rápido, maratona, corrida, pernas, velocidade, atleta, tênis, suar, fugir, andar, apostar, exercício, chegar, Bolt, pressa
Cozinhar: comida, panela, fogão, receita, chef, temperar, cozinha, preparar, fritar, assar, ingredientes, almoço, jantar, forno, cozinheiro
Viajar: viagem, férias, mala, avião, turismo, passear, conhecer, hotel, passaporte, destino, estrada, aeroporto, mochila, lugar, turista
Dançar: dança, música, ritmo, balada, passos, par, bailarina, forró, samba, coreografia, festa, mexer, corpo, valsa, salão
Rir: risada, piada, engraçado, sorrir, graça, comédia, gargalhada, humor, palhaço, feliz, boca, kkk, cócegas, alegria, chorar
Amor: coração, paixão, amar, namorado, carinho, romance, beijo, gostar, sentimento, casal, Cupido, vermelho, Dia dos Namorados, relacionamento, querer
Saudade: falta, sentir, lembrança, longe, distância, ausência, nostalgia, coração, passado, triste, recordar, amigo, voltar, carinho, português
Medo: susto, terror, pavor, assustar, coragem, escuro, monstro, tremer, gritar, fobia, filme de terror, pânico, perigo, sombra, assustado
Ciúme: namorado, desconfiança, possessivo, inveja, traição, sentir, raiva, relacionamento, verde, insegurança, controle, celular, amor, briga, ciumento
Sonho: dormir, noite, imaginar, desejo, pesadelo, sonhar, acordar, cama, realidade, objetivo, fantasia, cérebro, Freud, futuro, meta
Fome: comer, comida, barriga, faminto, almoço, apetite, roncar, prato, refeição, sede, alimentar, lanche, vazio, pobreza, jantar
Internet: rede, computador, wi-fi, conectar, site, navegar, Google, online, celular, dados, roteador, e-mail, digital, velocidade, sinal
Selfie: foto, celular, câmera, rosto, tirar, sorrir, Instagram, postar, frontal, pose, imagem, bastão, filtro, autorretrato, rede social
Vizinho: casa, lado, rua, prédio, apartamento, barulho, morar, perto, condomínio, muro, fofoqueiro, porta, vizinhança, bairro, síndico
Prova: escola, nota, estudar, questão, professor, teste, exame, resposta, colar, vestibular, caneta, matéria, passar, reprovar, gabarito
Feriado: folga, descanso, data, calendário, trabalho, emenda, nacional, Natal, comemorar, viajar, dia, ponte, Carnaval, Páscoa, feriadão
Segunda-feira: semana, dia, trabalho, fim de semana, domingo, terça, começo, preguiça, acordar, chata, odiar, Garfield, escola, cedo, rotina
Trabalho: emprego, salário, chefe, escritório, empresa, serviço, trabalhar, profissão, carteira, colega, reunião, horário, folga, ganhar, cargo
Vôlei: bola, rede, quadra, saque, bloqueio, cortada, levantador, praia, set, seis, esporte, manchete, toque, jogador, ponto
Natação: nadar, piscina, água, braçada, maiô, touca, óculos, crawl, borboleta, Phelps, raia, olímpico, esporte, mergulhar, nadador
Abelha: mel, colmeia, picar, inseto, zumbido, ferrão, flor, amarela, preta, rainha, pólen, operária, voar, enxame, apicultor
Borboleta: asas, voar, inseto, lagarta, casulo, colorida, flor, metamorfose, bonita, jardim, primavera, leve, néctar, antena, efeito
Macaco: banana, árvore, animal, pular, primata, gorila, galho, mico, zoológico, rabo, chimpanzé, selva, imitar, cauda, King Kong
Cobra: serpente, veneno, rastejar, picar, réptil, sucuri, língua, escamas, jiboia, cascavel, pele, comprida, sibilar, mato, perigo
Galinha: ovo, pintinho, galo, granja, cacarejar, ave, penas, frango, ciscar, bico, fazenda, milho, chocar, poleiro, caipira
Vaca: leite, boi, mugir, fazenda, pasto, chifre, bezerro, manchas, ordenhar, carne, gado, mamífero, queijo, malhada, curral
Tartaruga: casco, lenta, devagar, réptil, mar, ovos, Ninja, jabuti, cágado, praia, nadar, velha, anos, Tamar, coelho
Coelho: orelhas, cenoura, Páscoa, pular, branco, pelo, fofo, toca, dentes, ovo, Pernalonga, animal, rápido, mágico, cartola
Hambúrguer: lanche, pão, carne, queijo, McDonald's, sanduíche, alface, tomate, batata frita, fast-food, X-burguer, ketchup, bife, Big Mac, artesanal
Feijoada: feijão, preto, carne, porco, arroz, couve, laranja, farofa, sábado, linguiça, torresmo, brasileira, panela, paio, almoço
Brigadeiro: chocolate, doce, festa, granulado, leite condensado, aniversário, bolinha, panela, enrolar, manteiga, forminha, docinho, colher, cacau, beijinho
Arroz: feijão, branco, grão, cozinhar, panela, prato, comida, almoço, japonês, sushi, risoto, integral, soltinho, cereal, Tio João
Ovo: galinha, gema, clara, frito, cozido, omelete, casca, chocar, dúzia, Páscoa, mexido, quebrar, cru, ave, bolo
Bolo: aniversário, doce, fatia, forno, massa, cobertura, vela, festa, chocolate, receita, assar, confeitaria, recheio, cenoura, farinha
Cerveja: bebida, álcool, gelada, bar, copo, garrafa, chope, lata, espuma, cevada, beber, boteco, Brahma, Skol, ressaca
Vinho: uva, tinto, branco, taça, garrafa, bebida, álcool, rolha, adega, safra, Serra Gaúcha, sommelier, Portugal, Itália, seco
Gol: futebol, bola, rede, trave, marcar, goleiro, chute, atacante, ponto, comemorar, placar, artilheiro, pênalti, Copa, golaço
Pênalti: futebol, falta, goleiro, cobrar, bola, marca, juiz, área, chute, gol, defender, decisão, disputa, onze metros, batedor
Show: música, palco, cantor, banda, plateia, ingresso, apresentação, festival, artista, microfone, luzes, multidão, concerto, tocar, fãs
Teatro: peça, palco, ator, atriz, cortina, plateia, espetáculo, drama, comédia, aplausos, ensaio, cena, personagem, bilheteria, máscara
Circo: palhaço, lona, picadeiro, malabarista, trapézio, mágico, leão, espetáculo, equilibrista, criança, show, domador, pipoca, respeitável público, elefante
Mágico: mágica, cartola, coelho, truque, varinha, ilusionista, sumir, baralho, show, Mister M, capa, segredo, plateia, abracadabra, chapéu
Palhaço: circo, nariz, vermelho, rir, piada, maquiagem, engraçado, sapato, peruca, Bozo, Patati Patatá, criança, festa, medo, graça
Pirata: navio, tesouro, mar, tapa-olho, papagaio, perna de pau, gancho, bandeira, caveira, Jack Sparrow, ilha, mapa, capitão, saquear, rum
Rei: rainha, coroa, trono, castelo, reino, príncipe, monarca, majestade, súdito, poder, cetro, governar, palácio, nobre, xadrez
Princesa: príncipe, rainha, rei, castelo, coroa, Disney, vestido, conto de fadas, Cinderela, Branca de Neve, sapo, beijo, tiara, nobre, encantada
Robô: máquina, metal, tecnologia, inteligência artificial, androide, futuro, programar, ciborgue, mecânico, ferro, automático, Transformers, R2-D2, eletrônico, humanoide
Astronauta: espaço, foguete, lua, nave, NASA, capacete, gravidade, estação espacial, planeta, roupa, flutuar, Marcos Pontes, astronomia, órbita, Armstrong
Foguete: espaço, lançar, nave, astronauta, NASA, combustível, decolar, lua, voar, rápido, contagem regressiva, fogo, céu, satélite, SpaceX
Parque de diversões: brinquedo, montanha-russa, roda-gigante, bate-bate, ingresso, fila, criança, diversão, algodão-doce, Disney, adrenalina, Beto Carrero, frio na barriga, passeio, carrossel
Zoológico: animais, jaula, leão, elefante, girafa, macaco, visitar, tratador, bichos, passeio, safári, zebra, criança, selvagem, cativeiro
Biblioteca: livros, ler, silêncio, estante, empréstimo, bibliotecária, estudar, leitura, mesa, devolver, prateleira, escola, catálogo, emprestar, acervo
Farmácia: remédio, comprar, farmacêutico, receita, drogaria, balcão, saúde, comprimido, xarope, genérico, vitamina, curativo, Droga Raia, plantão, injeção
Igreja: missa, padre, rezar, Deus, religião, altar, casamento, cruz, católico, fé, domingo, sino, santo, oração, templo
Banco: dinheiro, conta, agência, caixa eletrônico, gerente, cartão, sacar, depositar, empréstimo, juros, fila, cofre, investimento, senha, sentar
Aeroporto: avião, voo, embarque, decolar, pista, mala, check-in, passaporte, viagem, portão, terminal, piloto, alfândega, raio-x, despachar
Hotel: quarto, hospedagem, recepção, diária, viagem, reserva, cama, turista, pousada, check-in, estrela, chave, café da manhã, camareira, hóspede
Restaurante: comida, garçom, cardápio, mesa, comer, chef, conta, jantar, almoço, prato, cozinha, gorjeta, reserva, pedido, gourmet
Academia: malhar, peso, musculação, treino, exercício, personal, esteira, músculo, suar, fitness, mensalidade, aparelho, haltere, corpo, bíceps
Shopping: lojas, compras, centro comercial, praça de alimentação, cinema, escada rolante, estacionamento, vitrine, passear, comprar, roupas, liquidação, mall, corredor, consumo
Fazenda: campo, vaca, plantação, roça, cavalo, trator, interior, gado, sítio, agricultura, celeiro, colheita, galinha, porteira, fazendeiro
Ilha: mar, água, cercada, praia, náufrago, tesouro, arquipélago, isolada, oceano, barco, coqueiro, deserta, Noronha, Florianópolis, Lost
Deserto: areia, seco, calor, camelo, Saara, sol, cacto, oásis, duna, água, sede, quente, miragem, Atacama, árido
Floresta: árvores, mato, verde, Amazônia, natureza, selva, animais, bosque, trilha, folhas, desmatamento, madeira, densa, tropical, mata
Vulcão: lava, erupção, montanha, magma, cinzas, fogo, explodir, cratera, quente, Havaí, Pompeia, terremoto, fumaça, rocha, ativo
Arco-íris: cores, chuva, sol, céu, sete, colorido, curva, pote de ouro, luz, prisma, vermelho, violeta, aparecer, bandeira, duende
Tempestade: chuva, raio, trovão, vento, temporal, nuvem, forte, céu, escuro, furacão, ventania, enchente, granizo, ciclone, relâmpago
Terremoto: tremor, terra, chão, sismo, Richter, Japão, desabar, placa tectônica, tsunami, abalo, escala, destruição, prédio, falha, epicentro
Olimpíadas: medalha, ouro, atletas, esportes, jogos, tocha, anéis, quatro anos, prata, bronze, competição, país, pódio, recorde, Grécia
Medalha: ouro, prata, bronze, prêmio, pódio, Olimpíadas, ganhar, campeão, peito, pendurar, vencedor, honra, competição, primeiro lugar, fita
Presente: embrulho, ganhar, dar, aniversário, Natal, caixa, laço, surpresa, papel, abrir, lembrança, amigo secreto, agradecer, comprar, hoje
Festa junina: quadrilha, fogueira, junho, pipoca, quentão, caipira, pinhão, São João, bandeirinha, paçoca, pescaria, xadrez, arraial, chapéu de palha, pé de moleque
Páscoa: coelho, ovo, chocolate, domingo, Jesus, ressurreição, abril, almoço, bacalhau, cesta, colomba, religião, feriado, caça aos ovos, coelhinho
Fantasia: carnaval, roupa, vestir, festa, máscara, Halloween, personagem, imaginação, sonho, super-herói, fingir, criatividade, baile, irreal, disfarce
Halloween: bruxa, abóbora, doce, travessura, fantasia, outubro, terror, fantasma, Dia das Bruxas, monstro, assustar, Estados Unidos, vampiro, caveira, gostosuras
Bruxa: vassoura, chapéu, feitiço, magia, Halloween, caldeirão, verruga, poção, mágica, gato preto, má, voar, malvada, nariz, Branca de Neve
Super-herói: poder, capa, salvar, vilão, Marvel, DC, Batman, Superman, Homem-Aranha, máscara, voar, uniforme, quadrinhos, força, herói
Ladrão: roubar, polícia, bandido, assalto, crime, prender, cadeia, furto, máscara, dinheiro, fugir, arma, criminoso, gatuno, cofre
Prisão: cadeia, preso, cela, grade, polícia, crime, presídio, penitenciária, carcereiro, condenado, liberdade, fugir, algema, pena, juiz
Juiz: tribunal, lei, martelo, julgar, sentença, advogado, justiça, réu, toga, culpado, processo, futebol, apito, decisão, condenar
Advogado: lei, direito, tribunal, cliente, defender, processo, juiz, OAB, causa, justiça, escritório, terno, contrato, réu, faculdade
Bailarina: balé, dança, sapatilha, tutu, ponta, palco, Lago dos Cisnes, girar, coque, leveza, bailarino, pirueta, rosa, academia, clássico
Cantor: cantar, música, voz, microfone, show, palco, banda, álbum, canção, fã, artista, sertanejo, solista, letra, estrela
Cozinheiro: cozinhar, comida, restaurante, chapéu, avental, cozinha, receita, panela, fogão, prato, MasterChef, tempero, chef, faca, Jacquin
Fotógrafo: foto, câmera, fotografia, clicar, lente, flash, retrato, imagem, ensaio, casamento, tripé, sorria, revelar, estúdio, foco
Pedreiro: obra, construção, tijolo, cimento, parede, casa, colher, massa, servente, capacete, areia, construir, reforma, prumo, laje
Piloto: avião, voar, cabine, comandante, aeronave, aeroporto, Fórmula 1, corrida, carro, Senna, helicóptero, voo, pilotar, decolar, copiloto
Fusca: carro, Volkswagen, antigo, besouro, Herbie, azul, redondo, motor, clássico, alemão, Brasil, Fusquinha, velho, popular, colecionador
Bola: redonda, chutar, futebol, jogar, quicar, encher, ar, vôlei, basquete, esfera, couro, gol, brinquedo, campo, arremessar
Videogame: jogar, controle, console, PlayStation, Xbox, Nintendo, joystick, tela, fase, personagem, Mario, jogo, game, zerar, TV
Xadrez: rei, rainha, peças, tabuleiro, peão, xeque-mate, torre, bispo, cavalo, estratégia, jogo, preto, branco, casas, enxadrista
Baralho: cartas, truco, naipe, ás, coringa, embaralhar, pôquer, copas, espadas, jogo, paus, ouros, rei, valete, dama
Quebra-cabeça: peças, montar, encaixar, imagem, jogo, mil, puzzle, mesa, paciência, borda, faltando, caixa, desafio, figura, completar
Pipa: vento, céu, linha, voar, papagaio, rabiola, empinar, cerol, laje, criança, papel, carretel, cortar, brincadeira, varetas
Balão: ar, encher, festa, gás, aniversário, estourar, colorido, voar, hélio, borracha, bexiga, ar quente, subir, soprar, flutuar
Vela: fogo, cera, aniversário, apagar, chama, luz, pavio, bolo, iluminar, soprar, igreja, acender, derreter, escuro, barco
Lápis: escrever, papel, grafite, apontar, borracha, desenhar, ponta, madeira, estojo, escola, caneta, apontador, escrita, colorir, preto
Tesoura: cortar, papel, lâmina, afiada, cabeleireiro, pedra, costura, tecido, recortar, abrir, fechar, ponta, escola, metal, dedos
Guitarra: cordas, rock, tocar, instrumento, elétrica, música, banda, violão, amplificador, solo, palheta, Jimi Hendrix, guitarrista, som, acorde
Piano: teclas, tocar, instrumento, música, pianista, preto, branco, cauda, notas, Beethoven, Mozart, partitura, clássico, teclado, pedal
Telefone: ligar, celular, chamada, alô, número, discar, orelhão, tocar, falar, linha, fixo, ocupado, recado, operadora, toque
Televisão: TV, controle, canal, assistir, novela, tela, programa, sofá, ligar, antena, jornal, sala, desenho, propaganda, volume
Sapato: pé, calçado, tênis, salto, cadarço, sola, couro, meia, sandália, bota, número, chinelo, engraxar, loja, apertado
Chapéu: cabeça, boné, sol, aba, cowboy, mágico, palha, usar, sombra, coelho, cartola, praia, acessório, tirar, chique
Cadeira: sentar, mesa, assento, encosto, pernas, móvel, sala, madeira, escritório, banco, poltrona, sofá, cozinha, dança, rodinha
Janela: vidro, abrir, fechar, casa, cortina, vista, ar, luz, parede, persiana, porta, quarto, ventilação, olhar, grade
Moto: capacete, duas rodas, delivery, pilotar, acelerar, garupa, escapamento, entrega, bicicleta, velocidade, estrada, buzina, gasolina, corrida, roncar
Navio: barco, mar, porto, capitão, marinheiro, âncora, cruzeiro, oceano, afundar, Titanic, viagem, água, convés, tripulação, cais
Helicóptero: hélice, voar, piloto, avião, resgate, céu, pousar, decolar, polícia, heliponto, girar, barulho, aeronave, transporte, notícia
Tubarão: mar, peixe, dente, barbatana, ataque, oceano, perigoso, filme, nadar, predador, praia, morder, cardume, surfista, branco
Baleia: mar, enorme, mamífero, azul, oceano, jubarte, cauda, peixe, nadar, esguicho, grande, canto, Moby Dick, cardume, filhote
Golfinho: mar, peixe, inteligente, nadar, pular, aquário, mamífero, cinza, oceano, sorriso, show, barbatana, Flipper, onda, assobio
Pinguim: gelo, frio, Antártida, ave, preto, branco, andar, nadar, peixe, polo, gelado, desajeitado, colônia, terno, voar
Coruja: noite, ave, olhos, pássaro, sábia, piar, árvore, girar, cabeça, Harry Potter, bico, penas, caçar, rato, acordada
Papagaio: falar, ave, verde, repetir, pássaro, louro, bico, penas, colorido, pirata, gaiola, imitar, ombro, piar, Amazônia
Aranha: teia, oito, pernas, inseto, medo, veneno, aracnídeo, peluda, armadilha, mosca, caranguejeira, canto, parede, tecer, picada
Mosquito: picar, zumbido, sangue, dengue, repelente, inseto, coceira, noite, mosquiteiro, verão, voar, ouvido, raquete, doença, pernilongo
Formiga: inseto, pequena, açúcar, formigueiro, trabalhadora, fila, carregar, picar, rainha, terra, colônia, doce, cigarra, saúva, comida
Cavalo: cavalgar, sela, galope, crina, ferradura, montar, fazenda, rédea, potro, égua, corrida, relinchar, estábulo, cowboy, trotar
Girafa: pescoço, alta, comprido, manchas, África, savana, folhas, zoológico, amarela, árvore, pernas, animal, chifrinho, safári, grande
Morango: vermelho, fruta, doce, chantili, sementes, bolo, torta, iogurte, chocolate, geleia, verde, suco, sorvete, plantação, coração
Limão: azedo, verde, fruta, suco, limonada, caipirinha, cítrico, espremer, vitamina C, laranja, siciliano, tempero, casca, ácido, galego
Melancia: fruta, verde, vermelha, sementes, grande, verão, doce, água, fatia, casca, pesada, suco, listras, praia, refrescante
Queijo: leite, amarelo, minas, pizza, rato, fatia, ralado, sanduíche, derreter, pão, muçarela, prato, parmesão, vaca, cheddar
Leite: vaca, branco, beber, café, caixinha, mamar, cálcio, bebê, achocolatado, ferver, mamadeira, gado, derivado, queijo, nata
Açúcar: doce, branco, adoçar, café, cana, glicemia, mascavo, cristal, refinado, sal, bolo, colher, diabetes, adoçante, sobremesa
Pastel: feira, frito, massa, recheio, queijo, carne, caldo de cana, salgado, óleo, crocante, vento, pizza, japonês, barraca, palmito
Coxinha: frango, salgado, festa, massa, frita, catupiry, padaria, lanche, gota, empanada, recheio, crocante, salgadinho, aniversário, molho
Sushi: japonês, peixe, arroz, alga, cru, hashi, rodízio, salmão, shoyu, temaki, wasabi, rolinho, Japão, comida, sashimi
Macarrão: massa, molho, espaguete, italiano, cozinhar, panela, queijo, lasanha, almoço, domingo, parafuso, garfo, miojo, sugo, talharim
Caneta: escrever, tinta, azul, papel, bic, tampa, lápis, assinar, caderno, esferográfica, rabiscar, estojo, escola, ponta, marca-texto
Domingo: fim de semana, sábado, folga, descanso, almoço, família, segunda, missa, churrasco, futebol, preguiça, feriado, dia, semana, Faustão
Estrela: céu, noite, brilhar, cadente, constelação, sol, lua, astronomia, ponta, universo, desejo, galáxia, mar, telescópio, guia
Planeta: Terra, Marte, sistema solar, Júpiter, Saturno, órbita, espaço, sol, astronomia, mundo, anel, universo, galáxia, girar, astronauta
Nuvem: céu, branca, chuva, algodão, flutuar, tempestade, nublado, sol, cinza, vapor, formato, alto, avião, dados, internet
Vento: ar, soprar, ventania, furacão, brisa, frio, pipa, cabelo, folhas, rajada, assobio, moinho, tempestade, vela, direção
Cachoeira: água, queda, rio, pedra, natureza, banho, trilha, cascata, mato, véu de noiva, cair, fria, Foz do Iguaçu, poço, barulho
Castelo: rei, rainha, princesa, torre, muralha, medieval, fortaleza, pedra, cavaleiro, palácio, areia, dragão, ponte, fosso, reino
Dragão: fogo, voar, asas, cuspir, escamas, monstro, castelo, princesa, lenda, lagarto, chinês, tesouro, cavaleiro, garras, mitologia
Sereia: mar, cauda, peixe, mulher, Ariel, cantar, sereio, oceano, lenda, nadar, concha, Iara, pequena, escamas, marinheiro
Zumbi: morto-vivo, cérebro, apocalipse, andar, monstro, mordida, filme, série, infecção, cemitério, terror, devagar, gemer, sobreviver, braços
Karaokê: cantar, música, microfone, letra, tela, desafinar, bar, festa, voz, pontuação, palco, show, aniversário, japonês, vergonha
Skate: rodinhas, manobra, pista, prancha, andar, radical, esporte, ollie, rampa, tombo, joelheira, rua, shape, olimpíadas, equilibrar
Goleiro: arqueiro, defender, luva, futebol, bola, pênalti, trave, camisa, agarrar, pular, área, defesa, frango, time, linha
Torcida: time, estádio, grito, futebol, bandeira, cantar, organizada, fã, arquibancada, camisa, gol, apoiar, jogo, festa, rival
Detetive: mistério, investigar, pista, crime, lupa, Sherlock, polícia, suspeito, resolver, caso, assassino, particular, segredo, chapéu, interrogar
Cientista: laboratório, experiência, ciência, jaleco, pesquisa, química, descoberta, microscópio, inventor, maluco, teste, tubo de ensaio, fórmula, gênio, universidade
Garçom: restaurante, servir, mesa, bandeja, pedido, gorjeta, cardápio, conta, cliente, prato, bar, uniforme, anotar, comida, bebida
Mapa: lugar, caminho, país, tesouro, localização, GPS, cidade, rua, desenho, geografia, viagem, mundo, bússola, escala, perdido
Elevador: subir, descer, andar, prédio, botão, escada, porta, cabos, apertado, preso, térreo, cobertura, espelho, música, social
Sono: dormir, cama, cansado, sonho, travesseiro, noite, bocejar, preguiça, roncar, descansar, acordar, cochilo, insônia, soneca, horas
Praça: banco, árvore, pombo, criança, parque, cidade, centro, chafariz, pipoca, sentar, brincar, igreja, passear, estátua, coreto
Feira: barraca, fruta, verdura, pastel, caldo de cana, feirante, rua, comprar, banana, gritar, domingo, xepa, pechinchar, sacola, preço
Cozinha: cozinhar, fogão, panela, comida, geladeira, pia, prato, chef, receita, forno, faca, armário, temperar, mesa, louça
Tatuagem: pele, desenho, agulha, tinta, tatuador, braço, dor, permanente, estúdio, nome, arte, cicatriz, henna, colorida, apagar
Carteiro: carta, correio, entregar, encomenda, pacote, cachorro, bicicleta, endereço, caixa de correio, selo, bolsa, uniforme, rua, Sedex, campainha
Ambulância: sirene, hospital, emergência, socorro, maca, paramédico, acidente, 192, SAMU, urgente, ferido, branca, veículo, luz, rápido
Tomada: energia, luz, plugue, parede, choque, elétrica, fio, carregar, três pinos, ligar, aparelho, eletricidade, buraco, adaptador, benjamim
Microfone: falar, cantar, voz, som, karaokê, caixa de som, palco, show, alto, gravar, cantor, entrevista, fio, eco, apresentador
Pijama: dormir, roupa, noite, cama, festa do pijama, confortável, flanela, calça, camisa, sono, casa, estampa, quarto, deitar, chinelo
WhatsApp: mensagem, celular, áudio, grupo, conversa, zap, aplicativo, figurinha, visto, status, verde, enviar, digitando, ligação, contato
Capivara: roedor, animal, rio, água, grande, Curitiba, lago, marrom, calma, meme, pantanal, mamífero, bicho, filhote, nadar
Panda: urso, preto, branco, China, bambu, fofo, zoológico, animal, gordo, comer, Kung Fu, filhote, olhos, extinção, pelúcia
Canguru: Austrália, pular, bolsa, filhote, marsupial, animal, pulo, cauda, saltar, pernas, boxe, mãe, deserto, coala, salto
Polvo: tentáculo, mar, oito, braços, tinta, molusco, ventosa, peixe, lula, oceano, inteligente, fundo, nadar, esconder, frutos do mar
Pirâmide: Egito, faraó, múmia, deserto, triângulo, pedra, antigo, túmulo, Giza, esfinge, maia, construção, areia, ponta, tesouro
Múmia: Egito, faixa, pirâmide, morto, faraó, sarcófago, enfaixado, tumba, antigo, monstro, filme, papel higiênico, terror, maldição, Halloween
Ninja: Japão, preto, espada, luta, silêncio, escondido, máscara, samurai, guerreiro, estrela, Naruto, tartaruga, arte marcial, sombra, invisível
Samba: dançar, música, Carnaval, pandeiro, escola de samba, Rio de Janeiro, ritmo, pagode, sambista, roda, cavaquinho, batucada, passista, avenida, brasileiro
Rodeio: boi, touro, peão, cowboy, montar, cavalo, festa, Barretos, chapéu, laço, sertanejo, arena, cair, bota, fivela
Japão: Tóquio, japonês, sushi, país, Ásia, samurai, anime, sol, bandeira, ilha, kimono, Fuji, terremoto, mangá, oriental
Formatura: faculdade, diploma, festa, beca, chapéu, colação, formar, curso, baile, discurso, estudar, convite, turma, canudo, fim
Ano-Novo: réveillon, fogos, 31 de dezembro, branco, champanhe, contagem, meia-noite, festa, praia, simpatia, virada, janeiro, sete ondas, lentilha, promessa
Vestibular: prova, faculdade, estudar, cursinho, aprovado, Enem, universidade, redação, nota, candidato, gabarito, calouro, vaga, concorrência, tensão
Escada: subir, descer, degrau, andar, prédio, rolante, corrimão, cair, elevador, pintor, alto, madeira, caracol, passo, escadaria
Ventilador: vento, ar, calor, hélice, girar, frio, verão, ligar, teto, refrescar, barulho, tomada, ar-condicionado, ventinho, pás
Micro-ondas: esquentar, cozinha, comida, apito, pipoca, minuto, prato, girar, eletrodoméstico, porta, botão, aquecer, descongelar, rápido, explodir
Lanterna: luz, escuro, pilha, iluminar, noite, acampar, celular, apagão, ligar, brilho, feixe, caverna, procurar, bateria, foco
Açaí: roxo, tigela, fruta, Pará, granola, banana, gelado, Amazônia, leite condensado, copo, polpa, sorvete, academia, paçoca, palmeira
Tapioca: goma, mandioca, Nordeste, recheio, frigideira, branca, queijo, coco, polvilho, beiju, café da manhã, doce, salgada, fina, dobrar
Pão de queijo: Minas Gerais, mineiro, polvilho, bolinha, forno, café, lanche, quentinho, padaria, redondo, massa, queijo minas, congelado, assar, mandioca
Urso: grande, pelúcia, mel, floresta, polar, panda, marrom, hibernar, caverna, garra, animal, ursinho, Pooh, forte, peludo
Eleição: votar, urna, candidato, político, presidente, campanha, debate, partido, título, voto, prefeito, democracia, apuração, eleitor, turno
Pescaria: peixe, vara, anzol, isca, rio, lago, barco, minhoca, pescar, paciência, linha, molinete, rede, pescador, mentira
Acampamento: barraca, fogueira, mato, natureza, dormir, saco de dormir, lanterna, trilha, floresta, mochila, marshmallow, céu, estrela, mosquito, acampar
`;
if (typeof module !== "undefined") module.exports = PROIBIDAS;
