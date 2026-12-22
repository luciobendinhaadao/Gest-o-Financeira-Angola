// Conteúdo de apoio: matéria, explicação simples, demonstrações e respostas.
// Cada aula mantém o tempo e a sequência definidos em lessonPlans.js.
export const lessonContent = {
 I01:{
  intro:"O tabuleiro é o espaço onde se joga xadrez. Tem 64 casas, organizadas em 8 colunas e 8 filas. Cada casa tem um nome formado por uma letra e um número.",
  concepts:[
   ["Colunas, filas e diagonais","Coluna é uma linha vertical (a até h); fila é uma linha horizontal (1 até 8); diagonal é uma sequência inclinada de casas da mesma cor."],
   ["Coordenadas","A letra identifica a coluna e o número identifica a fila. Por exemplo, e4 significa coluna e, fila 4."],
   ["Orientação correcta","O tabuleiro deve ficar com uma casa clara no canto inferior direito de cada jogador."]
  ],
  demo:"Coloque o tabuleiro correctamente. Aponte a casa a1 (canto inferior esquerdo das brancas), e4 (zona central) e h8 (canto superior direito). Peça ao aluno para seguir a coluna d de d1 até d8 e a diagonal a1–h8.",
  example:"Se o professor disser c6, o aluno procura primeiro a coluna c e depois a fila 6. A intersecção é a casa c6.",
  check:["Qual é a diferença entre coluna e fila?","Como se lê a casa f3?","Que cor deve ficar no canto direito mais próximo de cada jogador?"],
  answers:["Coluna é vertical; fila é horizontal.","Coluna f, fila 3.","Casa clara."],
  board:"Exercício prático: peça ao aluno para colocar um peão em e4, um cavalo em c3 e uma torre em h1, apenas seguindo as coordenadas."
 },
 I02:{
  intro:"No xadrez existem seis tipos de peças: rei, dama, torre, bispo, cavalo e peão. Cada tipo tem uma maneira própria de se deslocar. Uma peça não pode terminar numa casa ocupada por uma peça da mesma cor.",
  concepts:[
   ["Rei","Move-se uma casa em qualquer direcção. Não pode deslocar-se para uma casa atacada."],
   ["Dama","Move-se qualquer número de casas em linha recta, na horizontal, vertical ou diagonal, sem saltar peças."],
   ["Torre","Move-se qualquer número de casas na horizontal ou vertical, sem saltar peças."],
   ["Bispo","Move-se qualquer número de casas na diagonal, sem saltar peças. Permanece sempre na mesma cor de casas."],
   ["Cavalo","Move-se em L: duas casas numa direcção e uma para o lado. É a única peça que pode saltar sobre outras."],
   ["Peão","Avança uma casa; no seu primeiro movimento pode avançar duas se o caminho estiver livre. Captura uma casa na diagonal para a frente. Não recua."]
  ],
  demo:"Retire as outras peças e demonstre cada movimento isoladamente. Para o cavalo em d4, mostre as casas possíveis: b3, b5, c2, c6, e2, e6, f3 e f5, quando estiverem livres. Para o peão branco em e2, mostre e3 e, se livre, e4; a captura seria em d3 ou f3 se aí existisse peça adversária.",
  example:"Uma torre branca em a1 não pode atravessar uma peça colocada em a3 para chegar a a4. O cavalo em a1 pode saltar uma peça e alcançar b3 ou c2, se as casas estiverem livres.",
  check:["Qual peça pode saltar sobre outras?","O bispo move-se na horizontal?","Como captura o peão branco?"],
  answers:["O cavalo.","Não. Move-se na diagonal.","Uma casa na diagonal para a frente."],
  board:"Mini-tarefa: coloque uma peça no centro do tabuleiro e peça ao aluno para indicar todas as casas para onde pode mover-se sem capturar peças da mesma cor."
 },
 I03:{
  intro:"Xeque é uma ameaça directa ao rei. Dizemos que um rei está em xeque quando uma peça adversária ataca a casa onde ele se encontra. O jogador que está em xeque tem obrigação de resolver a ameaça imediatamente; não pode fazer outro lance que deixe o seu rei em xeque.",
  concepts:[
   ["Movimento e captura","Mover é deslocar uma peça para uma casa permitida. Capturar é ocupar a casa de uma peça adversária e retirá-la do tabuleiro. A maioria das peças captura como se move; o peão é diferente: avança em frente, mas captura na diagonal."],
   ["Como reconhecer o xeque","Pergunte: que peça adversária ataca o rei? A ameaça pode vir de torre, dama, bispo, cavalo, peão ou rei (os reis nunca podem ficar lado a lado)."],
   ["As três respostas ao xeque","1) Mover o rei para uma casa não atacada. 2) Capturar a peça que dá xeque, se a captura for legal. 3) Interpor uma peça entre o atacante e o rei, quando o ataque é feito por uma linha de torre, bispo ou dama."],
   ["Quando não se pode bloquear","Não é possível bloquear um xeque de cavalo, porque o cavalo salta. Também não se bloqueia um ataque de peão ou de rei."]
  ],
  demo:"Exemplo A — xeque de torre: coloque o rei branco em e1 e uma torre preta em e8, com a coluna e livre. A torre ataca o rei pela coluna: é xeque. O aluno deve encontrar uma resposta legal: mover o rei para uma casa segura, capturar a torre se isso for possível e seguro, ou colocar uma peça branca numa casa entre e1 e e8 (por exemplo e4), se houver peça disponível e o bloqueio não deixar outro ataque.",
  example:"Exemplo B — xeque de cavalo: rei branco em e4 e cavalo preto em f6. O cavalo ataca e4. O rei não pode escapar bloqueando a linha, porque o cavalo salta; é necessário mover o rei ou capturar o cavalo, se for legal. Antes de aceitar qualquer resposta, confirme que o rei deixa de estar atacado.",
  check:["O que significa xeque?","É permitido ignorar um xeque e jogar noutro lado?","Quais são as três respostas possíveis a um xeque de torre?","Pode-se bloquear um xeque de cavalo?"],
  answers:["O rei está directamente atacado por uma peça adversária.","Não. O jogador tem de eliminar a ameaça no próprio lance.","Mover o rei, capturar o atacante ou bloquear a linha de ataque, se legal.","Não, porque o cavalo salta."],
  board:"Prática guiada: monte primeiro o exemplo da torre e depois o do cavalo. Em cada posição, peça ao aluno que diga em voz alta: 'Quem ataca o rei? De onde vem o ataque? Que respostas legais existem?' Verifique cada resposta no tabuleiro antes de a aceitar."
 },
 D01:{
  intro:"Xeque-mate acontece quando o rei está em xeque e o jogador não tem nenhum lance legal para eliminar essa ameaça. O jogo termina imediatamente. Xeque não é automaticamente mate: se existir uma resposta legal, a partida continua.",
  concepts:[
   ["Diferença entre xeque e mate","No xeque existe uma ameaça ao rei. No xeque-mate, além da ameaça, não existe fuga, captura do atacante nem bloqueio legal."],
   ["Casas de fuga","São casas para onde o rei poderia mover-se sem ficar atacado. Uma peça pode controlar casas mesmo sem poder capturar o rei."],
   ["Afogamento","É empate: o jogador não está em xeque, mas não tem nenhum lance legal. Não confundir com xeque-mate."]
  ],
  demo:"Mate de dama e rei contra rei: use o rei preto em h8, rei branco em f6 e dama branca em g7, com as casas e linhas controladas. Confirme a posição e mostre que o rei preto está atacado e não tem resposta legal. Depois retire a dama de g7 e pergunte se a posição continua a ser mate.",
  example:"Pergunta-chave para qualquer posição: o rei está em xeque? Se sim, existe uma casa segura, uma captura legal ou um bloqueio possível? Se todas as respostas forem não, é mate.",
  check:["Qual é a condição obrigatória para existir xeque-mate?","Se o rei não está em xeque e não há lances legais, é mate?","O que é afogamento?"],
  answers:["O rei está em xeque e não existe nenhuma resposta legal.","Não. É empate por afogamento.","É empate quando o jogador não está em xeque, mas não tem lance legal."],
  board:"Treino: apresente quatro posições (duas de xeque com defesa, uma de mate e uma de afogamento). O aluno deve classificar cada uma e justificar. Não aceite apenas a resposta 'mate': peça que indique por que não há defesa."
 },
 D02:{
  intro:"Táctica é uma sequência curta de lances que procura obter uma vantagem concreta, como ganhar material ou dar mate. Antes de jogar, é necessário observar as ameaças e calcular a resposta do adversário.",
  concepts:[
   ["Ataque duplo","Um único lance cria duas ameaças ao mesmo tempo. O adversário pode conseguir defender uma, mas muitas vezes não consegue defender as duas."],
   ["Garfo","É um ataque duplo feito por uma peça. O cavalo é especialmente perigoso porque pode atacar peças de valores diferentes ao mesmo tempo."],
   ["Peça indefesa","É uma peça que não está protegida por outra peça amiga. Pode tornar-se alvo de captura ou combinação."],
   ["Verificação","Uma ameaça só funciona se o lance for legal e se o adversário não tiver uma resposta melhor."]
  ],
  demo:"Coloque um cavalo branco em e5, rei preto em g8 e torre preta em f7. O cavalo em e5 ataca simultaneamente f7 e g6? Faça o aluno verificar os saltos do cavalo no tabuleiro e identificar os alvos reais. Ajuste as peças para que o garfo escolhido ataque dois alvos efectivamente ocupados; nunca ensine um garfo sem confirmar as casas atacadas.",
  example:"Método de pensamento: 1) Que peça minha pode criar duas ameaças? 2) Quais são os dois alvos? 3) O adversário pode capturar essa peça ou dar uma ameaça mais forte? 4) O que ganho depois da resposta?",
  check:["O que é um ataque duplo?","O que significa peça indefesa?","Porque devemos calcular a resposta do adversário?"],
  answers:["Um lance que cria duas ameaças ao mesmo tempo.","Uma peça sem protecção de outra peça amiga.","Porque a ameaça pode não funcionar se houver uma resposta mais forte."],
  board:"Exercício: use diagramas tácticos simples do nível do aluno. Em cada um, peça para apontar o atacante, os dois alvos e a resposta provável do adversário antes de mover as peças."
 },
 D03:{
  intro:"A abertura é a primeira fase da partida. O objectivo não é decorar muitos lances, mas desenvolver as peças, disputar o centro e colocar o rei em segurança.",
  concepts:[
   ["Controlar o centro","As casas centrais e4, d4, e5 e d5 são importantes porque permitem às peças alcançar várias zonas do tabuleiro."],
   ["Desenvolver peças","Retirar cavalos e bispos das casas iniciais para casas activas. Evitar mover a mesma peça muitas vezes sem necessidade."],
   ["Segurança do rei","O roque, quando legal e oportuno, ajuda a afastar o rei do centro e activa uma torre."],
   ["Evitar erros comuns","Não trazer a dama demasiado cedo para zonas onde pode ser atacada; não fazer muitos lances de peões sem desenvolver peças."]
  ],
  demo:"A partir da posição inicial, demonstre uma sequência de desenvolvimento simples: 1.e4 e5 2.Cf3 Cc6 3.Bc4 Bc5. Explique que os lances disputam o centro e desenvolvem peças. Não apresente a sequência como única abertura correcta.",
  example:"Compare dois candidatos: desenvolver um cavalo para f3 ou mover repetidamente um peão lateral sem criar objectivo. Pergunte qual lance ajuda a controlar o centro e preparar o roque.",
  check:["Quais são as quatro casas centrais?","O que significa desenvolver uma peça?","Porque é importante proteger o rei?"],
  answers:["e4, d4, e5 e d5.","Colocá-la numa casa activa onde participa no jogo.","Para reduzir o risco de ataques e evitar que fique exposto."],
  board:"Jogue os primeiros 8 a 10 lances de uma partida de treino. Após cada lance, o aluno explica se desenvolveu uma peça, disputou o centro ou melhorou a segurança do rei."
 },
 A01:{
  intro:"Calcular variantes é imaginar uma sequência de lances antes de os executar. O jogador identifica opções possíveis, prevê as respostas do adversário e avalia a posição final.",
  concepts:[
   ["Lances candidatos","São as opções que merecem ser consideradas numa posição. Comece por xeques, capturas e ameaças."],
   ["Resposta do adversário","Não basta imaginar a resposta mais fácil; procure a resposta mais forte e legal do adversário."],
   ["Avaliar a posição final","Compare material, segurança dos reis, actividade das peças e ameaças."],
   ["Não mover durante o cálculo","Primeiro calcule mentalmente ou escreva a variante; só depois execute o lance."]
  ],
  demo:"Escolha uma posição táctica adequada ao nível. Pergunte ao aluno: 'Que xeques existem? Que capturas existem? Que ameaças existem?' Escreva dois candidatos e calcule pelo menos uma resposta forte para cada um.",
  example:"Modelo de anotação: Candidato A: lance → resposta adversária → minha continuação → avaliação. Candidato B: lance → resposta adversária → minha continuação → avaliação. Depois compare as posições finais.",
  check:["O que é um lance candidato?","Qual deve ser a primeira família de lances a verificar?","Porque se deve procurar a resposta mais forte do adversário?"],
  answers:["Uma opção de lance que merece ser calculada.","Xeques, depois capturas e ameaças.","Para não escolher um plano que falha perante uma defesa melhor."],
  board:"Faça o aluno pensar durante um minuto sem tocar nas peças. Depois deve apresentar dois candidatos, uma variante para cada um e justificar a escolha."
 },
 A02:{
  intro:"Estrutura de peões é a forma como os peões estão organizados no tabuleiro. Essa estrutura influencia as casas disponíveis, as linhas abertas e os planos de ambos os jogadores.",
  concepts:[
   ["Peão isolado","Não tem peões amigos nas colunas vizinhas para o apoiar. Pode ser uma fraqueza, mas também pode dar actividade às peças."],
   ["Peões dobrados","Dois ou mais peões da mesma cor na mesma coluna. Podem ser difíceis de defender e bloquear-se mutuamente."],
   ["Peão atrasado","Peão que ficou para trás e tem dificuldade em avançar sem ser capturado ou criar outra fraqueza."],
   ["Casa fraca","Casa que não pode ser facilmente defendida por peões e pode servir de posto para uma peça adversária."],
   ["Plano","Um plano liga uma fraqueza a uma acção: ocupar uma casa, pressionar um peão ou melhorar a peça menos activa."]
  ],
  demo:"Mostre uma estrutura com um peão branco isolado em d4 e sem peões brancos nas colunas c e e. Pergunte que peças podem apoiar esse peão e que casa pode ser usada para o bloquear. Depois compare com dois peões brancos na coluna c para ilustrar peões dobrados.",
  example:"Em vez de dizer apenas 'o peão está fraco', formule: 'O peão d4 não tem apoio dos peões vizinhos; vou pressioná-lo com peças e impedir o seu avanço'. O plano deve considerar a melhor defesa do adversário.",
  check:["O que é um peão isolado?","O que são peões dobrados?","Como transformamos uma fraqueza num plano?"],
  answers:["Um peão sem peões amigos nas colunas vizinhas.","Dois ou mais peões da mesma cor na mesma coluna.","Identificando o alvo, escolhendo peças para o pressionar e prevendo a defesa."],
  board:"Apresente duas estruturas de peões. O aluno identifica uma fraqueza, uma casa importante e propõe um plano com uma peça participante."
 },
 C01:{
  intro:"O relógio controla o tempo de reflexão de cada jogador. A notação algébrica regista os lances para que a partida possa ser reconstruída e analisada.",
  concepts:[
   ["Relógio","Cada jogador tem o seu tempo. Depois de jogar, deve premir o botão do seu lado, respeitando as regras do equipamento e do torneio."],
   ["Notação","As colunas usam letras a–h e as filas números 1–8. As peças são identificadas por letras: R (rei), D (dama), T (torre), B (bispo), C (cavalo). O peão não recebe letra."],
   ["Registo de lance","Exemplos: e4 significa peão para e4; Cf3 significa cavalo para f3; Bxe6 significa bispo captura em e6; O-O significa roque pequeno."],
   ["Gestão do tempo","Em cada lance, verificar ameaças e escolher um tempo de reflexão proporcional à dificuldade. Evitar gastar demasiado tempo em posições simples."]
  ],
  demo:"Mostre a posição inicial e registe 1.e4 e5 2.Cf3 Cc6. Faça o aluno reproduzir os lances no tabuleiro e depois inverter a leitura para reconstruir a posição.",
  example:"Se o cavalo branco vai para f3, escreve-se Cf3. Se captura uma peça em e5, escreve-se Cxe5. O símbolo + indica xeque; # indica mate.",
  check:["Que letra representa o cavalo?","Como se escreve um peão para e4?","O que significa o símbolo +?"],
  answers:["C.","e4.","Xeque."],
  board:"Simule uma partida curta com relógio. O aluno deve premir o relógio depois do lance e registar pelo menos cinco lances correctamente."
 },
 C02:{
  intro:"Preparar uma partida é chegar com atenção, conhecer as regras e definir uma rotina simples. Analisar depois da partida é descobrir o que foi bem feito, onde surgiu a dificuldade e o que aprender para a próxima.",
  concepts:[
   ["Antes da partida","Confirmar o material e o ritmo de jogo, respirar, sentar correctamente e lembrar os princípios de abertura."],
   ["Durante a partida","Observar ameaças do adversário, controlar o tempo, respeitar o adversário e não distrair outros jogadores."],
   ["Depois da partida","Reconstruir os momentos importantes, explicar o que pensou e procurar alternativas antes de consultar um motor."],
   ["Momento crítico","É uma posição em que uma decisão pode alterar significativamente a avaliação ou o rumo da partida."]
  ],
  demo:"Escolha uma partida curta do aluno. Pare num momento importante e pergunte: 'O que estavas a ameaçar? Que opções consideraste? O que o adversário podia fazer?' Compare a decisão tomada com uma alternativa.",
  example:"Ficha simples pós-partida: 1) Um lance de que gostei. 2) Um momento em que tive dificuldade. 3) Uma ameaça que não vi. 4) Uma coisa que vou treinar.",
  check:["O que devemos fazer antes de jogar?","Por que analisar antes de consultar um motor?","O que é um momento crítico?"],
  answers:["Preparar o material, acalmar-se e recordar a rotina de jogo.","Para desenvolver o próprio raciocínio e perceber os erros.","Uma posição em que a decisão pode mudar significativamente a partida."],
  board:"Analise uma partida real do aluno. Escolha um único momento crítico e transforme-o numa tarefa concreta para a próxima semana."
 }
};
