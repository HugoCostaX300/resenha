// Escalas do Termômetro. Uma por linha: extremo da esquerda|extremo da direita.
const ESCALAS = `
Frio|Quente
Barato|Caro
Ruim|Bom
Feio|Bonito
Fácil|Difícil
Inútil|Útil
Chato|Divertido
Pequeno|Grande
Lento|Rápido
Fraco|Forte
Saudável|Besteira
Seguro|Perigoso
Calmo|Agitado
Antigo|Moderno
Normal|Esquisito
Comum|Raro
Superestimado|Subestimado
Fedido|Cheiroso
Mole|Duro
Leve|Pesado
Silencioso|Barulhento
Triste|Feliz
Nada romântico|Romântico
Coisa de criança|Coisa de adulto
Coisa de pobre|Coisa de rico
Programa furado|Programa perfeito
Brega|Chique
Vilão|Herói
Pessoa ruim|Pessoa boa
Comida de boteco|Comida de restaurante chique
Música pra chorar|Música pra dançar
Trabalho tranquilo|Trabalho estressante
Esporte fácil|Esporte difícil
Animal fofo|Animal assustador
Péssimo bicho de estimação|Ótimo bicho de estimação
Filme ruim|Filme bom
Série esquecível|Série viciante
Superpoder inútil|Superpoder incrível
Invenção inútil|Invenção genial
Talento inútil|Talento útil
Lugar sem graça|Destino dos sonhos
Presente ruim|Presente perfeito
Desculpa esfarrapada|Desculpa convincente
Cantada péssima|Cantada que funciona
Primeiro encontro desastroso|Primeiro encontro perfeito
Nome feio de bebê|Nome bonito de bebê
Nome ruim de cachorro|Nome ótimo de cachorro
Comida de hospital|Comida de vó
Café da manhã triste|Café da manhã de hotel
Salgadinho de festa ruim|Salgadinho de festa disputado
Sabor de pizza estranho|Sabor de pizza clássico
Sobremesa sem graça|Sobremesa dos sonhos
Bebida ruim|Bebida boa
Sem tempero|Apimentado
Mau hábito leve|Mau hábito grave
Mentira inofensiva|Mentira grave
Crime leve|Crime grave
Falta boba|Expulsão na hora
Perna de pau|Craque
Time pequeno|Time gigante
Subcelebridade|Famoso de verdade
Esquecível|Inesquecível
Mico pequeno|Vergonha máxima
Melhor sozinho|Melhor em grupo
Coisa de manhã cedo|Coisa de madrugada
Introvertido|Extrovertido
Fofoca leve|Fofoca bombástica
Pouco nojento|Muito nojento
Péssimo em festa|Alma da festa
Coisa de velho|Coisa de jovem
Analógico|Digital
Natural|Artificial
Realista|Fantasioso
Lenda urbana|Fato comprovado
Depende de sorte|Depende de habilidade
Não é arte|Obra de arte
Não é esporte|Esporte de verdade
Lanche rápido|Refeição completa
Bebida de verão|Bebida de inverno
Clima de praia|Clima de serra
Roupa de ficar em casa|Roupa de festa
Informal|Formal
Simples|Complicado
Barato de manter|Caro de manter
Tecnologia do passado|Tecnologia do futuro
Previsível|Imprevisível
Clichê|Original
Música irritante|Música gostosa
Fácil de desenhar|Difícil de desenhar
Fácil de soletrar|Difícil de soletrar
Palavra feia|Palavra bonita
Nome de vilão|Nome de herói
Cara de vilão|Cara de bonzinho
Profissão chata|Profissão dos sonhos
Profissão mal paga|Profissão bem paga
Matéria chata da escola|Matéria legal da escola
Feriado sem graça|Feriado perfeito
Hora ruim pra ligar|Hora boa pra ligar
Lugar ruim pra cochilar|Lugar ótimo pra cochilar
Lugar ruim pra um encontro|Lugar perfeito pra um encontro
Assunto proibido no almoço de família|Assunto seguro no almoço de família
A mãe aprova|A mãe reprova
Pouco provável|Muito provável
Morre primeiro no filme de terror|Sobrevive até o fim
Fácil de esconder|Impossível de esconder
Fácil de carregar|Difícil de carregar
Inútil numa ilha deserta|Essencial numa ilha deserta
Ninguém compra|Todo mundo quer
Ofensa|Elogio
Lembra infância|Lembra boleto
Bem brasileiro|Bem gringo
Hobby barato|Hobby caro
Hobby de vó|Hobby radical
Anos 90|Hoje em dia
Moda passageira|Clássico eterno
Fácil de aprender|Difícil de aprender
Indolor|Dói muito
Fofo|Assustador
Seco|Molhado
Pesadelo|Sonho
Doce|Salgado
Melhor quente|Melhor gelado
Fácil de cozinhar|Difícil de cozinhar
Personagem chato|Personagem carismático
Vilão fraco|Vilão aterrorizante
Final decepcionante|Final perfeito
Ator canastrão|Ator incrível
Aplicativo inútil|Aplicativo indispensável
Compra por impulso|Compra planejada
Dinheiro jogado fora|Dinheiro bem gasto
Pouco viciante|Muito viciante
Tranquilo de assistir|Tenso de assistir
Pra ver com a família|Nunca ver com a família
Interior|Capital
Cheio de regras|Sem regra nenhuma
Organizado|Bagunçado
Barulho gostoso|Barulho irritante
Textura gostosa|Textura agonizante
Na medida certa|Exagerado
Dá sono|Dá energia
Relaxante|Estressante
Ninguém liga|Paixão nacional
Ultrapassado|Atual
Fácil de perdoar|Imperdoável
Rápido de fazer|Leva uma vida
Ótimo pra viagem longa|Péssimo pra viagem longa
Coisa que se faz uma vez|Coisa que se faz todo dia
Barulho de manhã|Barulho de madrugada
Acordado|Dormindo
Sério|Engraçado
Tímido|Exibido
Medroso|Corajoso
Pão-duro|Gastador
Pontual|Atrasado
Sedentário|Atleta
Desastrado|Habilidoso
Sozinho no sofá|No meio da multidão
Comida de criança|Comida de adulto
Comida de verão|Comida de inverno
Comida de dia de semana|Comida de domingo
Sabor de sorvete sem graça|Sabor de sorvete incrível
Fruta sem graça|Fruta deliciosa
Cheiro de infância|Cheiro de adulto
Barulho que acalma|Barulho que irrita
Música de elevador|Música de estádio
Música de karaokê fácil|Música de karaokê impossível
Hino de festa|Hino de fossa
Filme de domingo à tarde|Filme de sexta à noite
Desenho para bebê|Desenho para adulto
Personagem esquecível|Personagem icônico
Melhor no livro|Melhor no filme
Vilão que dá pena|Vilão que dá medo
Plot twist previsível|Plot twist chocante
Jogo de tabuleiro calmo|Jogo de tabuleiro que acaba amizade
Videogame relaxante|Videogame estressante
Esporte de sofá|Esporte radical
Esporte que ninguém entende|Esporte que todo mundo entende
Fácil de ganhar|Impossível de ganhar
Fácil de mentir sobre|Impossível de mentir sobre
Coisa que dá pra emprestar|Coisa que não se empresta nunca
Pode jogar fora|Guarda pra sempre
Fácil de esquecer em casa|Nunca esquece
Inútil na cozinha|Essencial na cozinha
Inútil no escritório|Essencial no escritório
Inútil na praia|Essencial na praia
Item de mochila inútil|Item de mochila essencial
Presente de última hora|Presente pensado com carinho
Lembrancinha de viagem ruim|Lembrancinha de viagem ótima
Viagem barata|Viagem de rico
Destino de mochileiro|Destino de luxo
Perto de casa|Do outro lado do mundo
Cidade calma|Cidade caótica
Bairro sem graça|Bairro badalado
Lugar seguro|Lugar perigoso
Lugar limpo|Lugar imundo
Lugar silencioso|Lugar barulhento
Transporte lento|Transporte rápido
Transporte desconfortável|Transporte confortável
Barato de fazer|Caro de fazer
Ninguém sabe fazer|Todo mundo sabe fazer
Habilidade de criança|Habilidade de especialista
Trabalho manual|Trabalho intelectual
Emprego tranquilo|Emprego de alto risco
Profissão que ninguém quer|Profissão que todo mundo quer
Chefe péssimo|Chefe dos sonhos
Reunião inútil|Reunião produtiva
Desculpa de trabalho fraca|Desculpa de trabalho irrecusável
Vício leve|Vício pesado
Mania fofa|Mania irritante
Mania de velho|Mania de jovem
Hábito saudável|Hábito destruidor
Remédio caseiro inútil|Remédio caseiro que funciona
Dor fraca|Dor insuportável
Medo bobo|Medo justificado
Superstição boba|Superstição levada a sério
Mistério fácil|Mistério sem solução
Teoria da conspiração absurda|Teoria da conspiração convincente
Notícia boa|Notícia ruim
Fofoca que pode contar|Fofoca que leva para o túmulo
Assunto chato|Assunto fascinante
Pergunta fácil|Pergunta impossível
Conversa de elevador|Conversa de madrugada
Amizade de festa|Amizade pra vida toda
Primeira impressão ruim|Primeira impressão ótima
Sinal vermelho no crush|Sinal verde no crush
Encontro barato|Encontro caro
Pedido de casamento simples|Pedido de casamento exagerado
Casamento pequeno|Casamento gigante
Festa de criança tranquila|Festa de criança caótica
Visita rápida|Visita que não vai embora
Vizinho ótimo|Vizinho infernal
Pet independente|Pet carente
Animal que dá pra ter em casa|Animal que só no zoológico
Bicho que dá nojo|Bicho que dá dó
Planta fácil de cuidar|Planta que morre só de olhar
Clima perfeito|Clima insuportável
Estação favorita|Estação que ninguém aguenta
Dia de sol|Dia de chuva
Calçado confortável|Calçado tortura
Roupa confortável|Roupa bonita e desconfortável
Moda de vó|Moda de adolescente
Cabelo comportado|Cabelo ousado
Tatuagem discreta|Tatuagem arrependimento
Nome de banda ruim|Nome de banda ótimo
Nome de time sem graça|Nome de time marcante
Nome de bar ruim|Nome de bar genial
Palavra difícil de falar|Palavra gostosa de falar
Emoji que ninguém usa|Emoji que todo mundo usa
Áudio curto|Áudio de podcast
Mensagem fofa|Mensagem passivo-agressiva
Post que ninguém curte|Post que viraliza
Meme velho|Meme do momento
Aplicativo de vó|Aplicativo de adolescente
Senha fraca|Senha impossível
Invenção que mudou o mundo|Invenção que ninguém lembra
Coisa que o futuro vai achar normal|Coisa que o futuro vai achar absurda
Lembra a escola|Lembra as férias
Coisa de Natal|Coisa de Carnaval
Comida de festa junina sem graça|Comida de festa junina disputada
Sabor de chá de vó|Sabor de energético
Bebida de criança|Bebida de adulto
Lanche de academia|Lanche de madrugada
Jeito certo de comer|Jeito errado de comer
Gosto adquirido|Todo mundo gosta de primeira
Coisa que melhora com o tempo|Coisa que piora com o tempo
Fácil de consertar|Melhor jogar fora
Coisa de verão|Coisa de inverno
Coisa de manhã|Coisa de madrugada
Fácil de mentir|Impossível de mentir
Tranquilo de assistir com os pais|Constrangedor de assistir com os pais
Personagem secundário|Protagonista
Péssimo presente|Presente perfeito
Ofensivo|Elogio
Desnecessário|Essencial
Coisa de cidade grande|Coisa de interior
Coisa de gaúcho|Coisa de nordestino
Pior emprego|Emprego dos sonhos
Mais fácil de aprender|Mais difícil de aprender
Comida para dieta|Comida pra encher o bucho
Dá vergonha|Dá orgulho
Medo zero|Pânico total
Lugar calmo|Lugar caótico
Ótimo para o primeiro encontro|Péssimo para o primeiro encontro
Antiquado|Futurista
Bom para o corpo|Bom para a alma
Lixo|Luxo
Coisa de vó|Coisa de adolescente
Estranho de comer junto|Combinação perfeita
Filme ruim|Obra-prima
Animal inofensivo|Animal mortal
Hábito saudável|Vício
Situação tranquila|Situação desesperadora
Nada popular|Todo mundo ama
Fácil de desenhar|Impossível de desenhar
Fala baixo|Fala alto
Ficaria rico|Ficaria pobre
Gasto inútil|Investimento
Cheiro horrível|Cheiro delicioso
Coisa que se faz sozinho|Coisa que se faz em grupo
Fácil de guardar segredo|Impossível guardar segredo
Música ruim|Hino
Desculpa ruim|Desculpa perfeita
Calmo no trânsito|Estressado no trânsito
Coisa que vale a pena|Coisa que não vale a pena
Tédio|Adrenalina
Estilo básico|Estilo extravagante
Sobremesa leve|Sobremesa pesada
Nome bonito|Nome feio
Nunca faria|Faria agora mesmo
Fácil de esquecer|Impossível de esquecer
`;
if (typeof module !== "undefined") module.exports = ESCALAS;
