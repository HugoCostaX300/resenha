// Casos do jogo Crime. Cada caso:
// ## Título | nível (f, m ou d)
// S: situação lida em voz alta   P: pista para quando o grupo travar   R: solução (só o narrador vê)
const CRIMES = `
## A mochila fechada | f
S: Um homem é encontrado morto no meio de um campo aberto. Ao lado dele há uma mochila fechada. Não há pegadas por perto.
P: Ele não chegou ao campo andando.
R: Ele pulou de um avião. A mochila era o paraquedas, que não abriu.

## Peixes no chão | f
S: Romeu e Julieta estão mortos no chão da sala. Em volta deles há água e cacos de vidro. A janela está aberta e o gato da casa dorme tranquilo no sofá.
P: Romeu e Julieta não são pessoas.
R: Eram peixinhos dourados. O gato derrubou o aquário, que quebrou, e os peixes morreram fora da água.

## O mergulhador na floresta | m
S: Depois de um grande incêndio florestal, os bombeiros encontram no meio da mata queimada o corpo de um homem com roupa de mergulho, pés de pato e máscara. O mar mais próximo fica a quilômetros dali.
P: Para apagar o fogo, os bombeiros usaram muita água, e ela veio de algum lugar.
R: Ele mergulhava num lago. Um avião de combate a incêndio encheu o reservatório no lago, puxou o mergulhador junto com a água e o despejou sobre a floresta.

## A cabana na montanha | m
S: Na encosta de uma montanha coberta de neve, uma equipe de resgate encontra uma cabana com vários corpos dentro. A porta não foi forçada e não há sinal de briga.
P: A cabana não era uma casa.
R: Era a cabine de um avião que caiu na montanha.

## Sapatos novos | m
S: Uma mulher compra um par de sapatos de salto alto, vai trabalhar com eles naquela noite e morre durante o expediente.
P: O trabalho dela era um espetáculo, e a altura dela importava.
R: Ela era assistente de um atirador de facas no circo. Com o salto, ficou mais alta, e uma faca que deveria passar acima da cabeça a atingiu.

## O palito quebrado | d
S: Um homem é encontrado morto no meio do deserto, só com a roupa do corpo, segurando um palito de fósforo quebrado.
P: Antes de chegar ao chão, ele estava no ar com outras pessoas.
R: Ele viajava num balão com amigos. O balão perdia altura e alguém precisava pular para aliviar o peso. Fizeram um sorteio com palitos de fósforo, e ele tirou o quebrado.

## O apito no bar | m
S: Um homem entra num bar e pede um copo d'água. O garçom, em vez de servir, pega um apito e sopra bem alto do lado dele. O homem agradece e vai embora satisfeito.
P: O homem não estava com sede.
R: Ele estava com soluço. O susto do apito fez o soluço passar, então ele não precisava mais da água.

## O faroleiro | d
S: Um homem apaga todas as luzes da casa e vai dormir. Na manhã seguinte, ao ler o jornal, descobre que muitas pessoas morreram por causa disso.
P: A casa dele ficava num lugar muito especial, à beira-mar.
R: Ele era faroleiro e apagou a luz do farol. Durante a noite, um navio sem a orientação do farol bateu nas pedras.

## Gelo envenenado | d
S: Duas amigas pedem a mesma bebida num bar. Uma bebe tudo de um gole só e vai embora bem. A outra bebe devagar, conversando, e morre envenenada.
P: O veneno não estava na bebida em si.
R: O veneno estava no gelo. Quem bebeu rápido terminou antes de o gelo derreter. Quem bebeu devagar tomou o veneno conforme o gelo derretia.

## O vigia que sonhou | m
S: Um vigia noturno conta ao dono da empresa que sonhou que o avião dele ia cair. O dono cancela a viagem, e o avião realmente cai. No dia seguinte, o dono agradece ao vigia e o demite.
P: Pense em quando o vigia teve o sonho.
R: Para ter sonhado, o vigia dormiu durante o turno da noite, quando deveria estar acordado vigiando.

## As páginas do livro | m
S: Um homem diz à polícia que o dinheiro roubado estava escondido num livro da estante, entre as páginas 49 e 50. O detetive o prende na hora por mentir.
P: Pegue um livro e procure as páginas 49 e 50.
R: As páginas 49 e 50 são frente e verso da mesma folha. Não dá para guardar nada entre elas.

## A gravação | m
S: A polícia encontra um homem morto com uma arma na mão e um gravador sobre a mesa. Ao apertar o play, ouvem a voz dele dizendo que não aguentava mais, seguida de um tiro. O detetive conclui na hora que foi assassinato.
P: Alguém mexeu no gravador depois do tiro.
R: A fita começou a tocar do início. Se ele tivesse gravado e morrido, ninguém teria voltado a fita. O assassino gravou, atirou e rebobinou.

## Lua nova | f
S: A testemunha jura que reconheceu o assassino de longe, porque a rua estava iluminada pela lua cheia. O detetive consulta o calendário e sabe que ela está mentindo.
P: Olhe o céu daquela noite.
R: Naquela noite era lua nova. Não havia luar nenhum.

## O guarda-chuva seco | f
S: Num dia de chuva forte, o suspeito diz que acabou de chegar da rua depois de caminhar uma hora. O guarda-chuva dele está fechado no canto, completamente seco, e os sapatos também.
P: Olhe as coisas dele.
R: Quem caminhou uma hora na chuva estaria com o guarda-chuva e os sapatos molhados. Ele estava em casa havia muito tempo.

## O bilhete do assalto | f
S: Um homem assalta um banco entregando ao caixa um bilhete escrito "isto é um assalto, passe o dinheiro". Ele foge sem deixar digitais, mas é preso na mesma tarde.
P: O problema estava no papel.
R: Ele escreveu o bilhete no verso de um boleto com o próprio nome e endereço, e deixou o papel com o caixa.

## A arma que sumiu | d
S: Um homem é encontrado esfaqueado numa cabana isolada, no meio do inverno. Na neve há pegadas de alguém que entrou e saiu, mas a polícia não encontra arma nenhuma, nem dentro nem fora. Só há uma poça d'água ao lado do corpo.
P: A arma ainda está ali, mas mudou de forma.
R: O assassino usou uma ponta afiada de gelo. Ela derreteu e virou a poça.

## O relógio de sol | m
S: O jardineiro diz que sabe exatamente a hora em que ouviu o grito: olhou para o relógio de sol do jardim e ele marcava três da tarde. O detetive lembra que aquele dia foi nublado e chuvoso do começo ao fim.
P: Como funciona um relógio de sol?
R: O relógio de sol depende da sombra do sol. Num dia totalmente nublado, ele não marca nada. O jardineiro mentiu.

## Sede no meio da água | f
S: Um homem morre de sede cercado de água por todos os lados.
P: Não é qualquer água que dá para beber.
R: Ele estava perdido num bote no meio do oceano. A água do mar é salgada e não mata a sede.

## A estátua da praça | m
S: Um homem passa o dia inteiro parado na praça. Centenas de pessoas passam por ele, algumas deixam moedas, e só no fim da tarde alguém percebe que ele estava morto.
P: Ficar parado era o trabalho dele.
R: Ele era artista de rua que fazia estátua viva. Todos acharam que a imobilidade fazia parte da apresentação.

## A bala do mágico | m
S: No número final, o mágico pede que a assistente atire nele e promete pegar a bala com os dentes. Ele faz isso há anos sem problema, mas nessa noite cai morto no palco.
P: O truque tinha um segredo, e alguém sabia qual era.
R: A arma do truque sempre usava balas de festim. Alguém que conhecia o segredo trocou por uma bala de verdade.

## O canário | f
S: No fundo da mina, um mineiro olha para uma gaiola, larga tudo e sai correndo, gritando para os colegas fazerem o mesmo. Ele salvou todos eles.
P: O que havia na gaiola?
R: Um canário. Os mineiros levavam canários porque o pássaro morre antes das pessoas quando há gás tóxico no ar. O canário estava morto.

## Cirurgia de emergência | f
S: Pai e filho sofrem um acidente de carro. O pai morre na hora e o filho é levado ao hospital. Na sala de cirurgia, quem vai operar diz: "Não posso operar esse menino, ele é meu filho!"
P: Quem disse a frase?
R: A mãe do menino, que é cirurgiã.

## A queda de dez metros | f
S: Um pintor cai de uma escada de dez metros e não sofre nem um arranhão.
P: Em que degrau ele estava?
R: Ele caiu do primeiro degrau, bem perto do chão.

## Caminhando no escuro | f
S: Um homem de roupa preta caminha por uma estrada sem iluminação. Um carro com os faróis apagados vem na direção dele, mas o motorista o vê de longe e desvia a tempo.
P: Que horas eram?
R: Era de dia.

## O cavalo de sexta | m
S: Um viajante chega à cidade numa sexta-feira, fica três dias na pousada e vai embora na sexta-feira.
P: Sexta não precisa ser um dia da semana.
R: O cavalo dele se chamava Sexta-feira. Ele chegou e foi embora montado no Sexta-feira.

## O urso | m
S: Um caçador anda um quilômetro para o sul, um quilômetro para o leste e um quilômetro para o norte, e volta exatamente ao ponto de partida. Lá, encontra um urso. De que cor é o urso?
P: Onde no mapa dá para fazer esse caminho e voltar ao mesmo ponto?
R: Branco. Esse caminho só se fecha no Polo Norte, então é um urso-polar.

## Sopa de gaivota | d
S: Um homem pede sopa de gaivota num restaurante na beira do mar. Prova uma colherada, fica pálido e sai do restaurante chorando.
P: Ele já tinha tomado uma "sopa de gaivota" antes, numa situação bem diferente.
R: Anos antes, ele sobreviveu a um naufrágio numa ilha deserta. Os companheiros lhe davam uma sopa dizendo que era de gaivota. Ao provar a de verdade, percebeu que o gosto era outro e entendeu que, na ilha, tinha comido carne de um dos náufragos que morreram.

## Os gêmeos | m
S: Dois irmãos gêmeos nasceram da mesma mãe, no mesmo parto, mas um faz aniversário num ano e o outro só no ano seguinte.
P: Pense na data e na hora do parto.
R: Um nasceu minutos antes da meia-noite de 31 de dezembro e o outro logo depois, já em 1º de janeiro.

## A falência do hotel | m
S: Um homem empurra o carro até a frente de um hotel e, ao chegar lá, descobre que está falido.
P: O carro é bem pequeno.
R: Ele estava jogando Monopoly. O carrinho dele parou numa casa com hotel e ele não tinha dinheiro para pagar o aluguel.

## A pergunta da viúva | m
S: A polícia bate à porta para avisar que o marido sofreu um acidente. A mulher começa a chorar e pergunta: "Em que hospital ele morreu?". O policial a leva como suspeita.
P: O que o policial ainda não tinha contado?
R: O policial só falou em acidente. Ninguém tinha dito que o marido estava morto, nem que tinha ido para um hospital.

## O anel no café | f
S: Uma mulher deixa o anel cair dentro do café. Ela pega o anel na hora, e ele sai completamente seco.
P: Café não é só a bebida.
R: Era café em pó, ainda no pote.

## O elevador | m
S: Um homem mora no 12º andar. Toda manhã, desce de elevador até o térreo. Na volta, sobe de elevador só até o 8º andar e faz o resto pela escada. Em dias de chuva, sobe direto até o 12º.
P: O que ele carrega nos dias de chuva?
R: Ele é muito baixo e só alcança o botão do 8º andar. Nos dias de chuva, usa a ponta do guarda-chuva para apertar o 12.

## Leitura no apagão | f
S: Faltou luz no prédio inteiro. Mesmo assim, um homem passou a noite lendo um livro grosso no quarto escuro, sem vela nem lanterna.
P: Ele não precisa dos olhos para ler.
R: Ele é cego e estava lendo em braile.

## Cinco vitórias | f
S: Ana e Bia jogaram xadrez a tarde inteira. Cada uma jogou cinco partidas e venceu as cinco. Não houve nenhum empate.
P: Quem disse que elas jogaram uma contra a outra?
R: Elas não jogaram uma contra a outra. Cada uma jogou contra outras pessoas.

## O sorvete perfeito | f
S: O suspeito diz que saiu às três da tarde para comprar sorvete, passeou pelo parque até as cinco e só então voltou para casa. Num dia de 35 graus, o detetive abre o congelador e encontra o sorvete durinho, com a embalagem perfeita.
P: O que acontece com sorvete fora do congelador?
R: Um sorvete carregado por duas horas no calor teria derretido. Ele foi comprado e guardado logo, então a história do passeio é mentira.

## Limpando as janelas | f
S: Um homem limpa as janelas de um prédio, escorrega no 20º andar e não se machuca.
P: De que lado da janela ele estava?
R: Ele limpava a janela pelo lado de dentro e escorregou no chão da sala.

## A prata | f
S: Faltando cem metros para o fim da maratona, um corredor ultrapassa quem estava em segundo lugar e cruza a linha logo depois. Ele fica com a prata, não com o ouro.
P: Ultrapassar o segundo coloca você em que lugar?
R: Quem ultrapassa o segundo colocado passa a ser o segundo. O primeiro continuava na frente.

## O caminhão entalado | m
S: Um caminhão fica entalado embaixo de um viaduto, porque é um pouco mais alto que a passagem. Os bombeiros discutem como cortar o teto, até que uma criança dá a solução sem precisar de ferramenta nenhuma.
P: Dá para baixar o caminhão sem cortar nada.
R: Esvaziar um pouco os pneus. O caminhão abaixa alguns centímetros e passa.

## O cachorro quieto | f
S: Joias somem de uma casa durante a madrugada. O cachorro da família, que late para qualquer estranho, ficou em silêncio a noite inteira. O detetive conclui que o ladrão mora na casa.
P: O mais importante é o que não aconteceu.
R: Se o cachorro não latiu, o ladrão era alguém que ele conhecia bem, alguém da casa.

## O jantar envenenado | m
S: Num jantar, cinco pessoas comem do mesmo prato, bebem do mesmo jarro e usam a mesma louça. Só uma delas morre envenenada.
P: O veneno estava em algo que só ela usou, depois de comer.
R: O veneno estava no palito de dente que só ela usou depois da refeição.

## A caixa-d'água | m
S: Os moradores de um prédio reclamam que a água da torneira ficou com um gosto estranho. O síndico sobe ao terraço, olha a caixa-d'água e chama a polícia.
P: Havia algo, ou alguém, dentro da caixa.
R: Havia um corpo escondido dentro da caixa-d'água.

## A vitrine quebrada | m
S: O dono de uma loja diz que um ladrão quebrou a vitrine durante a noite e levou toda a mercadoria. O detetive olha a calçada e sabe que ele está mentindo.
P: Para que lado caem os cacos?
R: Os cacos estavam todos na calçada, do lado de fora. O vidro foi quebrado de dentro para fora, provavelmente pelo próprio dono, para enganar o seguro.

## O tiro que ninguém ouviu | d
S: Num sítio cheio de hóspedes, ninguém ouviu tiro nenhum durante a noite. De manhã, encontram um homem baleado no quarto.
P: Como estava o tempo naquela noite?
R: Caía uma tempestade, e o assassino disparou junto com um trovão, para o barulho ser abafado.

## Pegadas na neve | m
S: O suspeito diz que chegou à cabana às oito da noite e não saiu mais. Nevou sem parar das seis às nove. A polícia vê as pegadas dele até a porta, perfeitas e sem neve nenhuma dentro.
P: O que acontece com pegadas feitas enquanto ainda neva?
R: Se ele tivesse chegado às oito, a neve que caiu até as nove teria coberto um pouco as pegadas. Pegadas limpas mostram que ele chegou depois das nove.
`;
if (typeof module !== "undefined") module.exports = CRIMES;
