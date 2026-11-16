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
`;
if (typeof module !== "undefined") module.exports = ESCALAS;
