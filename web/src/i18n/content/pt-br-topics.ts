// pt-br topic overrides (`topic:<topicId>`); each value is a full TopicCopy.
export const PTBR_TOPICS: Record<string, unknown> = {
  'topic:sat-linear-equations': {
    why: 'As equações lineares estão por trás da maior parte do domínio de Álgebra no SAT. Se você as resolve com rapidez e clareza, ganha tempo para as questões mais difíceis do fim de cada módulo.',
    key: 'Faça a mesma operação nos dois lados até isolar x: aplique a distributiva, junte os termos com x de um lado e divida pelo coeficiente. Se os termos com x se cancelarem, a equação não tem solução ou tem infinitas soluções.',
    mistakes: [
      'Distribuir um número só para o primeiro termo dos parênteses e esquecer o segundo.',
      'Trocar o sinal de um termo ao passá-lo para o outro lado do sinal de igual e depois trocar de novo sem querer.',
      'Resolver para x quando a pergunta pede uma expressão como 3x + 2.',
    ],
    examTip: 'Antes de resolver, releia o que a pergunta pede. Se ela quer uma expressão como 2x − 5, procure um jeito de chegar a ela direto, sem encontrar x primeiro.',
    faqs: [
      {
        q: 'Como saber se uma equação linear não tem solução ou tem infinitas soluções?',
        a: 'Simplifique os dois lados por completo. Se os coeficientes de x forem diferentes, há exatamente uma solução. Se forem iguais e as constantes também forem iguais, qualquer x serve; se forem iguais, mas as constantes diferirem, não há solução.',
      },
      {
        q: 'Qual é o jeito mais rápido de resolver uma equação com frações?',
        a: 'Multiplique todos os termos dos dois lados pelo menor denominador comum. Isso elimina as frações de uma vez, e o resto é uma equação linear comum.',
      },
      {
        q: 'O que significa resolver para uma expressão em vez de para x?',
        a: 'Algumas questões pedem o valor de algo como 4x + 6. Muitas vezes a equação é um múltiplo dessa expressão, então uma divisão já dá a resposta. Você também pode achar x e substituir, mas leva mais tempo.',
      },
    ],
  },
  'topic:sat-linear-functions': {
    why: 'Retas e funções lineares aparecem no SAT inteiro, tanto em álgebra pura quanto em problemas de texto sobre taxas e custos. Muitas questões testam se você consegue passar entre dois pontos, uma equação e uma descrição em palavras.',
    key: 'A inclinação é a variação de y dividida pela variação de x, e em y = mx + b a inclinação é m e o intercepto de y é (0, b). Retas paralelas têm a mesma inclinação, e inclinações perpendiculares são inversos opostos.',
    mistakes: [
      'Dividir a variação de x pela variação de y, o que inverte a inclinação.',
      'Tomar a inclinação de ax + by = c como a/b em vez de −a/b.',
      'Calcular f(k) quando a questão dá f(x) = k e pede x.',
    ],
    examTip: 'Quando uma reta vem como ax + by = c, reescreva-a primeiro como y = mx + b. Leva poucos segundos e deixa a inclinação e o intercepto fáceis de ler.',
    faqs: [
      {
        q: 'Como encontro o intercepto de y a partir de dois pontos?',
        a: 'Primeiro ache a inclinação com os dois pontos. Depois substitua um dos pontos em y = mx + b e resolva para b. O intercepto de y é o ponto (0, b).',
      },
      {
        q: 'Qual é a inclinação de uma reta perpendicular a uma reta dada?',
        a: 'Tome o inverso oposto da inclinação original. Para uma inclinação de 2/3, a perpendicular é −3/2. O produto das duas inclinações é −1.',
      },
      {
        q: 'O que a inclinação significa em um problema de texto?',
        a: 'A inclinação é a variação da saída para cada aumento de uma unidade na entrada. Em um modelo de custo, costuma ser o preço por item ou por hora, e o intercepto de y é a taxa inicial.',
      },
    ],
  },
  'topic:sat-systems': {
    why: 'Sistemas de duas equações lineares fazem parte da álgebra do SAT. Aparecem como equações simples, como problemas de texto sobre ingressos, moedas ou preços, e como perguntas sobre quando um sistema não tem solução.',
    key: 'Use substituição quando uma equação já dá y ou x, e eliminação quando os coeficientes se alinham. Um sistema não tem solução quando as retas têm a mesma inclinação, mas interceptos diferentes.',
    mistakes: [
      'Achar x e entregá-lo como resposta quando a pergunta pede y ou x + y.',
      'Errar um sinal ao subtrair uma equação da outra.',
      'Montar um problema de texto com os preços ligados às incógnitas erradas.',
    ],
    examTip: 'Se a pergunta pede x + y ou x − y, tente somar ou subtrair as duas equações antes de resolver para cada variável. Muitas vezes a resposta sai em um passo.',
    faqs: [
      {
        q: 'Devo usar substituição ou eliminação no SAT?',
        a: 'Use substituição quando uma equação já está resolvida para uma variável, como y = 3x − 2. Use eliminação quando os coeficientes são iguais ou fáceis de igualar. Os dois métodos dão a mesma resposta, então escolha o que exige menos contas.',
      },
      {
        q: 'Como encontro k para que um sistema não tenha solução?',
        a: 'Faça os coeficientes de x e y ficarem proporcionais, para que as retas sejam paralelas. Depois confira que as constantes não estão na mesma razão; caso contrário, as retas coincidem e há infinitas soluções.',
      },
      {
        q: 'Como monto um problema de texto com ingressos ou moedas?',
        a: 'Escreva uma equação para o número de itens e outra para o valor total. Por exemplo, a + s = 120 conta os ingressos e 12a + 5s = 1090 soma o dinheiro. Depois resolva o sistema.',
      },
    ],
  },
  'topic:sat-quadratics': {
    why: 'As equações quadráticas são um dos principais temas não lineares da matemática do SAT. As questões perguntam sobre soluções, o vértice, o número de soluções reais e a soma ou o produto das raízes, então raramente um único método basta.',
    key: 'Para ax² + bx + c = 0, a soma das soluções é −b/a e o produto é c/a, e o discriminante b² − 4ac diz quantas soluções reais existem. Na forma de vértice y = a(x − h)² + k, o vértice é (h, k).',
    mistakes: [
      'Ler o vértice de y = (x − 3)² + 5 como (−3, 5) em vez de (3, 5).',
      'Usar −b como soma das raízes sem dividir por a.',
      'Tratar um discriminante igual a zero como duas soluções em vez de exatamente uma.',
    ],
    examTip: 'Escolha a forma que combina com a pergunta. A forma fatorada dá as raízes, a forma de vértice dá o vértice, e a forma padrão dá o intercepto de y e a soma e o produto das raízes.',
    faqs: [
      {
        q: 'Como encontro a soma das soluções sem resolver a equação quadrática?',
        a: 'Escreva a equação como ax² + bx + c = 0. A soma das soluções é −b/a e o produto é c/a. Isso funciona mesmo quando as soluções não são números inteiros.',
      },
      {
        q: 'Como saber quantas soluções reais uma equação quadrática tem?',
        a: 'Calcule o discriminante b² − 4ac. Se for positivo, há duas soluções reais; se for zero, há uma; se for negativo, não há nenhuma.',
      },
      {
        q: 'Como leio o vértice na forma de vértice?',
        a: 'Em y = a(x − h)² + k, o vértice é (h, k). A coordenada x tem o sinal oposto ao do número que aparece dentro dos parênteses, então y = (x + 4)² − 1 tem vértice em (−4, −1).',
      },
    ],
  },
  'topic:sat-percentages': {
    why: 'Questões de porcentagem aparecem no domínio de Resolução de Problemas e Análise de Dados, muitas vezes em situações reais como preços, impostos e pesquisas. Elas recompensam quem pensa com cuidado sobre de que o percentual é calculado.',
    key: 'Uma variação percentual multiplica por (1 + r) em um aumento ou por (1 − r) em uma redução. A variação percentual é (novo − antigo) ÷ antigo, e para desfazer uma variação você divide pelo multiplicador.',
    mistakes: [
      'Achar o preço original somando o percentual de desconto ao preço com desconto.',
      'Dividir pelo valor novo em vez do valor original ao calcular uma variação percentual.',
      'Somar duas variações percentuais sucessivas em vez de multiplicar seus fatores.',
    ],
    examTip: 'Transforme toda variação percentual em um multiplicador, como 0.85 para 15% de desconto ou 1.06 para 6% de imposto. Assim o problema vira uma multiplicação ou uma divisão.',
    faqs: [
      {
        q: 'Como encontro o preço original depois de um desconto?',
        a: 'Divida o preço com desconto pelo multiplicador. Depois de um desconto de 20%, o preço com desconto é 0.8 vez o original, então o original é o preço com desconto dividido por 0.8.',
      },
      {
        q: 'Como calculo o aumento percentual entre dois números?',
        a: 'Subtraia o valor antigo do valor novo e divida pelo valor antigo. Multiplique por 100 para escrever o resultado como porcentagem.',
      },
      {
        q: 'O que significa "uma porcentagem de uma porcentagem"?',
        a: 'Significa aplicar uma porcentagem a um grupo menor. Por exemplo, 25% de 40% de 600 é 0.25 × 0.4 × 600 = 60. Tome a segunda porcentagem do grupo, não do total original.',
      },
    ],
  },
  'topic:sat-exponentials': {
    why: 'Os modelos exponenciais aparecem no SAT em situações de crescimento e decaimento, como populações, investimentos e níveis de medicamento. Você precisa ler o modelo e também distinguir a variação exponencial da linear.',
    key: 'Em f(t) = a·bᵗ, a é o valor inicial e b é o fator de cada período. Se b = 1 + r, a quantidade cresce r a cada período, e se b = 1 − r ela diminui r.',
    mistakes: [
      'Ler um fator de crescimento de 1.06 como crescimento de 106% em vez de 6%.',
      'Multiplicar por 2 vezes o número de duplicações em vez de elevar 2 a essa potência.',
      'Usar o tempo total como expoente em vez do número de períodos de duplicação ou de meia-vida.',
    ],
    examTip: 'Ache primeiro o número de períodos, como o tempo total dividido pela meia-vida. Depois escreva a resposta como valor inicial vezes o fator elevado a essa potência.',
    faqs: [
      {
        q: 'Como encontro a taxa de crescimento de uma função exponencial?',
        a: 'Olhe a base b em a·bᵗ. Subtraia 1 de b e escreva o resultado como porcentagem: uma base de 1.08 significa crescimento de 8% por período. Uma base de 0.92 significa queda de 8% por período.',
      },
      {
        q: 'Como resolvo um problema de meia-vida?',
        a: 'Divida o tempo total pela meia-vida para obter o número de reduções à metade. Depois multiplique a quantidade inicial por 1/2 essa quantidade de vezes.',
      },
      {
        q: 'Qual a diferença entre juros compostos e juros simples?',
        a: 'Os juros simples somam o mesmo valor todo ano, calculado sobre o depósito original. Os juros compostos multiplicam o saldo pelo mesmo fator todo ano, então os juros também rendem juros.',
      },
    ],
  },
  'topic:sat-circles': {
    why: 'As questões de círculos no SAT abrangem comprimento de arco, área de setor, comprimento da circunferência e a equação de um círculo no plano xy. Muitas se reduzem a uma proporção ou a um quadrado completado.',
    key: 'O comprimento da circunferência é 2πr e a área é πr². Um arco ou setor é a fração (ângulo ÷ 360°) do círculo inteiro, e (x − h)² + (y − k)² = r² é um círculo de centro (h, k) e raio r.',
    mistakes: [
      'Usar o diâmetro como raio na fórmula da área.',
      'Dar r² como raio ao ler a equação de um círculo.',
      'Ler o centro de (x + 3)² + (y − 2)² = 25 como (3, −2) em vez de (−3, 2).',
    ],
    examTip: 'Em arcos e setores, escreva primeiro a fração do círculo. Multiplique essa fração pelo comprimento da circunferência para obter o arco, ou pela área para obter o setor.',
    faqs: [
      {
        q: 'Como encontro o raio a partir de uma equação de círculo que não está na forma padrão?',
        a: 'Agrupe os termos em x e os termos em y e complete o quadrado de cada um. Passe as constantes para o lado direito, e esse lado será r². Tire a raiz quadrada para obter o raio.',
      },
      {
        q: 'Qual é a fórmula do comprimento de arco?',
        a: 'O comprimento do arco é (ângulo central ÷ 360°) × 2πr. Se o ângulo estiver em radianos, o comprimento do arco é simplesmente o raio vezes o ângulo.',
      },
      {
        q: 'Como confiro se um ponto está sobre um círculo?',
        a: 'Substitua o ponto na equação do círculo. Se o lado esquerdo for igual a r², o ponto está no círculo. Se for menor, o ponto está dentro; se for maior, está fora.',
      },
    ],
  },
  'topic:sat-geometry': {
    why: 'Os triângulos retângulos aparecem em toda a geometria e trigonometria do SAT. Conhecer o teorema de Pitágoras, os trios mais comuns e os dois triângulos retângulos especiais poupa muita conta.',
    key: 'Em um triângulo retângulo, a² + b² = c². Um triângulo de 45°, 45°, 90° tem lados na razão 1 : 1 : √2, e um triângulo de 30°, 60°, 90° tem lados na razão 1 : √3 : 2.',
    mistakes: [
      'Somar os comprimentos dos lados em vez de seus quadrados.',
      'Trocar os catetos em um triângulo de 30°, 60°, 90°, colocando o √3 no lado oposto ao ângulo de 30°.',
      'Dividir a hipotenusa de um triângulo de 45°, 45°, 90° por 2 em vez de dividir por √2.',
    ],
    examTip: 'Aprenda os trios 3-4-5, 5-12-13, 8-15-17 e 7-24-25, e seus múltiplos. Quando dois lados combinam com um deles, você escreve o terceiro lado na hora.',
    faqs: [
      {
        q: 'Quais são as razões entre os lados dos triângulos retângulos especiais?',
        a: 'Um triângulo de 45°, 45°, 90° tem catetos de mesmo comprimento e uma hipotenusa igual a um cateto vezes √2. Um triângulo de 30°, 60°, 90° tem hipotenusa igual ao dobro do cateto menor, e o cateto maior é o cateto menor vezes √3.',
      },
      {
        q: 'Como encontro a distância entre dois pontos?',
        a: 'Ache a variação horizontal e a variação vertical entre os pontos. Use-as como catetos de um triângulo retângulo e aplique o teorema de Pitágoras.',
      },
      {
        q: 'Como usar triângulos semelhantes em questões de triângulo retângulo?',
        a: 'Triângulos semelhantes têm ângulos iguais, então seus lados correspondentes seguem uma única razão de semelhança. Ache essa razão com um par de lados e multiplique para obter o lado que falta.',
      },
    ],
  },
  'topic:sat-statistics': {
    why: 'As questões de média no SAT muitas vezes vão além de somar e dividir. Elas perguntam o que acontece quando um valor é retirado ou acrescentado, como dois grupos se combinam ou como a média muda quando todos os valores mudam.',
    key: 'A média é o total dividido pela quantidade, então o total é a média vezes a quantidade. A maioria das questões de média fica mais fácil quando você trabalha com totais em vez de médias.',
    mistakes: [
      'Tirar a média das médias de dois grupos de tamanhos diferentes em vez de usar uma média ponderada.',
      'Manter a quantidade antiga depois de retirar um valor do conjunto de dados.',
      'Achar que somar uma constante a todos os valores deixa a média igual.',
    ],
    examTip: 'Converta primeiro toda média da questão em um total. Some ou subtraia os totais e divida pela nova quantidade só no final.',
    faqs: [
      {
        q: 'Como encontro a média combinada de dois grupos?',
        a: 'Multiplique a média de cada grupo pelo tamanho dele para obter os totais. Some os totais e divida pelo número total de membros. A média combinada fica mais perto da média do grupo maior.',
      },
      {
        q: 'O que acontece com a média se eu somar o mesmo número a todos os valores?',
        a: 'A média aumenta nesse mesmo número. Se você multiplicar todos os valores por um número, a média também fica multiplicada por ele.',
      },
      {
        q: 'Como encontro rapidamente a média de inteiros consecutivos?',
        a: 'Para números igualmente espaçados, a média é igual ao valor do meio, que também é a média entre o primeiro e o último valor. Com uma quantidade ímpar, é o número bem no centro.',
      },
    ],
  },
  'topic:sat-ratios': {
    why: 'Razões e taxas aparecem em muitos problemas de texto do SAT, de receitas e mapas até velocidade e conversão de unidades. Montá-los com clareza poupa tempo em questões que parecem longas, mas só precisam de uma proporção.',
    key: 'Escreva as duas grandezas como uma fração, mantenha as unidades na mesma ordem nos dois lados e escale ou multiplique em cruz. A velocidade média é a distância total dividida pelo tempo total.',
    mistakes: [
      'Inverter um dos lados de uma proporção, de modo que as unidades deixam de combinar.',
      'Fazer a média de duas velocidades em vez de dividir a distância total pelo tempo total.',
      'Converter só parte de uma taxa, como horas para minutos mas não minutos para segundos.',
    ],
    examTip: 'Escreva as unidades ao lado de cada número em uma conversão e confira se as unidades indesejadas se cancelam antes de calcular.',
    faqs: [
      {
        q: 'Como monto uma proporção no SAT?',
        a: 'Coloque grandezas correspondentes na mesma posição nos dois lados, por exemplo xícaras sobre muffins igual a xícaras sobre muffins. Depois multiplique em cruz e resolva. Se as unidades estiverem em ordem diferente de um lado para o outro, a resposta ficará errada.',
      },
      {
        q: 'Por que a velocidade média não é a média das duas velocidades?',
        a: 'Em geral uma viagem passa tempos diferentes em cada velocidade, então as velocidades não pesam igual. Ache a distância total e o tempo total e divida. A média simples só funciona quando os tempos são iguais.',
      },
      {
        q: 'Como lido com uma razão como 3 para 5 quando sei o total?',
        a: 'Some as partes para obter o número de cotas iguais, aqui 8. Divida o total por 8 para achar uma cota e multiplique por 3 ou 5. Isso dá cada grupo e qualquer diferença entre eles.',
      },
    ],
  },
  'topic:sat-probability': {
    why: 'As questões de probabilidade do SAT costumam exigir contar com cuidado, muitas vezes a partir de uma tabela de dupla entrada. A parte difícil é escolher o denominador certo, não a aritmética.',
    key: 'A probabilidade é o número de resultados favoráveis dividido pelo número de resultados possíveis. Em uma probabilidade condicional, a condição define o denominador, e para eventos independentes você multiplica.',
    mistakes: [
      'Dividir pelo total geral de uma tabela quando a pergunta restringe você a uma linha ou coluna.',
      'Somar probabilidades de eventos independentes quando o certo é multiplicá-las.',
      'Esquecer que a chance de pelo menos um evento é 1 menos a chance de nenhum.',
    ],
    examTip: 'Sublinhe as palavras depois de "dado que" ou "dos que" na pergunta, porque esse grupo é o seu denominador.',
    faqs: [
      {
        q: 'Como encontro uma probabilidade condicional em uma tabela de dupla entrada?',
        a: 'Ache a linha ou coluna citada na condição e use o total dela como denominador. O numerador é a célula em que essa linha ou coluna encontra o resultado desejado. Ignore o resto da tabela.',
      },
      {
        q: 'Quando devo multiplicar probabilidades?',
        a: 'Multiplique quando quiser que dois eventos independentes aconteçam juntos, como duas retiradas com reposição. Se o primeiro item não for devolvido, a segunda probabilidade muda, então ajuste as contagens antes de multiplicar.',
      },
      {
        q: 'Qual é o jeito mais rápido de achar a probabilidade de algo não acontecer?',
        a: 'Subtraia de 1 a probabilidade de acontecer. Com contagens, você também pode somar os resultados que não são o citado e dividir pelo total. Os dois métodos dão a mesma fração.',
      },
    ],
  },
  'topic:sat-inequalities': {
    why: 'As inequações aparecem no SAT como álgebra simples e como problemas de texto sobre orçamento ou número mínimo de horas. Muitas questões também pedem o maior ou o menor número inteiro, o que acrescenta uma etapa de arredondamento.',
    key: 'Resolva uma inequação como uma equação, mas inverta o sinal sempre que multiplicar ou dividir por um número negativo. Em problemas de texto, arredonde na direção que a situação permite.',
    mistakes: [
      'Dividir por um número negativo e manter o mesmo sinal de desigualdade.',
      'Arredondar para cima a resposta de um orçamento, o que gasta mais dinheiro do que o disponível.',
      'Testar um ponto em apenas uma das inequações de um sistema.',
    ],
    examTip: 'Depois de resolver, substitua um número fácil do seu intervalo de resposta para confirmar que o sinal aponta para o lado certo.',
    faqs: [
      {
        q: 'Quando devo inverter o sinal da desigualdade?',
        a: 'Inverta quando multiplicar ou dividir os dois lados por um número negativo. Somar ou subtrair nunca muda o sentido. Em uma inequação composta, inverta os dois sinais ao mesmo tempo.',
      },
      {
        q: 'Como encontro o maior inteiro que satisfaz uma inequação?',
        a: 'Resolva primeiro para x e depois olhe o valor de fronteira. Se x precisa ser menor que um número não inteiro, arredonde para baixo. Se a fronteira for um inteiro e a desigualdade for estrita, a própria fronteira não vale.',
      },
      {
        q: 'Como confiro qual ponto satisfaz um sistema de inequações?',
        a: 'Substitua os valores de x e y de cada ponto em todas as inequações. Um ponto só é solução se todas as inequações forem verdadeiras. Uma falha já o descarta.',
      },
    ],
  },
  'topic:sat-area-volume': {
    why: 'A folha de referência do SAT traz as principais fórmulas de área e volume, mas as questões testam se você as aplica corretamente a figuras compostas, diâmetros e figuras ampliadas ou reduzidas. As respostas muitas vezes ficam em função de π.',
    key: 'Divida uma figura composta em partes simples e some ou subtraia as áreas. Se todos os comprimentos forem multiplicados por k, a área é multiplicada por k² e o volume por k³.',
    mistakes: [
      'Usar o diâmetro no lugar do raio em πr² ou πr²h.',
      'Esquecer o 1/3 no volume de um cone ou o 4/3 no volume de uma esfera.',
      'Multiplicar uma área ou um volume pelo fator de escala k em vez de k² ou k³.',
    ],
    examTip: 'Anote o raio antes de usar qualquer fórmula de círculo, cilindro, cone ou esfera, principalmente quando a questão dá o diâmetro.',
    faqs: [
      {
        q: 'Preciso decorar as fórmulas de área e volume para o SAT?',
        a: 'A prova fornece uma folha de referência com as fórmulas comuns, incluindo o volume de cilindro, cone e esfera. Conhecê-las já poupa tempo. A habilidade principal é escolher a fórmula certa e o raio ou a altura certos.',
      },
      {
        q: 'Como a mudança de escala de uma figura altera sua área e seu volume?',
        a: 'Se todos os comprimentos forem multiplicados por k, a área fica multiplicada por k ao quadrado e o volume por k ao cubo. Por exemplo, dobrar os comprimentos deixa a área 4 vezes maior e o volume 8 vezes maior.',
      },
      {
        q: 'Como encontro a área de uma figura composta?',
        a: 'Divida-a em retângulos, triângulos e partes de círculos. Ache cada área e some, ou subtraia uma parte que foi recortada. Mantenha os termos com π separados para que a resposta fique exata.',
      },
    ],
  },
  'topic:sat-trigonometry': {
    why: 'A trigonometria do SAT é quase toda de triângulo retângulo: seno, cosseno e tangente como razões entre lados, a relação entre ângulos complementares e a medida em radianos. Os números costumam ser trios pitagóricos, então se esperam frações exatas.',
    key: 'Para o ângulo A, sin A é cateto oposto sobre hipotenusa, cos A é cateto adjacente sobre hipotenusa e tan A é oposto sobre adjacente. sin x° = cos(90° − x°), e 180° equivale a π radianos.',
    mistakes: [
      'Ler os lados oposto e adjacente a partir do ângulo errado.',
      'Igualar ângulos complementares em vez de somá-los para dar 90°.',
      'Usar 360° em vez de 180° para π ao converter entre graus e radianos.',
    ],
    examTip: 'Marque os lados como oposto, adjacente e hipotenusa a partir do ângulo da questão antes de escrever qualquer razão.',
    faqs: [
      {
        q: 'O que significa sin x = cos(90° − x) no SAT?',
        a: 'Os dois ângulos agudos de um triângulo retângulo somam 90°, e o lado oposto a um ângulo é adjacente ao outro. Assim, o seno de um ângulo agudo é igual ao cosseno do outro. Se sin a° = cos b° para ângulos agudos, então a + b = 90.',
      },
      {
        q: 'Como converto graus em radianos?',
        a: 'Multiplique a medida em graus por π/180. Para passar de radianos a graus, multiplique por 180/π. Por exemplo, 60° é π/3 radianos.',
      },
      {
        q: 'Como encontro um lado que falta quando conheço uma razão trigonométrica?',
        a: 'A razão mostra a forma do triângulo, como sin A = 5/13. Use o lado dado para achar a razão de escala e depois ache o terceiro lado com o teorema de Pitágoras ou um trio conhecido. Multiplique cada lado básico pelo mesmo fator de escala.',
      },
    ],
  },
  'topic:sat-nonlinear-functions': {
    why: 'As questões de funções não lineares no SAT abrangem composição, valor absoluto, zeros de polinômios, transformações e modelos exponenciais. Elas recompensam a leitura atenta da notação de função.',
    key: 'Calcule composições de dentro para fora. Os zeros vêm de igualar cada fator a 0, e f(x + a) + b desloca o gráfico a unidades para a esquerda e b unidades para cima.',
    mistakes: [
      'Calcular g(f(x)) quando a questão pede f(g(x)).',
      'Ler um fator x + 3 como um zero em 3 em vez de −3.',
      'Deslocar o gráfico para a direita em f(x + a) quando ele na verdade vai para a esquerda.',
    ],
    examTip: 'Em uma composição, escreva primeiro o valor interno em uma linha separada e depois substitua-o na função externa.',
    faqs: [
      {
        q: 'Como calculo f(g(x)) no SAT?',
        a: 'Comece pela função de dentro. Calcule g do número dado e use esse resultado como entrada de f. Fazer na outra ordem costuma dar uma resposta diferente.',
      },
      {
        q: 'Como resolvo uma equação com valor absoluto?',
        a: 'Primeiro isole o valor absoluto em um lado. Depois separe em duas equações, uma igual ao valor positivo e outra ao valor negativo. Um valor absoluto igual a um número negativo não tem solução.',
      },
      {
        q: 'Como os deslocamentos alteram o vértice de uma parábola?',
        a: 'Se f tem vértice (h, k), então f(x + a) + b tem vértice (h − a, k + b). Uma mudança dentro dos parênteses move o gráfico no sentido oposto na horizontal. Uma mudança fora move no mesmo sentido na vertical.',
      },
    ],
  },
  'topic:sat-data': {
    why: 'As questões de dados no SAT pedem que você leia listas, tabelas de frequência e tabelas de dupla entrada e compare medidas como média, mediana e amplitude. Elas testam mais a leitura atenta do que contas longas.',
    key: 'Ordene os dados antes de achar a mediana e use as frequências para contar valores repetidos. Um valor atípico puxa a média muito mais do que a mediana.',
    mistakes: [
      'Achar o meio de uma lista que não está ordenada.',
      'Tomar a mediana das frequências em vez dos valores dos dados.',
      'Usar o total geral de uma tabela quando a pergunta é sobre um só grupo.',
    ],
    examTip: 'Com uma tabela de frequência, escreva os totais acumulados ao lado das frequências para ver qual valor ocupa a posição do meio.',
    faqs: [
      {
        q: 'Como encontro a mediana em uma tabela de frequência?',
        a: 'Some as frequências para obter o número de valores. Ache a posição do meio e use os totais acumulados para ver qual valor chega a essa posição. Se a quantidade for par, tire a média dos dois valores do meio.',
      },
      {
        q: 'Como um valor atípico afeta a média e a mediana?',
        a: 'Um valor muito grande ou muito pequeno muda bastante a média, porque entra na soma. A mediana depende só da posição do meio, então muda pouco ou nada. Por isso a mediana costuma ser um resumo melhor para dados assimétricos.',
      },
      {
        q: 'Como encontro uma porcentagem em uma tabela de dupla entrada?',
        a: 'Decida de qual grupo a pergunta trata e use o total dele como o todo. Divida a célula correspondente por esse total e multiplique por 100. Usar o total da linha ou coluna errada é o erro mais comum.',
      },
    ],
  },
  'topic:calc-limits': {
    why: 'Os limites são a base do AP Calculus AB: continuidade, derivada e integral definida são todas definidas com eles. As questões testam limites obtidos por álgebra, a partir de funções definidas por partes e no infinito.',
    key: 'Um limite é o valor do qual f(x) se aproxima, que não precisa ser igual a f(a). Para funções racionais no infinito, compare os graus, e lembre que lim (x → 0) sin x / x = 1.',
    mistakes: [
      'Parar em 0/0 e dizer que o limite não existe, quando fatorar ou usar um limite conhecido resolveria.',
      'Dividir os termos constantes em vez dos coeficientes líderes em um limite no infinito.',
      'Tratar um limite lateral como bilateral, ou esquecer que um limite bilateral exige que os dois lados concordem.',
    ],
    examTip: 'Tente primeiro a substituição direta. Em geral um número é a resposta, 0/0 pede simplificação, e um número diferente de zero sobre 0 pede que você confira o sinal de cada lado.',
    faqs: [
      {
        q: 'Como encontro o limite no infinito de uma função racional?',
        a: 'Compare os graus do numerador e do denominador. Se forem iguais, o limite é a razão dos coeficientes líderes. Se o denominador tiver grau maior, o limite é 0; se o numerador tiver grau maior, a função cresce sem limite.',
      },
      {
        q: 'O que significa uma função ser contínua em um ponto?',
        a: 'f(a) deve existir, o limite quando x tende a a deve existir, e os dois devem ser iguais. Em uma função definida por partes, isso significa que as duas partes dão o mesmo valor no ponto em que se encontram.',
      },
      {
        q: 'Quando uso lim sin x / x = 1?',
        a: 'Use quando a substituição direta dá 0/0 e a expressão contém sin(kx) ou tan(kx) sobre um termo linear. Reescreva de modo que o ângulo dentro do seno seja igual ao denominador e depois multiplique pela razão constante que sobrar.',
      },
    ],
  },
  'topic:calc-derivatives': {
    why: 'As derivadas aparecem em todo o exame de AP Calculus AB, tanto nas questões de múltipla escolha quanto nas dissertativas. Usar as regras com rapidez e precisão deixa mais tempo para as questões de aplicação, que são mais difíceis.',
    key: 'Conheça as regras da potência, do produto, do quociente e da cadeia, além das derivadas de sin x, cos x, eˣ e ln x. O limite de [f(a + h) − f(a)] / h quando h → 0 é f′(a).',
    mistakes: [
      'Multiplicar as derivadas de dois fatores em vez de usar a regra do produto.',
      'Inverter a ordem no numerador da regra do quociente, o que troca o sinal da resposta.',
      'Esquecer de multiplicar pela derivada da função interna ao usar a regra da cadeia.',
    ],
    examTip: 'Quando uma questão mostrar um limite com h, confira se é uma derivada disfarçada antes de fazer qualquer álgebra.',
    faqs: [
      {
        q: 'Quando devo usar a regra do quociente em vez de reescrever?',
        a: 'Use quando o denominador contém x e não pode ser separado em potências simples. Se o denominador for um único termo como x², muitas vezes é mais rápido reescrever com potências negativas e usar a regra da potência.',
      },
      {
        q: 'Qual é a derivada de ln(kx)?',
        a: 'É 1/x para qualquer constante positiva k. A regra da cadeia dá k/(kx), e o k se cancela. Você também vê isso porque ln(kx) = ln k + ln x.',
      },
      {
        q: 'Como reconheço a definição de derivada por limite?',
        a: 'Procure [f(a + h) − f(a)] / h quando h → 0, ou [f(x) − f(a)] / (x − a) quando x → a. Identifique a função f e o ponto a, e o limite é igual a f′(a).',
      },
    ],
  },
  'topic:calc-applications': {
    why: 'As aplicações das derivadas ligam as regras aos gráficos e a situações reais. As questões de AP Calculus AB pedem retas tangentes, extremos, intervalos de crescimento e concavidade, e esperam respostas justificadas pelo sinal de f′ ou f″.',
    key: 'f′ mostra onde f cresce, decresce e muda de direção; f″ mostra a concavidade e os pontos de inflexão. Em um intervalo fechado, os extremos absolutos ocorrem em pontos críticos ou nas extremidades.',
    mistakes: [
      'Esquecer de conferir as extremidades ao buscar um máximo ou mínimo absoluto em um intervalo fechado.',
      'Igualar f′(x) = 0 para achar um ponto de inflexão em vez de f″(x) = 0.',
      'Dar o valor de x quando a pergunta pede o valor máximo de f.',
    ],
    examTip: 'Faça um rápido quadro de sinais de f′ ou f″ antes de responder. Ele mostra de relance os intervalos de crescimento, os extremos e a concavidade, e é o tipo de justificativa que as respostas dissertativas exigem.',
    faqs: [
      {
        q: 'Como encontro o máximo absoluto em um intervalo fechado?',
        a: 'Ache os pontos críticos dentro do intervalo, onde f′ é zero ou não existe. Calcule f nesses pontos e nas duas extremidades e escolha o maior valor. Isso costuma ser chamado de Teste dos Candidatos.',
      },
      {
        q: 'O que é a aproximação pela reta tangente?',
        a: 'Perto de x = a, f(x) ≈ f(a) + f′(a)(x − a). Ela usa a reta tangente no lugar da curva, então funciona melhor para x próximo de a.',
      },
      {
        q: 'Como justifico um ponto de inflexão?',
        a: 'Mostre que f″ muda de sinal nesse valor de x. f″ = 0 sozinho não basta, porque f″ pode tocar o zero sem mudar de sinal.',
      },
    ],
  },
  'topic:calc-integrals': {
    why: 'A integração é a segunda metade do AP Calculus AB e está ligada ao Teorema Fundamental do Cálculo. As questões testam primitivas, integrais definidas, substituição por u e propriedades de integrais dadas apenas por números.',
    key: 'Uma primitiva reverte a derivação, e a integral de f de a até b é F(b) − F(a). Integrais em intervalos adjacentes se somam, trocar os limites muda o sinal e os fatores constantes saem da integral.',
    mistakes: [
      'Aumentar a potência ao integrar, mas esquecer de dividir pela nova potência.',
      'Manter os limites originais de x depois de uma substituição por u.',
      'Errar o sinal em ∫ sin x dx, que é −cos x + C.',
    ],
    examTip: 'Confira uma integral indefinida derivando sua resposta. Se você voltar ao integrando, está certa.',
    faqs: [
      {
        q: 'Quando devo usar a substituição por u?',
        a: 'Use quando o integrando contém uma função e, a menos de uma constante, sua derivada, como x(x² + 1)³. Faça u ser a função interna. Em uma integral definida, mude os limites para valores de u ou volte para x antes de substituir.',
      },
      {
        q: 'Como uso as propriedades das integrais quando f não é dada?',
        a: 'Divida ou junte intervalos: a integral de a até c é igual à integral de a até b mais a integral de b até c. As constantes saem da integral, e inverter os limites muda o sinal.',
      },
      {
        q: 'Preciso de + C em toda integral indefinida?',
        a: 'Sim. Uma integral indefinida é uma família de funções que diferem por uma constante. Em uma integral definida a constante se cancela, então você pode omiti-la.',
      },
    ],
  },
  'topic:calc-implicit': {
    why: 'As questões de AP Calculus AB muitas vezes escondem a regra da cadeia dentro de outra coisa: uma curva que não está resolvida para y, uma função inversa ou uma composta dada apenas por alguns valores. Se você sabe aplicar a regra da cadeia nas três formas, toda uma família de questões de derivadas vira rotina.',
    key: 'Derive os dois lados em relação a x e acrescente dy/dx toda vez que derivar um termo em y, de modo que y² vira 2y·dy/dx. Para compostas, h′(x) = f′(g(x))·g′(x), e para uma inversa g de f, g′(b) = 1/f′(a) onde f(a) = b.',
    mistakes: [
      'Escrever a derivada de y² como 2y e esquecer o fator dy/dx.',
      'Derivar um produto como xy apenas como x·dy/dx, perdendo o termo em y da regra do produto.',
      'Calcular a derivada externa em x em vez de em g(x), por exemplo usando f′(1) quando a regra da cadeia precisa de f′(g(1)).',
    ],
    examTip: 'Antes de derivar uma composta a partir de uma lista de valores, escreva primeiro o valor interno, como g(1) = 2, e depois procure a derivada externa nesse número.',
    faqs: [
      {
        q: 'Quando preciso de derivação implícita no exame de AP Calculus AB?',
        a: 'Use quando a equação mistura x e y e é difícil ou impossível resolver para y, como x² + xy + y² = 7. Derive cada termo em relação a x e depois resolva o resultado para dy/dx. Em seguida, substitua o ponto dado.',
      },
      {
        q: 'Como encontro a derivada de uma função inversa em um ponto?',
        a: 'Se g é a inversa de f e você quer g′(b), primeiro ache a entrada a com f(a) = b. Então g′(b) = 1/f′(a). O deslize comum é calcular f′ em b em vez de em a.',
      },
      {
        q: 'Como encontro uma segunda derivada de forma implícita?',
        a: 'Derive de novo a sua expressão de dy/dx, tratando y como função de x, de modo que cada termo em y ganhe outro dy/dx. Depois substitua de volta a expressão de dy/dx. Para um círculo x² + y² = r², isso dá d²y/dx² = −r²/y³.',
      },
    ],
  },
  'topic:calc-contextual': {
    why: 'As questões de taxas relacionadas e de movimento testam se você consegue transformar uma situação em uma equação e ler uma derivada como uma taxa com unidades. Elas aparecem nas seções de múltipla escolha e dissertativa do AP Calculus AB, muitas vezes com uma tabela ou uma pequena história.',
    key: 'Escreva uma equação que ligue as grandezas, derive-a em relação ao tempo e só então substitua os valores do instante que interessa. No movimento, v(t) = x′(t) e a(t) = v′(t), e a rapidez aumenta quando v e a têm o mesmo sinal.',
    mistakes: [
      'Substituir os valores fixos, como o raio naquele instante, antes de derivar, o que transforma uma grandeza variável em constante.',
      'Decidir que uma partícula está acelerando só porque a aceleração é positiva, sem conferir o sinal da velocidade.',
      'Deixar de dar as unidades ou o sentido, por exemplo dar a altura de algo que cai como taxa de variação positiva sem dizer que está diminuindo.',
    ],
    examTip: 'Liste toda taxa do problema como uma derivada, como dr/dt = 3 cm/s, e marque com um ponto de interrogação a que você precisa antes de escrever qualquer equação.',
    faqs: [
      {
        q: 'Como monto um problema de taxas relacionadas no AP Calculus AB?',
        a: 'Desenhe ou imagine a situação, dê nome às grandezas que variam e escreva uma equação que as conecte, como x² + y² = 13² para uma escada. Derive os dois lados em relação a t. Depois substitua os valores do momento da pergunta e resolva para a taxa desconhecida.',
      },
      {
        q: 'Como sei se uma partícula está acelerando ou desacelerando?',
        a: 'Ache a velocidade v(t) e a aceleração a(t) no instante dado. Se tiverem o mesmo sinal, a rapidez está aumentando; se tiverem sinais opostos, está diminuindo. O sinal da aceleração sozinho não basta.',
      },
      {
        q: 'Quando posso usar o Teorema do Valor Médio com uma tabela de valores?',
        a: 'A função precisa ser derivável no intervalo, o que também a torna contínua. Se a taxa média de variação entre dois valores da tabela for k, o teorema garante algum instante entre eles em que a derivada vale k. Ele não diz nada sobre intervalos cuja taxa média seja diferente.',
      },
    ],
  },
  'topic:calc-integration-applications': {
    why: 'No AP Calculus AB, uma integral definida raramente é só um número a calcular. Pergunta-se o que ela significa: uma área, um volume, um deslocamento ou a quantidade acumulada a partir de uma taxa, muitas vezes com uma tabela de dados.',
    key: 'A integral de uma taxa em um intervalo dá a variação líquida, então a quantidade no instante T é a quantidade inicial mais a integral da taxa. A área entre curvas é a integral de (superior − inferior), e o método dos discos dá V = π∫ [f(x)]² dx.',
    mistakes: [
      'Esquecer de somar a quantidade inicial quando a pergunta pede a quantidade em um instante posterior, e não a variação.',
      'Integrar a velocidade direto no intervalo quando ela muda de sinal, o que dá o deslocamento e não a distância total.',
      'Tratar os subintervalos de uma tabela como de largura igual em uma soma de Riemann ou dos trapézios quando os instantes não são igualmente espaçados.',
    ],
    examTip: 'Para a distância total, ache primeiro onde a velocidade é zero, depois integre as partes separadamente e some seus valores absolutos.',
    faqs: [
      {
        q: 'Qual é a diferença entre deslocamento e distância total?',
        a: 'O deslocamento é a integral de v(t) e mede a variação líquida de posição, então o movimento para trás cancela o movimento para a frente. A distância total é a integral de |v(t)| e conta cada metro percorrido. Elas só coincidem quando a velocidade não muda de sinal.',
      },
      {
        q: 'Como encontro o volume de um sólido de revolução pelo método dos discos?',
        a: 'Quando uma região sob y = f(x) gira em torno do eixo x, cada fatia é um disco de raio f(x). O volume é π vezes a integral de [f(x)]² no intervalo. Eleve ao quadrado a função inteira, inclusive qualquer constante na frente.',
      },
      {
        q: 'Como uso uma tabela de valores para estimar uma integral?',
        a: 'Multiplique cada valor pela largura do seu subintervalo e some os resultados. Uma soma à esquerda usa o primeiro valor de cada subintervalo, uma soma à direita usa o último, e uma soma dos trapézios faz a média dos dois. Confira bem as larguras, pois muitas vezes são desiguais.',
      },
    ],
  },
  'topic:calc-differential-equations': {
    why: 'As equações diferenciais ligam uma taxa à própria quantidade, que é como o AP Calculus AB modela crescimento, decaimento e resfriamento. Você pode precisar ler um campo de inclinações, achar uma solução particular ou usar a equação diretamente para obter uma inclinação ou uma concavidade em um ponto.',
    key: 'A equação dy/dt = ky se separa em dy/y = k dt, o que dá y = y₀e^(kt). Para achar uma solução particular, integre e depois use a condição inicial para achar a constante.',
    mistakes: [
      'Somar o valor inicial como constante depois de exponenciar, em vez de usá-lo como fator na frente de e^(kt).',
      'Igualar a constante ao valor inicial de y quando a condição inicial é dada em um valor de x diferente de 0.',
      'Tratar y como constante ao achar a segunda derivada a partir de uma equação diferencial, o que elimina o termo com dy/dx.',
    ],
    examTip: 'Quando uma questão pede a concavidade ou a segunda derivada a partir de uma equação diferencial, ache primeiro dy/dx no ponto, porque você vai precisar dele de novo.',
    faqs: [
      {
        q: 'Como resolvo dy/dt = ky no AP Calculus AB?',
        a: 'Separe as variáveis para obter dy/y = k dt e integre os dois lados para obter ln|y| = kt + C. Exponencie para obter y = Ae^(kt), em que A é o valor de y quando t = 0. Um k positivo significa crescimento, e um k negativo significa decaimento.',
      },
      {
        q: 'Como leio um campo de inclinações?',
        a: 'Cada pequeno segmento mostra a inclinação de uma curva solução que passa por aquele ponto. Para achá-la, substitua as coordenadas x e y do ponto na expressão de dy/dx. O segmento é horizontal onde esse valor for zero.',
      },
      {
        q: 'Como encontro k a partir de um tempo de duplicação ou de uma meia-vida?',
        a: 'Se a quantidade dobra a cada D unidades de tempo, então e^(kD) = 2, logo k = (ln 2)/D. Para uma meia-vida D, e^(kD) = 1/2, logo k = −(ln 2)/D. O sinal de k diz se o modelo cresce ou decai.',
      },
    ],
  },
  'topic:al-algebra': {
    why: 'A álgebra é o conjunto de ferramentas de quase todos os outros tópicos de A-Level Maths. Completar o quadrado, o teorema do fator e as inequações quadráticas aparecem sozinhos e dentro de questões mais longas de cálculo e geometria analítica.',
    key: 'x² + bx + c = (x + b/2)² + c − (b/2)², e (x − k) é um fator de f(x) exatamente quando f(k) = 0.',
    mistakes: [
      'Esquecer de subtrair (b/2)² ao completar o quadrado.',
      'Substituir x = −k em vez de x = k quando (x − k) é um fator.',
      'Escolher a região entre as raízes quando a inequação pede a região fora delas, ou o contrário.',
    ],
    examTip: 'Em uma inequação quadrática, esboce a parábola e suas raízes na margem antes de escrever a resposta. O esboço mostra qual região você precisa.',
    faqs: [
      {
        q: 'Como completo o quadrado quando o coeficiente de x² não é 1?',
        a: 'Primeiro coloque o coeficiente em evidência nos termos em x² e x, de modo que 2x² + 12x + 5 vira 2(x² + 6x) + 5. Complete o quadrado dentro dos parênteses e depois multiplique de volta a constante que você subtraiu. Confira expandindo a sua resposta.',
      },
      {
        q: 'Qual é a diferença entre o teorema do fator e o teorema do resto?',
        a: 'O teorema do resto diz que dividir f(x) por (x − a) deixa resto f(a). O teorema do fator é o caso especial em que esse resto é 0, então (x − a) é um fator. Nos dois basta substituir x = a.',
      },
      {
        q: 'Como devo escrever a resposta de uma inequação quadrática?',
        a: 'Região entre as raízes: escreva uma única desigualdade como −2 < x < 5. Região fora delas: escreva duas partes como x < −2 ou x > 5. A notação de conjuntos como {x : x < −2} ∪ {x : x > 5} também é aceita quando a questão a pede.',
      },
    ],
  },
  'topic:al-differentiation': {
    why: 'A derivação dá inclinações, tangentes, normais e pontos estacionários. Essas habilidades sustentam os problemas de otimização e boa parte do cálculo mais adiante no curso.',
    key: 'd/dx(xⁿ) = nxⁿ⁻¹ para qualquer n racional, d/dx(e^(kx)) = ke^(kx), e d/dx(ln(kx)) = 1/x.',
    mistakes: [
      'Escrever √x como x² ou 1/x como x em vez de x^(1/2) e x⁻¹ antes de derivar.',
      'Usar a inclinação da tangente para a normal em vez de −1 dividido por ele.',
      'Confundir a regra da segunda derivada: positiva significa mínimo, negativa significa máximo.',
    ],
    examTip: 'Reescreva toda raiz e toda fração como potência de x antes de derivar. A maioria dos pontos perdidos vem desse primeiro passo, não do cálculo.',
    faqs: [
      {
        q: 'Como encontro a equação da normal a uma curva?',
        a: 'Derive e substitua o valor de x para obter a inclinação m da tangente. A inclinação da normal é −1/m. Use y − y₁ = (−1/m)(x − x₁) com o ponto da curva e depois reorganize na forma que a questão pede.',
      },
      {
        q: 'E se a segunda derivada for zero em um ponto estacionário?',
        a: 'Nesse caso o teste não decide a natureza do ponto. Confira, em vez disso, o sinal de dy/dx logo de cada lado do ponto. Uma mudança de positivo para negativo é um máximo, de negativo para positivo é um mínimo, e sem mudança é um ponto de inflexão.',
      },
      {
        q: 'Por que a derivada de ln(3x) é igual à derivada de ln x?',
        a: 'Pelas leis dos logaritmos, ln(3x) = ln 3 + ln x. A parte ln 3 é constante, então sua derivada é 0. Assim, as duas funções têm derivada 1/x.',
      },
    ],
  },
  'topic:al-integration': {
    why: 'A integração reverte a derivação e encontra áreas sob curvas. As questões muitas vezes a combinam com fatoração, busca de raízes ou uma estimativa numérica como a regra do trapézio.',
    key: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c para n ≠ −1, ∫ 1/x dx = ln|x| + c, e uma área abaixo do eixo x dá uma integral negativa.',
    mistakes: [
      'Multiplicar pela nova potência em vez de dividir por ela.',
      'Deixar de fora a constante de integração e depois não conseguir usar um ponto dado da curva.',
      'Dar um valor negativo como área quando a região está abaixo do eixo x.',
    ],
    examTip: 'Antes de integrar para obter uma área, ache onde a curva cruza o eixo x. Se a região for dividida pelo eixo, integre cada parte separadamente e some os tamanhos.',
    faqs: [
      {
        q: 'Como encontro a equação de uma curva a partir de dy/dx?',
        a: 'Integre dy/dx e inclua + c. Substitua as coordenadas do ponto dado para achar c. Depois escreva a equação completa com esse valor de c.',
      },
      {
        q: 'Quando a regra do trapézio superestima ou subestima?',
        a: 'Se a curva tem concavidade para cima no intervalo, os topos retos dos trapézios ficam acima dela, então a regra superestima. Se a concavidade é para baixo, ela subestima. Usar mais faixas deixa a estimativa mais próxima.',
      },
      {
        q: 'Como integro √x ou 1/√x?',
        a: 'Escreva-as como x^(1/2) e x^(−1/2). Some 1 à potência e divida pela nova potência, obtendo (2/3)x^(3/2) e 2x^(1/2). Dividir por uma fração é o mesmo que multiplicar pelo seu inverso.',
      },
    ],
  },
  'topic:al-exponentials-logs': {
    why: 'Os logaritmos permitem resolver equações em que a incógnita é uma potência. Eles também aparecem no cálculo com e e ln e na modelagem de crescimento e decaimento.',
    key: 'log a + log b = log ab, log a − log b = log(a/b), n log a = log aⁿ, e logₐ b = log b ÷ log a.',
    mistakes: [
      'Tratar log(x + k) como log x + log k.',
      'Dividir os logaritmos na ordem errada ao resolver aˣ = b.',
      'Manter uma raiz negativa de uma equação logarítmica, embora o logaritmo de um número negativo seja indefinido.',
    ],
    examTip: 'Depois de resolver qualquer equação logarítmica, substitua cada resposta de volta nos logaritmos originais. Rejeite todo valor que deixe o interior de um logaritmo igual a zero ou negativo.',
    faqs: [
      {
        q: 'Como resolvo uma equação como 3ˣ = 20?',
        a: 'Aplique logaritmos nos dois lados para obter x log 3 = log 20. Então x = log 20 ÷ log 3. Você pode usar log na base 10 ou ln, desde que use o mesmo em cima e embaixo.',
      },
      {
        q: 'Para que serve a fórmula de mudança de base?',
        a: 'Ela reescreve logₐ b como log b ÷ log a em qualquer base que você escolher. Ajuda com calculadoras e com valores exatos como log₈ 32, em que os dois números são potências de 2. Esse exemplo dá 5/3.',
      },
      {
        q: 'Por que algumas equações logarítmicas viram equações quadráticas?',
        a: 'Combinar logaritmos como log x + log(x + 2) dá log(x(x + 2)). Eliminar o logaritmo deixa uma equação quadrática em x. Resolva-a e confira cada raiz, pois só valem os valores que mantêm todos os logaritmos definidos.',
      },
    ],
  },
  'topic:al-sequences': {
    why: 'Sequências e séries testam se você enxerga a estrutura e usa a fórmula certa. Elas levam a problemas financeiros e de crescimento, e a notação de somatório aparece ao longo do curso.',
    key: 'Para uma série geométrica, uₙ = arⁿ⁻¹ e Sₙ = a(rⁿ − 1)/(r − 1). Uma relação de recorrência uₙ₊₁ = f(uₙ) constrói cada termo a partir do anterior.',
    mistakes: [
      'Usar o termo r = 0 como primeiro termo quando um somatório começa em r = 1.',
      'Esquecer de tirar a raiz ao achar r a partir de dois termos separados por várias posições.',
      'Parar um termo antes ao gerar termos de uma relação de recorrência.',
    ],
    examTip: 'Em um somatório, escreva os dois ou três primeiros termos antes de usar uma fórmula. Isso mostra o primeiro termo, a razão ou a diferença e quantos termos existem.',
    faqs: [
      {
        q: 'Como encontro a razão comum a partir de dois termos de uma sequência geométrica?',
        a: 'Divida o termo posterior pelo anterior. Se estiverem k posições afastados, o resultado é rᵏ, então tire a raiz k-ésima. Com k par há duas raízes reais, então use a condição da questão para escolher.',
      },
      {
        q: 'Quantos termos tem Σ de r = 1 até n?',
        a: 'Tem n termos, de r = 1 até r = n. Se a soma começa em r = 0, são n + 1 termos. Em geral, a quantidade é o valor superior menos o valor inferior mais 1.',
      },
      {
        q: 'O que significa uma relação de recorrência como uₙ₊₁ = 2uₙ + 3?',
        a: 'Cada termo é obtido a partir do anterior: dobre-o e some 3. Você precisa de um valor inicial como u₁ para começar. Calcule os termos um de cada vez e nomeie cada um.',
      },
    ],
  },
  'topic:al-trigonometry': {
    why: 'A trigonometria abrange triângulos que não são retângulos, a medida circular em radianos e as equações trigonométricas. Ela também sustenta o cálculo e a mecânica mais adiante.',
    key: 'a/sin A = b/sin B, a² = b² + c² − 2bc cos A, comprimento do arco = rθ e área do setor = ½r²θ com θ em radianos, e sin²θ + cos²θ = 1.',
    mistakes: [
      'Deixar a calculadora no modo errado de ângulo, graus ou radianos.',
      'Usar as fórmulas de setor rθ e ½r²θ com um ângulo em graus.',
      'Perder a segunda solução de uma equação trigonométrica no intervalo dado.',
    ],
    examTip: 'Confira o modo da calculadora no início de toda questão de trigonometria. Esboce o gráfico do seno ou do cosseno ao longo do intervalo para achar todas as soluções.',
    faqs: [
      {
        q: 'Quando devo usar a lei dos senos e quando a lei dos cossenos?',
        a: 'Use a lei dos cossenos quando conhecer dois lados e o ângulo entre eles, ou os três lados. Use a lei dos senos quando conhecer um lado e seu ângulo oposto, mais outro lado ou ângulo. Nomeie o triângulo primeiro para que as letras combinem.',
      },
      {
        q: 'Por que as fórmulas de comprimento de arco e área de setor precisam de radianos?',
        a: 'As fórmulas rθ e ½r²θ vêm de definir o radiano como o ângulo de um arco igual ao raio. Em graus, você precisaria de θ/360 × 2πr. Converta graus em radianos multiplicando por π/180.',
      },
      {
        q: 'Como resolvo uma equação com sin θ e cos²θ ao mesmo tempo?',
        a: 'Use cos²θ = 1 − sin²θ para escrever tudo em termos de sin θ. Isso dá uma equação quadrática em sin θ que você pode fatorar. Rejeite qualquer valor fora de −1 a 1 e resolva o resto no intervalo.',
      },
    ],
  },
  'topic:al-coordinate-geometry': {
    why: 'A geometria analítica liga a álgebra a retas e círculos. Muitas questões pedem uma equação exata em uma forma determinada, então a precisão com os sinais importa.',
    key: 'Inclinação = (y₂ − y₁)/(x₂ − x₁), inclinações de retas perpendiculares têm produto −1, e a tangente a um círculo é perpendicular ao raio nesse ponto.',
    mistakes: [
      'Escrever a variação de x sobre a variação de y como inclinação.',
      'Usar a inclinação do raio para a tangente em vez da inclinação perpendicular.',
      'Deixar frações em uma resposta que deve ser escrita como ax + by + c = 0 com inteiros.',
    ],
    examTip: 'Quando a questão pede ax + by + c = 0, multiplique tudo por todos os denominadores, junte todos os termos em um lado e confira se os pontos dados satisfazem a sua equação.',
    faqs: [
      {
        q: 'Como encontro a tangente a um círculo em um ponto dado?',
        a: 'Ache o centro e depois a inclinação do raio do centro até o ponto. A inclinação da tangente é −1 dividido por esse valor. Use y − y₁ = m(x − x₁) com o ponto do círculo.',
      },
      {
        q: 'Como encontro o ponto médio e o comprimento de um segmento de reta?',
        a: 'O ponto médio é a média das coordenadas x e a média das coordenadas y. O comprimento vem de Pitágoras: √((x₂ − x₁)² + (y₂ − y₁)²). Deixe o comprimento como radical se não for um número inteiro.',
      },
      {
        q: 'y = mx + c é aceito quando a questão pede ax + by + c = 0?',
        a: 'Não, se a forma for indicada. Reorganize para que todos os termos fiquem de um lado e os coeficientes sejam inteiros. Por exemplo, y = (2/3)x + 1 vira 2x − 3y + 3 = 0.',
      },
    ],
  },
  'topic:al-mechanics': {
    why: 'A mecânica aplica a matemática ao movimento e às forças. A segunda lei de Newton, os gráficos de velocidade por tempo, as polias e os momentos dependem de um diagrama claro e de uma escolha cuidadosa da equação.',
    key: 'Força resultante = massa × aceleração, a distância percorrida é a área sob um gráfico de velocidade por tempo, e um corpo em equilíbrio tem força resultante zero e momento total zero em relação a qualquer ponto.',
    mistakes: [
      'Usar uma única força aplicada em F = ma em vez da força resultante.',
      'Dividir por uma só massa em vez da massa total em partículas ligadas.',
      'Esquecer o peso de uma viga uniforme, que age no ponto médio dela.',
    ],
    examTip: 'Desenhe um diagrama de forças para cada corpo antes de escrever as equações. Marque o sentido do movimento para que cada força receba o sinal certo.',
    faqs: [
      {
        q: 'Como encontro a aceleração de duas partículas ligadas por uma polia?',
        a: 'Escreva F = ma para cada partícula, tomando o sentido do movimento como positivo. A tensão é a mesma nas duas equações, então somá-las a elimina. Resolva para a e substitua de volta se também precisar da tensão.',
      },
      {
        q: 'Em que ponto devo tomar momentos em um problema de viga?',
        a: 'Tome momentos em relação a um ponto onde age uma força desconhecida, em geral um apoio. Essa força então não tem momento e sai da conta. Depois resolva na vertical para achar a outra incógnita.',
      },
      {
        q: 'Que valor de g devo usar?',
        a: 'Use o valor dado na questão. Muitas provas de A-Level indicam g = 9.8 m s⁻². Se você usar um valor arredondado como 10, suas respostas podem não coincidir com o gabarito.',
      },
    ],
  },
  'topic:al-vectors': {
    why: 'Os vetores fazem parte do conteúdo de matemática pura do A-Level Maths e apoiam a mecânica, em que forças e velocidades são vetores. As questões testam módulo, direção, vetores de posição e vetores paralelos, muitas vezes em itens iniciais curtos.',
    key: 'Para a = xi + yj + zk, |a| = √(x² + y² + z²), e AB→ = b − a. Um vetor unitário na direção de a é a ÷ |a|, e vetores paralelos são múltiplos escalares um do outro.',
    mistakes: [
      'Calcular AB→ como a − b em vez de b − a.',
      'Somar as componentes em vez de elevá-las ao quadrado ao achar um módulo.',
      'Usar tan⁻¹ para uma direção e dar o ângulo agudo quando uma componente é negativa.',
    ],
    examTip: 'Esboce o vetor de forma aproximada antes de achar um ângulo. O esboço mostra em que quadrante ele está, e você pode conferir se o seu ângulo faz sentido.',
    faqs: [
      {
        q: 'Como encontro o vetor de A até B?',
        a: 'Subtraia os vetores de posição: AB→ = b − a, ou seja, "fim menos início". O vetor BA→ é então −AB→.',
      },
      {
        q: 'Como mostro que dois vetores são paralelos?',
        a: 'Mostre que um é múltiplo escalar do outro, ou seja, b = λa para algum número λ. Ache λ com um par de componentes e confira se funciona para as demais.',
      },
      {
        q: 'Como encontro o ângulo que um vetor faz com i?',
        a: 'Use cos θ = (componente em i) ÷ módulo. Isso dá um ângulo entre 0° e 180° e trata corretamente as componentes negativas. Confira se a calculadora está em modo de graus.',
      },
    ],
  },
  'topic:al-statistics': {
    why: 'A estatística é uma grande parte do conteúdo aplicado do A-Level Maths. As distribuições binomial e normal e os testes de hipótese são temas frequentes, e seus pontos de método são bem alcançáveis.',
    key: 'Para X ~ B(n, p), P(X = r) = C(n, r) × pʳ × (1 − p)ⁿ⁻ʳ, E(X) = np e Var(X) = np(1 − p). Para X ~ N(μ, σ²), padronize com z = (x − μ)/σ.',
    mistakes: [
      'Deixar de fora C(n, r) ao calcular uma probabilidade binomial.',
      'Usar a variância no lugar do desvio padrão em N(μ, σ²).',
      'Usar P(X = x) em vez da probabilidade de cauda em um teste de hipótese.',
    ],
    examTip: 'Em um teste de hipótese, enuncie H₀ e H₁ em termos de p, dê a probabilidade ou a região crítica e depois escreva a conclusão no contexto da questão.',
    faqs: [
      {
        q: 'Quando posso usar uma distribuição binomial?',
        a: 'Quando há um número fixo de tentativas independentes, cada uma com dois resultados e a mesma probabilidade de sucesso. Se a questão pedir que você critique ou justifique um modelo, cite essas condições no contexto.',
      },
      {
        q: 'Qual é a diferença entre σ e σ² em N(μ, σ²)?',
        a: 'O segundo número em N(μ, σ²) é a variância. Tire a raiz quadrada para obter σ antes de padronizar. Por exemplo, N(50, 16) tem desvio padrão 4.',
      },
      {
        q: 'Como decido se rejeito H₀ em um teste binomial?',
        a: 'Ache a probabilidade de um resultado pelo menos tão extremo quanto o observado, supondo que H₀ seja verdadeira. Se ela for menor ou igual ao nível de significância, rejeite H₀. Caso contrário, não há evidência suficiente para rejeitá-la.',
      },
    ],
  },
  'topic:al-proof': {
    why: 'A demonstração é uma parte nomeada da especificação do A-Level Maths e pode aparecer em qualquer prova de matemática pura. As questões pedem que você demonstre por dedução ou por exaustão, ou refute uma afirmação com um contraexemplo.',
    key: 'Escreva um número par como 2n e um número ímpar como 2n + 1, em que n é um inteiro. Para mostrar que um resultado é múltiplo de k, reorganize-o como k × (um inteiro).',
    mistakes: [
      'Verificar alguns exemplos e chamar isso de demonstração.',
      'Usar a mesma letra para dois números ímpares diferentes, o que só prova o resultado quando eles são iguais.',
      'Esquecer o termo do meio ao expandir um parêntese como (3k + 2)².',
    ],
    examTip: 'Termine toda demonstração com uma frase clara que volte à afirmação, por exemplo "logo a soma é múltiplo de 3".',
    faqs: [
      {
        q: 'O que é um contraexemplo?',
        a: 'Um único caso em que a afirmação é falsa. Um contraexemplo basta para refutar uma afirmação que diz ser verdadeira para todos os valores. Mostre as contas que provam que ela falha.',
      },
      {
        q: 'Quando devo usar a demonstração por exaustão?',
        a: 'Use quando todos os casos se enquadram em poucos tipos, como n = 3k, 3k + 1 e 3k + 2. Você precisa verificar todos os casos e depois concluir que a afirmação vale em todos eles.',
      },
      {
        q: 'Como escrevo números ímpares e pares em uma demonstração?',
        a: 'Use 2m para um número par e 2m + 1 para um número ímpar, em que m é um inteiro. Use letras diferentes, como m e n, quando os dois números não precisam ser iguais.',
      },
    ],
  },
  'topic:al-exponential-modelling': {
    why: 'Os modelos exponenciais ligam exponenciais e logaritmos a dados reais, como crescimento populacional, depreciação e resfriamento. As questões de A-Level pedem que você use um modelo, ache suas constantes com logaritmos e comente se ele é razoável.',
    key: 'Em P = P₀e^(kt), P₀ é o valor quando t = 0, e k é positivo no crescimento e negativo no decaimento. Para achar k ou t, isole o termo exponencial e aplique logaritmos naturais.',
    mistakes: [
      'Aplicar logaritmos antes de o termo exponencial estar isolado.',
      'Esquecer de subtrair a constante em um modelo como θ = 20 + 60e^(−kt) antes de aplicar logaritmos.',
      'Perder o sinal de menos de k em um modelo de decaimento.',
    ],
    examTip: 'Depois de achar t ou k, substitua de volta no modelo para conferir se ele dá o valor da questão.',
    faqs: [
      {
        q: 'Como encontro k a partir de dois valores?',
        a: 'Substitua os valores conhecidos, divida para isolar e^(kt) e aplique logaritmos naturais. Por exemplo, 800 = 500e^(4k) dá e^(4k) = 1.6, então k = (ln 1.6) ÷ 4.',
      },
      {
        q: 'O que significa P₀ em um modelo exponencial?',
        a: 'É o valor quando t = 0, porque e⁰ = 1. As questões costumam chamá-lo de valor inicial, e você pode achá-lo dividindo um valor posterior por e^(kt).',
      },
      {
        q: 'Como encontro uma meia-vida ou um tempo de duplicação?',
        a: 'Iguale o modelo à metade ou ao dobro do valor inicial, e o valor inicial se cancela. Você obtém e^(kt) = 1/2 ou 2, então o tempo é (ln 2) ÷ |k|.',
      },
    ],
  },
};
