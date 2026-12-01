// pt-pt topic overrides (`topic:<topicId>`); each value is a full TopicCopy.
export const PTPT_TOPICS: Record<string, unknown> = {
  // ---- SAT (extra) ----
  'topic:sat-linear-equations': {
    why: 'As equações do 1.º grau estão na base da maior parte do domínio de Álgebra do SAT. Se as resolveres com rapidez e clareza, ganhas tempo para as questões mais difíceis do final de cada módulo.',
    key: 'Faz a mesma operação nos dois membros até x ficar isolado: aplica a propriedade distributiva, junta os termos em x num dos lados e divide pelo coeficiente. Se os termos em x se anularem, a equação ou não tem solução ou tem infinitas.',
    mistakes: [
      'Multiplicar um número pelo primeiro termo do parêntesis, mas não pelo segundo.',
      'Trocar o sinal de um termo ao passá-lo para o outro lado do sinal de igual e voltar a trocá-lo sem querer.',
      'Resolver em ordem a x quando a questão pede uma expressão como 3x + 2.',
    ],
    examTip: 'Antes de resolver, volta a ler o que a questão pede. Se pede uma expressão como 2x − 5, procura uma forma de a obter diretamente, em vez de calcular primeiro x.',
    faqs: [
      {
        q: 'Como sei se uma equação do 1.º grau não tem solução ou tem infinitas soluções?',
        a: 'Simplifica bem os dois membros. Se os coeficientes de x forem diferentes, há exatamente uma solução. Se forem iguais e as constantes também, qualquer x serve; se forem iguais mas as constantes diferirem, não há solução.',
      },
      {
        q: 'Qual é a forma mais rápida de resolver uma equação com frações?',
        a: 'Multiplica todos os termos dos dois membros pelo mínimo múltiplo comum dos denominadores. Assim eliminas as frações de uma só vez e o resto é uma equação do 1.º grau normal.',
      },
      {
        q: 'O que significa resolver em ordem a uma expressão em vez de x?',
        a: 'Algumas questões pedem o valor de algo como 4x + 6. Muitas vezes a equação é um múltiplo dessa expressão, pelo que uma única divisão dá a resposta. Também podes calcular x e substituir, mas demora mais.',
      },
    ],
  },
  'topic:sat-linear-functions': {
    why: 'As retas e as funções afins aparecem em todo o SAT, tanto em álgebra pura como em problemas sobre taxas e custos. Muitas questões testam se sabes passar de dois pontos para uma equação e para uma descrição por palavras.',
    key: 'O declive é a variação de y a dividir pela variação de x e, em y = mx + b, o declive é m e a ordenada na origem é (0, b). Retas paralelas têm o mesmo declive e os declives de retas perpendiculares são simétricos inversos.',
    mistakes: [
      'Dividir a variação de x pela variação de y, o que inverte o declive.',
      'Tomar o declive de ax + by = c como a/b em vez de −a/b.',
      'Calcular f(k) quando a questão dá f(x) = k e pede x.',
    ],
    examTip: 'Quando uma reta vem dada como ax + by = c, escreve-a primeiro como y = mx + b. Demora poucos segundos e torna o declive e a ordenada na origem fáceis de ler.',
    faqs: [
      {
        q: 'Como encontro a ordenada na origem a partir de dois pontos?',
        a: 'Calcula primeiro o declive a partir dos dois pontos. Depois substitui um dos pontos em y = mx + b e resolve em ordem a b. A ordenada na origem é o ponto (0, b).',
      },
      {
        q: 'Qual é o declive de uma reta perpendicular a uma reta dada?',
        a: 'Toma o simétrico do inverso do declive original. Para um declive de 2/3, o declive perpendicular é −3/2. Os dois declives multiplicam-se para dar −1.',
      },
      {
        q: 'O que significa o declive num problema de enunciado?',
        a: 'O declive é a variação da saída por cada aumento de uma unidade na entrada. Num modelo de custos, costuma ser o preço por artigo ou por hora, e a ordenada na origem é o valor inicial fixo.',
      },
    ],
  },
  'topic:sat-systems': {
    why: 'Os sistemas de duas equações do 1.º grau fazem parte habitual da álgebra do SAT. Surgem como equações simples, como problemas sobre bilhetes, moedas ou preços, e como questões sobre quando um sistema não tem solução.',
    key: 'Usa substituição quando uma equação já dá y ou x, e eliminação quando os coeficientes se alinham. Um sistema não tem solução quando as retas têm o mesmo declive mas ordenadas na origem diferentes.',
    mistakes: [
      'Calcular x e dá-lo como resposta quando a questão pede y ou x + y.',
      'Cometer um erro de sinal ao subtrair uma equação a outra.',
      'Montar um problema de enunciado com os preços associados às incógnitas erradas.',
    ],
    examTip: 'Se a questão pede x + y ou x − y, experimenta somar ou subtrair as duas equações antes de resolver em ordem a cada variável. Muitas vezes isso dá a resposta num só passo.',
    faqs: [
      {
        q: 'Devo usar substituição ou eliminação no SAT?',
        a: 'Usa substituição quando uma equação já está resolvida em ordem a uma variável, como y = 3x − 2. Usa eliminação quando os coeficientes são iguais ou fáceis de igualar. Ambos dão a mesma resposta, por isso escolhe o que exigir menos contas.',
      },
      {
        q: 'Como encontro k para que um sistema não tenha solução?',
        a: 'Torna os coeficientes de x e de y proporcionais, para que as retas sejam paralelas. Depois verifica que as constantes não estão na mesma razão; caso contrário, as retas coincidem e há infinitas soluções.',
      },
      {
        q: 'Como monto um problema de bilhetes ou moedas?',
        a: 'Escreve uma equação para o número de artigos e outra para o valor total. Por exemplo, a + s = 120 conta os bilhetes e 12a + 5s = 1090 soma o dinheiro. Depois resolve o sistema.',
      },
    ],
  },
  'topic:sat-quadratics': {
    why: 'As equações do 2.º grau são um dos principais temas não lineares da matemática do SAT. As questões perguntam pelas soluções, pelo vértice, pelo número de soluções reais e pela soma ou produto das raízes, por isso raramente um só método chega.',
    key: 'Para ax² + bx + c = 0, a soma das soluções é −b/a, o produto é c/a, e o discriminante b² − 4ac diz-te quantas soluções reais existem. Na forma de vértice y = a(x − h)² + k, o vértice é (h, k).',
    mistakes: [
      'Ler o vértice de y = (x − 3)² + 5 como (−3, 5) em vez de (3, 5).',
      'Usar −b para a soma das raízes sem dividir por a.',
      'Tratar um discriminante nulo como duas soluções em vez de exatamente uma.',
    ],
    examTip: 'Escolhe a forma que se adequa à questão. A forma fatorizada dá as raízes, a forma de vértice dá o vértice, e a forma geral dá a ordenada na origem e a soma e o produto das raízes.',
    faqs: [
      {
        q: 'Como encontro a soma das soluções sem resolver a equação do 2.º grau?',
        a: 'Escreve a equação como ax² + bx + c = 0. A soma das soluções é −b/a e o produto é c/a. Isto funciona mesmo quando as soluções não são números inteiros.',
      },
      {
        q: 'Como sei quantas soluções reais tem uma equação do 2.º grau?',
        a: 'Calcula o discriminante b² − 4ac. Se for positivo, há duas soluções reais; se for zero, há uma; se for negativo, não há nenhuma.',
      },
      {
        q: 'Como leio o vértice a partir da forma de vértice?',
        a: 'Em y = a(x − h)² + k, o vértice é (h, k). A abcissa tem o sinal oposto ao do número que aparece dentro do parêntesis, pelo que y = (x + 4)² − 1 tem o vértice em (−4, −1).',
      },
    ],
  },
  'topic:sat-percentages': {
    why: 'As questões de percentagens surgem no domínio de Resolução de Problemas e Análise de Dados, muitas vezes em situações reais como preços, impostos e inquéritos. Exigem atenção ao valor sobre o qual incide a percentagem.',
    key: 'Uma variação percentual multiplica por (1 + r) num aumento ou por (1 − r) numa diminuição. A variação percentual é (novo − antigo) ÷ antigo e, para desfazer uma variação, divide-se pelo multiplicador.',
    mistakes: [
      'Encontrar o preço original somando a percentagem de desconto ao preço com desconto.',
      'Dividir pelo valor novo em vez do valor original ao calcular uma variação percentual.',
      'Somar duas variações percentuais sucessivas em vez de multiplicar os respetivos fatores.',
    ],
    examTip: 'Transforma cada variação percentual num multiplicador, como 0.85 para 15% de desconto ou 1.06 para 6% de imposto. Assim o problema fica reduzido a uma multiplicação ou a uma divisão.',
    faqs: [
      {
        q: 'Como encontro o preço original depois de um desconto?',
        a: 'Divide o preço com desconto pelo multiplicador. Depois de um desconto de 20%, o preço com desconto é 0.8 vezes o original, pelo que o original é o preço com desconto a dividir por 0.8.',
      },
      {
        q: 'Como calculo o aumento percentual entre dois números?',
        a: 'Subtrai o valor antigo ao valor novo e divide pelo valor antigo. Multiplica por 100 para escreveres o resultado em percentagem.',
      },
      {
        q: 'O que significa “uma percentagem de uma percentagem”?',
        a: 'Significa aplicar uma percentagem a um grupo mais pequeno. Por exemplo, 25% de 40% de 600 é 0.25 × 0.4 × 600 = 60. A segunda percentagem incide sobre o grupo, não sobre o total original.',
      },
    ],
  },
  'topic:sat-exponentials': {
    why: 'Os modelos exponenciais aparecem no SAT em situações de crescimento e decaimento, como populações, investimentos e níveis de medicamentos. É preciso saber ler o modelo e também distinguir a variação exponencial da linear.',
    key: 'Em f(t) = a·bᵗ, a é o valor inicial e b é o fator por cada período de tempo. Se b = 1 + r, a quantidade cresce r por período, e se b = 1 − r diminui r.',
    mistakes: [
      'Ler um fator de crescimento de 1.06 como um crescimento de 106% em vez de 6%.',
      'Multiplicar por 2 vezes o número de duplicações em vez de elevar 2 a esse número.',
      'Usar o tempo total como expoente em vez do número de períodos de duplicação ou de redução a metade.',
    ],
    examTip: 'Começa por calcular o número de períodos, por exemplo o tempo total a dividir pelo tempo de meia-vida. Depois escreve a resposta como valor inicial vezes o fator elevado a esse número.',
    faqs: [
      {
        q: 'Como encontro a taxa de crescimento a partir de uma função exponencial?',
        a: 'Olha para a base b em a·bᵗ. Subtrai 1 a b e escreve o resultado em percentagem: uma base de 1.08 significa 8% de crescimento por período. Uma base de 0.92 significa uma diminuição de 8% por período.',
      },
      {
        q: 'Como resolvo um problema de meia-vida?',
        a: 'Divide o tempo total pela meia-vida para obteres o número de vezes que a quantidade se reduz a metade. Depois multiplica a quantidade inicial por 1/2 esse número de vezes.',
      },
      {
        q: 'Em que difere o juro composto do juro simples?',
        a: 'O juro simples soma todos os anos o mesmo valor, calculado sobre o depósito inicial. O juro composto multiplica o saldo pelo mesmo fator todos os anos, pelo que os juros também rendem juros.',
      },
    ],
  },
  'topic:sat-circles': {
    why: 'As questões de círculos no SAT abrangem o comprimento de arco, a área do setor circular, o perímetro e a equação da circunferência no plano xy. Muitas reduzem-se a uma proporção ou a completar um quadrado.',
    key: 'O perímetro é 2πr e a área é πr². Um arco ou setor é a fração (ângulo ÷ 360°) do círculo completo, e (x − h)² + (y − k)² = r² é uma circunferência de centro (h, k) e raio r.',
    mistakes: [
      'Usar o diâmetro como raio na fórmula da área.',
      'Dar r² como raio ao ler a equação de uma circunferência.',
      'Ler o centro de (x + 3)² + (y − 2)² = 25 como (3, −2) em vez de (−3, 2).',
    ],
    examTip: 'Para arcos e setores, escreve primeiro a fração do círculo. Multiplica essa fração pelo perímetro para um arco, ou pela área para um setor.',
    faqs: [
      {
        q: 'Como encontro o raio a partir de uma equação de circunferência que não está na forma reduzida?',
        a: 'Agrupa os termos em x e os termos em y e completa o quadrado em cada grupo. Passa as constantes para o segundo membro: esse valor é r². Extrai a raiz quadrada para obteres o raio.',
      },
      {
        q: 'Qual é a fórmula do comprimento de arco?',
        a: 'O comprimento de arco é (ângulo ao centro ÷ 360°) × 2πr. Se o ângulo estiver em radianos, o comprimento de arco é simplesmente o raio vezes o ângulo.',
      },
      {
        q: 'Como verifico se um ponto pertence a uma circunferência?',
        a: 'Substitui o ponto na equação da circunferência. Se o primeiro membro der r², o ponto está na circunferência. Se for menor, o ponto está no interior; se for maior, está no exterior.',
      },
    ],
  },
  'topic:sat-geometry': {
    why: 'Os triângulos retângulos aparecem por toda a geometria e trigonometria do SAT. Conhecer o teorema de Pitágoras, os ternos mais comuns e os dois triângulos retângulos especiais poupa muitos cálculos.',
    key: 'Num triângulo retângulo, a² + b² = c². Um triângulo de 45°, 45°, 90° tem lados na razão 1 : 1 : √2, e um triângulo de 30°, 60°, 90° tem lados na razão 1 : √3 : 2.',
    mistakes: [
      'Somar os comprimentos dos lados em vez dos seus quadrados.',
      'Trocar os catetos num triângulo de 30°, 60°, 90°, colocando o √3 no lado oposto a 30°.',
      'Dividir a hipotenusa de um triângulo de 45°, 45°, 90° por 2 em vez de por √2.',
    ],
    examTip: 'Aprende os ternos 3-4-5, 5-12-13, 8-15-17 e 7-24-25, e os seus múltiplos. Quando dois lados coincidirem com um destes, podes escrever logo o terceiro.',
    faqs: [
      {
        q: 'Quais são as razões entre os lados dos triângulos retângulos especiais?',
        a: 'Um triângulo de 45°, 45°, 90° tem catetos iguais e uma hipotenusa igual a um cateto vezes √2. Um triângulo de 30°, 60°, 90° tem a hipotenusa igual ao dobro do cateto menor, e o cateto maior é o cateto menor vezes √3.',
      },
      {
        q: 'Como encontro a distância entre dois pontos?',
        a: 'Calcula a variação horizontal e a variação vertical entre os pontos. Usa-as como catetos de um triângulo retângulo e aplica o teorema de Pitágoras.',
      },
      {
        q: 'Como se usam triângulos semelhantes em questões de triângulos retângulos?',
        a: 'Triângulos semelhantes têm ângulos iguais, pelo que os lados correspondentes partilham a mesma razão de semelhança. Calcula essa razão a partir de um par de lados e multiplica para obteres o lado em falta.',
      },
    ],
  },
  'topic:sat-statistics': {
    why: 'As questões sobre a média no SAT vão muitas vezes além de somar e dividir. Perguntam o que acontece quando se retira ou acrescenta um valor, como se combinam dois grupos ou como muda a média quando todos os valores mudam.',
    key: 'A média é o total dividido pelo número de valores, logo o total é a média vezes o número de valores. A maioria das questões sobre médias fica mais fácil se trabalhares com totais em vez de médias.',
    mistakes: [
      'Fazer a média das médias de dois grupos de tamanhos diferentes em vez de usar uma média ponderada.',
      'Manter o número de valores antigo depois de retirar um valor do conjunto de dados.',
      'Pensar que somar uma constante a todos os valores deixa a média inalterada.',
    ],
    examTip: 'Converte primeiro cada média da questão num total. Soma ou subtrai os totais e só no fim divide pelo novo número de valores.',
    faqs: [
      {
        q: 'Como encontro a média combinada de dois grupos?',
        a: 'Multiplica a média de cada grupo pelo respetivo tamanho para obteres os totais. Soma os totais e divide pelo número total de elementos. A média combinada fica mais próxima da média do grupo maior.',
      },
      {
        q: 'O que acontece à média se somar o mesmo número a todos os valores?',
        a: 'A média aumenta esse mesmo número. Se multiplicares todos os valores por um número, a média também fica multiplicada por esse número.',
      },
      {
        q: 'Como encontro rapidamente a média de inteiros consecutivos?',
        a: 'Para números igualmente espaçados, a média é igual ao valor central, que é também a média do primeiro e do último valor. Com um número ímpar de valores, é o que está exatamente ao meio.',
      },
    ],
  },
  // ---- SAT (new) ----
  'topic:sat-ratios': {
    why: 'As razões e taxas surgem em muitos problemas de enunciado do SAT, desde receitas e mapas até velocidades e conversões de unidades. Montá-los com clareza poupa tempo em questões que parecem longas mas só precisam de uma proporção.',
    key: 'Escreve as duas grandezas como uma fração, mantém as unidades pela mesma ordem nos dois lados e multiplica em cruz ou ajusta a escala. A velocidade média é a distância total a dividir pelo tempo total.',
    mistakes: [
      'Inverter um dos lados de uma proporção, de modo que as unidades deixam de coincidir.',
      'Fazer a média de duas velocidades em vez de dividir a distância total pelo tempo total.',
      'Converter apenas parte de uma taxa, por exemplo de horas para minutos mas não de minutos para segundos.',
    ],
    examTip: 'Escreve as unidades junto de cada número numa conversão e confirma que as unidades que não queres se cancelam antes de calcular.',
    faqs: [
      {
        q: 'Como monto uma proporção no SAT?',
        a: 'Coloca as grandezas correspondentes na mesma posição nos dois lados, por exemplo chávenas sobre queques igual a chávenas sobre queques. Depois multiplica em cruz e resolve. Se as unidades estiverem por ordem diferente em cada lado, a resposta fica errada.',
      },
      {
        q: 'Porque é que a velocidade média não é a média das duas velocidades?',
        a: 'Numa viagem passa-se normalmente tempo diferente a cada velocidade, pelo que as velocidades não pesam o mesmo. Calcula a distância total e o tempo total e divide. A média simples só funciona quando os tempos são iguais.',
      },
      {
        q: 'Como trato uma razão como 3 para 5 quando conheço o total?',
        a: 'Soma as partes para obteres o número de partes iguais, aqui 8. Divide o total por 8 para encontrares uma parte e multiplica por 3 ou por 5. Assim obténs cada grupo e qualquer diferença entre eles.',
      },
    ],
  },
  'topic:sat-probability': {
    why: 'As questões de probabilidade do SAT consistem geralmente em contar com cuidado, muitas vezes a partir de uma tabela de dupla entrada. O difícil é escolher o denominador certo, não a aritmética.',
    key: 'A probabilidade é o número de casos favoráveis a dividir pelo número de casos possíveis. Numa probabilidade condicionada, é a condição que define o denominador e, para acontecimentos independentes, multiplica-se.',
    mistakes: [
      'Dividir pelo total geral de uma tabela quando a questão te restringe a uma linha ou coluna.',
      'Somar probabilidades de acontecimentos independentes quando deves multiplicá-las.',
      'Esquecer que a probabilidade de acontecer pelo menos um acontecimento é 1 menos a probabilidade de não acontecer nenhum.',
    ],
    examTip: 'Sublinha as palavras a seguir a “dado que” ou “dos” na questão, porque esse grupo é o teu denominador.',
    faqs: [
      {
        q: 'Como encontro uma probabilidade condicionada a partir de uma tabela de dupla entrada?',
        a: 'Encontra a linha ou coluna indicada na condição e usa o seu total como denominador. O numerador é a célula onde essa linha ou coluna se cruza com o resultado pretendido. Ignora o resto da tabela.',
      },
      {
        q: 'Quando multiplico probabilidades?',
        a: 'Multiplica quando queres que dois acontecimentos independentes ocorram ambos, como duas extrações com reposição. Se o primeiro elemento não for devolvido, a segunda probabilidade muda, por isso ajusta as contagens antes de multiplicar.',
      },
      {
        q: 'Qual é a forma mais rápida de calcular a probabilidade de algo não acontecer?',
        a: 'Subtrai a 1 a probabilidade de acontecer. Com contagens, também podes somar os casos que não são o indicado e dividir pelo total. Ambos os métodos dão a mesma fração.',
      },
    ],
  },
  'topic:sat-inequalities': {
    why: 'As inequações surgem no SAT como álgebra simples e como problemas de orçamento ou de horas mínimas. Muitas questões pedem também o maior ou o menor número inteiro, o que acrescenta um passo de arredondamento.',
    key: 'Resolve uma inequação como uma equação, mas inverte o sinal sempre que multiplicares ou dividires por um número negativo. Nos problemas de enunciado, arredonda no sentido que a situação permite.',
    mistakes: [
      'Dividir por um número negativo e manter o mesmo sinal de desigualdade.',
      'Arredondar por excesso uma resposta de orçamento, o que gasta mais dinheiro do que o disponível.',
      'Testar um ponto apenas numa das inequações de um sistema.',
    ],
    examTip: 'Depois de resolver, substitui por um número fácil do intervalo da resposta para confirmares que o sentido do sinal está certo.',
    faqs: [
      {
        q: 'Quando inverto o sinal da desigualdade?',
        a: 'Inverte-o quando multiplicas ou divides os dois membros por um número negativo. Somar ou subtrair nunca muda o sentido. Numa inequação composta, inverte os dois sinais ao mesmo tempo.',
      },
      {
        q: 'Como encontro o maior inteiro que satisfaz uma inequação?',
        a: 'Resolve primeiro em ordem a x e depois olha para o valor-fronteira. Se x tiver de ser menor do que um valor não inteiro, arredonda por defeito. Se a fronteira for um inteiro e a desigualdade for estrita, a própria fronteira não conta.',
      },
      {
        q: 'Como verifico qual dos pontos satisfaz um sistema de inequações?',
        a: 'Substitui os valores de x e y de cada ponto em todas as inequações. Um ponto só é solução se todas as inequações forem verdadeiras. Uma única falha elimina-o.',
      },
    ],
  },
  'topic:sat-area-volume': {
    why: 'A folha de fórmulas do SAT lista as principais fórmulas de área e volume, mas as questões testam se as aplicas corretamente a figuras compostas, diâmetros e figuras ampliadas ou reduzidas. As respostas ficam muitas vezes em função de π.',
    key: 'Divide uma figura composta em partes simples e soma ou subtrai as respetivas áreas. Se todos os comprimentos forem multiplicados por k, a área fica multiplicada por k² e o volume por k³.',
    mistakes: [
      'Usar o diâmetro em vez do raio em πr² ou πr²h.',
      'Esquecer o 1/3 no volume de um cone ou o 4/3 no volume de uma esfera.',
      'Multiplicar uma área ou um volume pelo fator de escala k em vez de k² ou k³.',
    ],
    examTip: 'Escreve o raio antes de usares qualquer fórmula de círculo, cilindro, cone ou esfera, sobretudo quando a questão dá o diâmetro.',
    faqs: [
      {
        q: 'Preciso de decorar as fórmulas de área e volume para o SAT?',
        a: 'O teste fornece uma folha de fórmulas com as mais comuns, incluindo o volume do cilindro, do cone e da esfera. Conhecê-las já poupa tempo. A competência principal é escolher a fórmula certa e o raio ou a altura certos.',
      },
      {
        q: 'Como é que mudar a escala de uma figura altera a área e o volume?',
        a: 'Se todos os comprimentos forem multiplicados por k, a área fica multiplicada por k ao quadrado e o volume por k ao cubo. Por exemplo, duplicar os comprimentos torna a área 4 vezes maior e o volume 8 vezes maior.',
      },
      {
        q: 'Como encontro a área de uma figura composta?',
        a: 'Divide-a em retângulos, triângulos e partes de círculos. Calcula cada área e soma-as, ou subtrai uma parte que foi retirada. Mantém os termos com π separados para a resposta ficar exata.',
      },
    ],
  },
  'topic:sat-trigonometry': {
    why: 'A trigonometria do SAT é sobretudo trabalho com triângulos retângulos: seno, cosseno e tangente como razões entre lados, a relação entre ângulos complementares e a medida em radianos. Os números são normalmente ternos pitagóricos, por isso esperam-se frações exatas.',
    key: 'Para o ângulo A, sin A é o cateto oposto sobre a hipotenusa, cos A é o cateto adjacente sobre a hipotenusa e tan A é o oposto sobre o adjacente. sin x° = cos(90° − x°), e 180° equivalem a π radianos.',
    mistakes: [
      'Ler os lados oposto e adjacente a partir do ângulo errado.',
      'Igualar ângulos complementares em vez de os somar para dar 90°.',
      'Usar 360° em vez de 180° para π na conversão entre graus e radianos.',
    ],
    examTip: 'Identifica os lados como oposto, adjacente e hipotenusa a partir do ângulo da questão antes de escreveres qualquer razão.',
    faqs: [
      {
        q: 'O que significa sin x = cos(90° − x) no SAT?',
        a: 'Os dois ângulos agudos de um triângulo retângulo somam 90° e o lado oposto a um ângulo é adjacente ao outro. Assim, o seno de um ângulo agudo é igual ao cosseno do outro. Se sin a° = cos b° para ângulos agudos, então a + b = 90.',
      },
      {
        q: 'Como converto graus em radianos?',
        a: 'Multiplica a medida em graus por π/180. Para passar de radianos a graus, multiplica por 180/π. Por exemplo, 60° são π/3 radianos.',
      },
      {
        q: 'Como encontro um lado em falta quando conheço uma razão trigonométrica?',
        a: 'A razão dá-te a forma do triângulo, como sin A = 5/13. Usa o lado dado para encontrar o fator de escala e depois calcula o terceiro lado com o teorema de Pitágoras ou com um terno conhecido. Multiplica cada lado básico pelo mesmo fator de escala.',
      },
    ],
  },
  'topic:sat-nonlinear-functions': {
    why: 'As questões sobre funções não lineares no SAT abrangem composição, valor absoluto, zeros de polinómios, transformações e modelos exponenciais. Exigem uma leitura cuidadosa da notação de funções.',
    key: 'Calcula as composições de dentro para fora. Os zeros obtêm-se igualando cada fator a 0, e f(x + a) + b desloca o gráfico a unidades para a esquerda e b unidades para cima.',
    mistakes: [
      'Calcular g(f(x)) quando a questão pede f(g(x)).',
      'Ler um fator x + 3 como um zero em 3 em vez de −3.',
      'Deslocar um gráfico para a direita em f(x + a) quando na realidade se desloca para a esquerda.',
    ],
    examTip: 'Numa composição, escreve primeiro o valor interior numa linha própria e só depois o substituis na função exterior.',
    faqs: [
      {
        q: 'Como calculo f(g(x)) no SAT?',
        a: 'Começa pela função interior. Calcula g do número dado e usa esse resultado como entrada de f. Fazê-lo pela ordem inversa costuma dar uma resposta diferente.',
      },
      {
        q: 'Como resolvo uma equação com valor absoluto?',
        a: 'Primeiro isola o valor absoluto num dos lados. Depois separa em duas equações, uma igual ao valor positivo e outra ao valor negativo. Um valor absoluto igual a um número negativo não tem solução.',
      },
      {
        q: 'Como alteram as translações o vértice de uma parábola?',
        a: 'Se f tem vértice (h, k), então f(x + a) + b tem vértice (h − a, k + b). Uma alteração dentro do parêntesis desloca o gráfico em sentido oposto na horizontal. Uma alteração fora desloca-o no mesmo sentido na vertical.',
      },
    ],
  },
  'topic:sat-data': {
    why: 'As questões de dados no SAT pedem-te que leias listas, tabelas de frequências e tabelas de dupla entrada e que compares medidas como a média, a mediana e a amplitude. Testam mais a leitura cuidadosa do que o cálculo extenso.',
    key: 'Ordena os dados antes de encontrares a mediana e usa as frequências para contar os valores repetidos. Um valor atípico puxa muito mais a média do que a mediana.',
    mistakes: [
      'Encontrar o meio de uma lista que não está ordenada.',
      'Tomar a mediana das frequências em vez dos valores dos dados.',
      'Usar o total geral de uma tabela quando a questão se refere a um só grupo.',
    ],
    examTip: 'Com uma tabela de frequências, escreve as frequências acumuladas ao lado das frequências para veres que valor ocupa a posição central.',
    faqs: [
      {
        q: 'Como encontro a mediana a partir de uma tabela de frequências?',
        a: 'Soma as frequências para obteres o número de dados. Encontra a posição central e usa as frequências acumuladas para ver que valor atinge essa posição. Se o número de dados for par, faz a média dos dois valores centrais.',
      },
      {
        q: 'Como afeta um valor atípico a média e a mediana?',
        a: 'Um valor muito grande ou muito pequeno altera bastante a média porque faz parte da soma. A mediana depende apenas da posição central, por isso muda pouco ou nada. Por isso a mediana é muitas vezes um melhor resumo para dados assimétricos.',
      },
      {
        q: 'Como encontro uma percentagem a partir de uma tabela de dupla entrada?',
        a: 'Decide a que grupo a questão se refere e usa o seu total como o todo. Divide a célula correspondente por esse total e multiplica por 100. Usar o total da linha ou da coluna errada é o erro mais comum.',
      },
    ],
  },
  // ---- AP Calculus AB (extra) ----
  'topic:calc-limits': {
    why: 'Os limites são a base do AP Calculus AB: a continuidade, a derivada e o integral definido definem-se com eles. As questões testam limites calculados por via algébrica, a partir de definições por ramos e no infinito.',
    key: 'Um limite é o valor de que f(x) se aproxima, que não tem de ser igual a f(a). Para funções racionais no infinito, compara os graus, e lembra-te de que lim (x → 0) sin x / x = 1.',
    mistakes: [
      'Ficar em 0/0 e dizer que o limite não existe, quando uma fatorização ou um limite notável resolveria o problema.',
      'Dividir os termos constantes em vez dos coeficientes dos termos de maior grau num limite no infinito.',
      'Tratar um limite lateral como bilateral, ou esquecer que um limite bilateral exige que os dois lados coincidam.',
    ],
    examTip: 'Experimenta primeiro a substituição direta. Em geral um número é a resposta, 0/0 significa simplificar, e um número não nulo a dividir por 0 significa verificar o sinal de cada lado.',
    faqs: [
      {
        q: 'Como encontro o limite no infinito de uma função racional?',
        a: 'Compara os graus do numerador e do denominador. Se forem iguais, o limite é a razão dos coeficientes dos termos de maior grau. Se o denominador tiver grau superior, o limite é 0, e se o numerador tiver grau superior, a função cresce sem limite.',
      },
      {
        q: 'O que significa uma função ser contínua num ponto?',
        a: 'f(a) tem de existir, o limite quando x tende para a tem de existir, e os dois têm de ser iguais. Numa função definida por ramos, isto significa que os dois ramos dão o mesmo valor no ponto de junção.',
      },
      {
        q: 'Quando uso lim sin x / x = 1?',
        a: 'Usa-o quando a substituição direta dá 0/0 e a expressão contém sin(kx) ou tan(kx) a dividir por um termo linear. Reescreve de modo que o ângulo dentro do seno coincida com o denominador e multiplica depois pela razão constante que sobra.',
      },
    ],
  },
  'topic:calc-derivatives': {
    why: 'As derivadas aparecem em todo o exame de AP Calculus AB, tanto nas questões de escolha múltipla como nas de resposta aberta. Usar as regras com rapidez e rigor deixa mais tempo para as questões de aplicação, mais difíceis.',
    key: 'Conhece as regras da potência, do produto, do quociente e da função composta, e as derivadas de sin x, cos x, eˣ e ln x. O limite de [f(a + h) − f(a)] / h quando h → 0 é f′(a).',
    mistakes: [
      'Multiplicar as derivadas de dois fatores em vez de usar a regra do produto.',
      'Inverter a ordem no numerador da regra do quociente, o que troca o sinal da resposta.',
      'Esquecer-se de multiplicar pela derivada da função interior ao usar a regra da cadeia.',
    ],
    examTip: 'Quando uma questão mostra um limite com h, verifica se é uma derivada disfarçada antes de fazeres qualquer álgebra.',
    faqs: [
      {
        q: 'Quando devo usar a regra do quociente em vez de reescrever?',
        a: 'Usa-a quando o denominador contém x e não se pode separar em potências simples. Se o denominador for um único termo como x², muitas vezes é mais rápido reescrever com expoentes negativos e usar a regra da potência.',
      },
      {
        q: 'Qual é a derivada de ln(kx)?',
        a: 'É 1/x para qualquer constante positiva k. A regra da cadeia dá k/(kx), e o k simplifica-se. Também se vê porque ln(kx) = ln k + ln x.',
      },
      {
        q: 'Como reconheço a definição de derivada por limite?',
        a: 'Procura [f(a + h) − f(a)] / h quando h → 0, ou [f(x) − f(a)] / (x − a) quando x → a. Identifica a função f e o ponto a, e o limite é igual a f′(a).',
      },
    ],
  },
  'topic:calc-applications': {
    why: 'As aplicações das derivadas ligam as regras aos gráficos e a situações reais. As questões do AP Calculus AB pedem retas tangentes, extremos, intervalos de monotonia e concavidade, e esperam respostas justificadas com o sinal de f′ ou f″.',
    key: 'f′ mostra onde f cresce, decresce e muda de sentido; f″ mostra a concavidade e os pontos de inflexão. Num intervalo fechado, os extremos absolutos ocorrem em pontos críticos ou nas extremidades.',
    mistakes: [
      'Esquecer-se de verificar as extremidades ao procurar um máximo ou mínimo absoluto num intervalo fechado.',
      'Igualar f′(x) = 0 para encontrar um ponto de inflexão em vez de f″(x) = 0.',
      'Dar o valor de x quando a questão pede o valor máximo de f.',
    ],
    examTip: 'Esboça um quadro de sinais rápido de f′ ou f″ antes de responder. Mostra de relance os intervalos de crescimento, os extremos e a concavidade, e é o tipo de justificação que as respostas abertas exigem.',
    faqs: [
      {
        q: 'Como encontro o máximo absoluto num intervalo fechado?',
        a: 'Encontra os pontos críticos dentro do intervalo, onde f′ é zero ou não existe. Calcula f nesses pontos e nas duas extremidades e escolhe o maior valor. Este processo chama-se muitas vezes Teste dos Candidatos.',
      },
      {
        q: 'O que é a aproximação pela reta tangente?',
        a: 'Perto de x = a, f(x) ≈ f(a) + f′(a)(x − a). Usa a reta tangente no lugar da curva, pelo que funciona melhor para x próximo de a.',
      },
      {
        q: 'Como justifico um ponto de inflexão?',
        a: 'Mostra que f″ muda de sinal nesse valor de x. f″ = 0 por si só não chega, porque f″ pode anular-se sem mudar de sinal.',
      },
    ],
  },
  'topic:calc-integrals': {
    why: 'A integração é a segunda metade do AP Calculus AB e está ligada ao Teorema Fundamental do Cálculo. As questões testam primitivas, integrais definidos, substituição por u e propriedades do integral dadas apenas por números.',
    key: 'Uma primitiva inverte a derivação, e o integral de f de a a b é F(b) − F(a). Integrais em intervalos adjacentes somam-se, trocar os limites muda o sinal e os fatores constantes saem do integral.',
    mistakes: [
      'Aumentar o expoente ao integrar mas esquecer-se de dividir pelo novo expoente.',
      'Manter os limites originais em x depois de uma substituição por u.',
      'Errar o sinal em ∫ sin x dx, que é −cos x + C.',
    ],
    examTip: 'Verifica um integral indefinido derivando a tua resposta. Se obtiveres a função integranda, está certo.',
    faqs: [
      {
        q: 'Quando devo usar a substituição por u?',
        a: 'Usa-a quando a função integranda contém uma função e, a menos de uma constante, a sua derivada, como x(x² + 1)³. Faz u igual à função interior. Num integral definido, muda os limites para valores de u ou volta a x antes de substituir.',
      },
      {
        q: 'Como uso as propriedades do integral quando f não é dada?',
        a: 'Separa ou junta intervalos: o integral de a a c é igual ao integral de a a b mais o integral de b a c. As constantes saem do integral e trocar os limites muda o sinal.',
      },
      {
        q: 'Preciso de + C em todos os integrais indefinidos?',
        a: 'Sim. Um integral indefinido é uma família de funções que diferem por uma constante. Num integral definido a constante cancela-se, por isso aí podes omiti-la.',
      },
    ],
  },
  // ---- AP Calculus AB (new) ----
  'topic:calc-implicit': {
    why: 'As questões do AP Calculus AB escondem muitas vezes a regra da cadeia dentro de outra coisa: uma curva que não está resolvida em ordem a y, uma função inversa ou uma função composta dada apenas por alguns valores. Se souberes aplicar a regra da cadeia nestas três formas, toda uma família de questões de derivadas passa a ser rotina.',
    key: 'Deriva os dois membros em ordem a x e acrescenta dy/dx sempre que derivares um termo em y, de modo que y² passa a 2y·dy/dx. Para funções compostas, h′(x) = f′(g(x))·g′(x) e, para uma inversa g de f, g′(b) = 1/f′(a), onde f(a) = b.',
    mistakes: [
      'Escrever a derivada de y² como 2y e esquecer o fator dy/dx.',
      'Derivar um produto como xy apenas como x·dy/dx e perder o termo em y da regra do produto.',
      'Calcular a derivada exterior em x em vez de em g(x), por exemplo usar f′(1) quando a regra da cadeia precisa de f′(g(1)).',
    ],
    examTip: 'Antes de derivares uma função composta a partir de uma lista de valores, escreve primeiro o valor interior, como g(1) = 2, e só depois procura a derivada exterior nesse número.',
    faqs: [
      {
        q: 'Quando preciso de derivação implícita no exame de AP Calculus AB?',
        a: 'Usa-a quando a equação mistura x e y e é difícil ou impossível resolvê-la em ordem a y, como x² + xy + y² = 7. Deriva cada termo em ordem a x e depois resolve o resultado em ordem a dy/dx. Em seguida podes substituir o ponto dado.',
      },
      {
        q: 'Como encontro a derivada de uma função inversa num ponto?',
        a: 'Se g é a inversa de f e queres g′(b), encontra primeiro a entrada a tal que f(a) = b. Depois g′(b) = 1/f′(a). O engano mais comum é calcular f′ em b em vez de em a.',
      },
      {
        q: 'Como encontro uma segunda derivada por via implícita?',
        a: 'Deriva outra vez a tua expressão de dy/dx, tratando y como função de x, de modo que cada termo em y ganha mais um dy/dx. Depois substitui de novo a expressão de dy/dx. Para uma circunferência x² + y² = r², isto dá d²y/dx² = −r²/y³.',
      },
    ],
  },
  'topic:calc-contextual': {
    why: 'As questões de taxas relacionadas e de movimento testam se consegues traduzir uma situação numa equação e ler uma derivada como uma taxa com unidades. Aparecem nas secções de escolha múltipla e de resposta aberta do AP Calculus AB, muitas vezes com uma tabela ou uma pequena história.',
    key: 'Escreve uma equação que relacione as grandezas, deriva-a em ordem ao tempo e só depois substitui os valores no instante que te interessa. No movimento, v(t) = x′(t) e a(t) = v′(t), e a rapidez aumenta quando v e a têm o mesmo sinal.',
    mistakes: [
      'Substituir os valores fixos, como o raio nesse instante, antes de derivar, o que transforma uma grandeza variável numa constante.',
      'Concluir que uma partícula está a acelerar só porque a aceleração é positiva, sem verificar o sinal da velocidade.',
      'Omitir as unidades ou o sentido, por exemplo dar uma altura em queda como taxa de variação positiva sem dizer que está a diminuir.',
    ],
    examTip: 'Lista cada taxa do problema como uma derivada, por exemplo dr/dt = 3 cm/s, e marca com um ponto de interrogação a que precisas antes de escreveres qualquer equação.',
    faqs: [
      {
        q: 'Como monto um problema de taxas relacionadas no AP Calculus AB?',
        a: 'Desenha ou imagina a situação, dá nome às grandezas variáveis e escreve uma equação que as ligue, como x² + y² = 13² para uma escada. Deriva os dois membros em ordem a t. Depois substitui os valores no momento indicado na questão e resolve em ordem à taxa desconhecida.',
      },
      {
        q: 'Como sei se uma partícula está a acelerar ou a abrandar?',
        a: 'Calcula a velocidade v(t) e a aceleração a(t) no instante dado. Se tiverem o mesmo sinal, a rapidez está a aumentar; se tiverem sinais opostos, está a diminuir. O sinal da aceleração, por si só, não chega.',
      },
      {
        q: 'Quando posso usar o Teorema do Valor Médio com uma tabela de valores?',
        a: 'A função tem de ser diferenciável no intervalo, o que a torna também contínua. Se a taxa de variação média entre dois valores da tabela for k, o teorema garante que existe um instante entre eles em que a derivada é igual a k. Não diz nada sobre intervalos cuja taxa média seja diferente.',
      },
    ],
  },
  'topic:calc-integration-applications': {
    why: 'No AP Calculus AB, um integral definido raramente é apenas um número a calcular. Pergunta-se o que significa: uma área, um volume, um deslocamento ou a quantidade acumulada a partir de uma taxa, muitas vezes com uma tabela de dados.',
    key: 'O integral de uma taxa num intervalo dá a variação líquida, pelo que a quantidade no instante T é a quantidade inicial mais o integral da taxa. A área entre curvas é o integral de superior menos inferior, e o método dos discos dá V = π∫ [f(x)]² dx.',
    mistakes: [
      'Esquecer-se de somar a quantidade inicial quando a questão pede a quantidade num instante posterior e não a variação.',
      'Integrar a velocidade de ponta a ponta de um intervalo quando a velocidade muda de sinal, o que dá o deslocamento e não a distância total percorrida.',
      'Tratar os subintervalos de uma tabela como tendo a mesma largura numa soma de Riemann ou dos trapézios quando os instantes não estão igualmente espaçados.',
    ],
    examTip: 'Para a distância total, encontra primeiro onde a velocidade é zero, integra depois as partes em separado e soma os seus valores absolutos.',
    faqs: [
      {
        q: 'Qual é a diferença entre deslocamento e distância total?',
        a: 'O deslocamento é o integral de v(t) e mede a variação líquida da posição, pelo que o movimento para trás cancela o movimento para a frente. A distância total é o integral de |v(t)| e conta cada metro percorrido. Só coincidem quando a velocidade não muda de sinal.',
      },
      {
        q: 'Como encontro o volume de um sólido de revolução pelo método dos discos?',
        a: 'Quando uma região sob y = f(x) roda em torno do eixo dos x, cada fatia é um disco de raio f(x). O volume é π vezes o integral de [f(x)]² no intervalo. Eleva ao quadrado a função toda, incluindo qualquer constante que a multiplique.',
      },
      {
        q: 'Como uso uma tabela de valores para estimar um integral?',
        a: 'Multiplica cada valor pela largura do respetivo subintervalo e soma os resultados. Uma soma à esquerda usa o primeiro valor de cada subintervalo, uma soma à direita usa o último e uma soma dos trapézios faz a média dos dois. Verifica bem as larguras, porque muitas vezes são desiguais.',
      },
    ],
  },
  'topic:calc-differential-equations': {
    why: 'As equações diferenciais ligam uma taxa à própria grandeza, e é assim que o AP Calculus AB modela o crescimento, o decaimento e o arrefecimento. Podem pedir-te que leias um campo de declives, encontres uma solução particular ou uses a equação diretamente para obter um declive ou uma concavidade num ponto.',
    key: 'A equação dy/dt = ky separa-se em dy/y = k dt, o que dá y = y₀e^(kt). Para encontrar uma solução particular, integra e usa depois a condição inicial para encontrar a constante.',
    mistakes: [
      'Somar o valor inicial como constante depois de exponenciar, em vez de o usar como fator à frente de e^(kt).',
      'Igualar a constante ao valor inicial de y quando a condição inicial é dada num valor de x diferente de 0.',
      'Tratar y como constante ao calcular a segunda derivada a partir de uma equação diferencial, o que elimina o termo em dy/dx.',
    ],
    examTip: 'Quando uma questão pede a concavidade ou a segunda derivada a partir de uma equação diferencial, calcula primeiro dy/dx no ponto, porque vais voltar a precisar dele.',
    faqs: [
      {
        q: 'Como resolvo dy/dt = ky no AP Calculus AB?',
        a: 'Separa as variáveis para obteres dy/y = k dt e integra os dois membros para obteres ln|y| = kt + C. Exponencia para obteres y = Ae^(kt), onde A é o valor de y quando t = 0. Um k positivo significa crescimento e um k negativo significa decaimento.',
      },
      {
        q: 'Como leio um campo de declives?',
        a: 'Cada pequeno segmento mostra o declive de uma curva-solução que passa nesse ponto. Para o calcular, substitui as coordenadas x e y do ponto na expressão de dy/dx. O segmento é horizontal em todos os pontos onde esse valor é zero.',
      },
      {
        q: 'Como encontro k a partir de um tempo de duplicação ou de uma meia-vida?',
        a: 'Se a quantidade duplica a cada D unidades de tempo, então e^(kD) = 2, logo k = (ln 2)/D. Para uma meia-vida de D, e^(kD) = 1/2, logo k = −(ln 2)/D. O sinal de k diz-te se o modelo cresce ou decai.',
      },
    ],
  },
  // ---- A-Level Maths (extra) ----
  'topic:al-algebra': {
    why: 'A álgebra é a caixa de ferramentas de quase todos os outros temas de A-Level Maths. Completar o quadrado, o teorema do fator e as inequações do 2.º grau surgem isoladamente e dentro de questões mais longas de cálculo e de geometria analítica.',
    key: 'x² + bx + c = (x + b/2)² + c − (b/2)², e (x − k) é um fator de f(x) exatamente quando f(k) = 0.',
    mistakes: [
      'Esquecer-se de subtrair (b/2)² ao completar o quadrado.',
      'Substituir x = −k em vez de x = k quando (x − k) é um fator.',
      'Escolher a região entre as raízes quando a inequação precisa da região exterior a elas, ou o contrário.',
    ],
    examTip: 'Numa inequação do 2.º grau, esboça a parábola e as suas raízes na margem antes de escreveres a resposta. O esboço mostra a região de que precisas.',
    faqs: [
      {
        q: 'Como completo o quadrado quando o coeficiente de x² não é 1?',
        a: 'Põe primeiro o coeficiente em evidência nos termos em x² e em x, de modo que 2x² + 12x + 5 passa a 2(x² + 6x) + 5. Completa o quadrado dentro do parêntesis e depois multiplica a constante que subtraíste. Verifica desenvolvendo a tua resposta.',
      },
      {
        q: 'Qual é a diferença entre o teorema do fator e o teorema do resto?',
        a: 'O teorema do resto diz que dividir f(x) por (x − a) deixa resto f(a). O teorema do fator é o caso particular em que esse resto é 0, pelo que (x − a) é um fator. Ambos só pedem que substituas x = a.',
      },
      {
        q: 'Como devo escrever a resposta a uma inequação do 2.º grau?',
        a: 'Região entre as raízes: escreve uma única desigualdade como −2 < x < 5. Região exterior: escreve duas partes como x < −2 ou x > 5. A notação de conjuntos como {x : x < −2} ∪ {x : x > 5} também é aceite quando a questão a pede.',
      },
    ],
  },
  'topic:al-differentiation': {
    why: 'A derivação dá declives, tangentes, normais e pontos estacionários. Estas competências sustentam os problemas de otimização e grande parte do cálculo mais avançado do curso.',
    key: 'd/dx(xⁿ) = nxⁿ⁻¹ para qualquer n racional, d/dx(e^(kx)) = ke^(kx), e d/dx(ln(kx)) = 1/x.',
    mistakes: [
      'Escrever √x como x² ou 1/x como x em vez de x^(1/2) e x⁻¹ antes de derivar.',
      'Usar o declive da tangente para a normal em vez de −1 a dividir por ele.',
      'Confundir a regra da segunda derivada: positiva significa um mínimo, negativa significa um máximo.',
    ],
    examTip: 'Reescreve cada raiz e cada fração como potência de x antes de derivares. A maior parte dos pontos perdidos vem desse primeiro passo, não do cálculo diferencial.',
    faqs: [
      {
        q: 'Como encontro a equação da normal a uma curva?',
        a: 'Deriva e substitui o valor de x para obteres o declive m da tangente. O declive da normal é −1/m. Usa y − y₁ = (−1/m)(x − x₁) com o ponto da curva e depois reorganiza na forma que a questão pede.',
      },
      {
        q: 'E se a segunda derivada for zero num ponto estacionário?',
        a: 'Nesse caso o teste não decide a natureza do ponto. Verifica antes o sinal de dy/dx imediatamente de cada lado do ponto. Uma mudança de positivo para negativo é um máximo, de negativo para positivo é um mínimo, e se não mudar é um ponto de inflexão.',
      },
      {
        q: 'Porque é que a derivada de ln(3x) é igual à derivada de ln x?',
        a: 'Pelas leis dos logaritmos, ln(3x) = ln 3 + ln x. A parte ln 3 é uma constante, pelo que a sua derivada é 0. Assim, ambas as funções têm derivada 1/x.',
      },
    ],
  },
  'topic:al-integration': {
    why: 'A integração inverte a derivação e permite encontrar áreas sob curvas. As questões combinam-na muitas vezes com fatorização, cálculo de raízes ou uma estimativa numérica como a regra dos trapézios.',
    key: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c para n ≠ −1, ∫ 1/x dx = ln|x| + c, e uma área abaixo do eixo dos x dá um integral negativo.',
    mistakes: [
      'Multiplicar pelo novo expoente em vez de dividir por ele.',
      'Omitir a constante de integração e depois não conseguir usar um ponto dado da curva.',
      'Dar um valor negativo como área quando a região está abaixo do eixo dos x.',
    ],
    examTip: 'Antes de integrares para obter uma área, encontra onde a curva corta o eixo dos x. Se a região for dividida pelo eixo, integra cada parte em separado e soma as suas medidas.',
    faqs: [
      {
        q: 'Como encontro a equação de uma curva a partir de dy/dx?',
        a: 'Integra dy/dx e inclui + c. Substitui as coordenadas do ponto dado para encontrares c. Depois escreve a equação completa com esse valor de c.',
      },
      {
        q: 'Quando é que a regra dos trapézios dá um valor por excesso ou por defeito?',
        a: 'Se a curva tiver a concavidade voltada para cima no intervalo, os topos retos dos trapézios ficam acima dela, pelo que a regra dá um valor por excesso. Se tiver a concavidade voltada para baixo, dá um valor por defeito. Usar mais faixas aproxima a estimativa.',
      },
      {
        q: 'Como integro √x ou 1/√x?',
        a: 'Escreve-os como x^(1/2) e x^(−1/2). Soma 1 ao expoente e divide pelo novo expoente, obtendo (2/3)x^(3/2) e 2x^(1/2). Dividir por uma fração é o mesmo que multiplicar pelo seu inverso.',
      },
    ],
  },
  'topic:al-exponentials-logs': {
    why: 'Os logaritmos permitem resolver equações em que a incógnita é um expoente. Aparecem também no cálculo com e e ln, e na modelação do crescimento e do decaimento.',
    key: 'log a + log b = log ab, log a − log b = log(a/b), n log a = log aⁿ, e logₐ b = log b ÷ log a.',
    mistakes: [
      'Tratar log(x + k) como log x + log k.',
      'Dividir os logaritmos pela ordem errada ao resolver aˣ = b.',
      'Manter uma raiz negativa numa equação logarítmica, embora o logaritmo de um número negativo não esteja definido.',
    ],
    examTip: 'Depois de resolveres qualquer equação logarítmica, substitui cada resposta nos logaritmos originais. Rejeita qualquer valor que torne o interior de um logaritmo nulo ou negativo.',
    faqs: [
      {
        q: 'Como resolvo uma equação como 3ˣ = 20?',
        a: 'Aplica logaritmos aos dois membros para obteres x log 3 = log 20. Depois x = log 20 ÷ log 3. Podes usar log de base 10 ou ln, desde que uses o mesmo em cima e em baixo.',
      },
      {
        q: 'Para que serve a fórmula de mudança de base?',
        a: 'Reescreve logₐ b como log b ÷ log a em qualquer base que escolhas. Ajuda com as calculadoras e com valores exatos como log₈ 32, em que ambos os números são potências de 2. Esse exemplo dá 5/3.',
      },
      {
        q: 'Porque é que algumas equações logarítmicas se transformam em equações do 2.º grau?',
        a: 'Combinar logaritmos como log x + log(x + 2) dá log(x(x + 2)). Eliminar o logaritmo deixa uma equação do 2.º grau em x. Resolve-a e verifica cada raiz, porque só são válidos os valores que mantêm todos os logaritmos definidos.',
      },
    ],
  },
  'topic:al-sequences': {
    why: 'As sucessões e séries testam se consegues identificar uma estrutura e usar a fórmula certa. Levam a problemas financeiros e de crescimento, e a notação de somatório aparece em todo o curso.',
    key: 'Para uma série geométrica, uₙ = arⁿ⁻¹ e Sₙ = a(rⁿ − 1)/(r − 1). Uma relação de recorrência uₙ₊₁ = f(uₙ) constrói cada termo a partir do anterior.',
    mistakes: [
      'Usar o termo com r = 0 como primeiro termo quando um somatório começa em r = 1.',
      'Esquecer-se de extrair a raiz ao encontrar r a partir de dois termos separados por várias posições.',
      'Parar um termo antes ao gerar termos a partir de uma relação de recorrência.',
    ],
    examTip: 'Num somatório, escreve os primeiros dois ou três termos antes de usares uma fórmula. Isso mostra o primeiro termo, a razão ou a diferença, e quantos termos há.',
    faqs: [
      {
        q: 'Como encontro a razão comum a partir de dois termos de uma sucessão geométrica?',
        a: 'Divide o termo posterior pelo anterior. Se estiverem separados por k posições, o resultado é rᵏ, pelo que deves extrair a raiz de índice k. Com k par há duas raízes reais, por isso usa a condição da questão para escolher.',
      },
      {
        q: 'Quantos termos tem Σ de r = 1 a n?',
        a: 'Tem n termos, de r = 1 até r = n. Se o somatório começar em r = 0, tem n + 1 termos. Em geral, o número de termos é o valor de cima menos o valor de baixo mais 1.',
      },
      {
        q: 'O que significa uma relação de recorrência como uₙ₊₁ = 2uₙ + 3?',
        a: 'Cada termo obtém-se a partir do anterior: duplica-se e soma-se 3. Precisas de um valor inicial como u₁ para começar. Calcula os termos um de cada vez e identifica cada um.',
      },
    ],
  },
  'topic:al-trigonometry': {
    why: 'A trigonometria abrange triângulos que não são retângulos, a medida circular em radianos e as equações trigonométricas. Sustenta também o trabalho posterior em cálculo e mecânica.',
    key: 'a/sin A = b/sin B, a² = b² + c² − 2bc cos A, comprimento de arco = rθ e área do setor = ½r²θ com θ em radianos, e sin²θ + cos²θ = 1.',
    mistakes: [
      'Deixar a calculadora no modo de ângulo errado, graus ou radianos.',
      'Usar as fórmulas do setor rθ e ½r²θ com um ângulo em graus.',
      'Perder a segunda solução de uma equação trigonométrica no intervalo dado.',
    ],
    examTip: 'Verifica o modo da calculadora no início de cada questão de trigonometria. Esboça o gráfico do seno ou do cosseno ao longo do intervalo para encontrares todas as soluções.',
    faqs: [
      {
        q: 'Quando devo usar a lei dos senos e quando a lei dos cossenos?',
        a: 'Usa a lei dos cossenos quando conheces dois lados e o ângulo compreendido, ou os três lados. Usa a lei dos senos quando conheces um lado e o ângulo oposto, mais outro lado ou ângulo. Identifica primeiro o triângulo para as letras coincidirem.',
      },
      {
        q: 'Porque é que as fórmulas do comprimento de arco e da área do setor exigem radianos?',
        a: 'As fórmulas rθ e ½r²θ vêm de definir um radiano como o ângulo cujo arco é igual ao raio. Em graus precisarias de θ/360 × 2πr. Converte graus em radianos multiplicando por π/180.',
      },
      {
        q: 'Como resolvo uma equação com sin θ e cos²θ?',
        a: 'Usa cos²θ = 1 − sin²θ para escrever tudo em função de sin θ. Obténs uma equação do 2.º grau em sin θ que podes fatorizar. Rejeita qualquer valor fora de −1 a 1 e resolve o resto no intervalo.',
      },
    ],
  },
  'topic:al-coordinate-geometry': {
    why: 'A geometria analítica liga a álgebra às retas e às circunferências. Muitas questões pedem uma equação exata numa forma indicada, pelo que o rigor com os sinais é importante.',
    key: 'Declive = (y₂ − y₁)/(x₂ − x₁), os declives de retas perpendiculares multiplicam-se para dar −1, e a tangente a uma circunferência é perpendicular ao raio nesse ponto.',
    mistakes: [
      'Escrever a variação de x sobre a variação de y para o declive.',
      'Usar o declive do raio para a tangente em vez do declive perpendicular.',
      'Deixar frações numa resposta que tem de ser escrita como ax + by + c = 0 com inteiros.',
    ],
    examTip: 'Quando a questão pede ax + by + c = 0, multiplica tudo por todos os denominadores, passa todos os termos para um lado e verifica se os pontos dados satisfazem a tua equação.',
    faqs: [
      {
        q: 'Como encontro a tangente a uma circunferência num ponto dado?',
        a: 'Encontra o centro e depois o declive do raio do centro até ao ponto. O declive da tangente é −1 a dividir por esse valor. Usa y − y₁ = m(x − x₁) com o ponto da circunferência.',
      },
      {
        q: 'Como encontro o ponto médio e o comprimento de um segmento de reta?',
        a: 'O ponto médio é a média das abcissas e a média das ordenadas. O comprimento obtém-se por Pitágoras: √((x₂ − x₁)² + (y₂ − y₁)²). Deixa o comprimento como radical se não for um número inteiro.',
      },
      {
        q: 'A forma y = mx + c é aceite quando a questão pede ax + by + c = 0?',
        a: 'Não, se a forma estiver indicada. Reorganiza para que todos os termos fiquem de um lado e os coeficientes sejam inteiros. Por exemplo, y = (2/3)x + 1 passa a 2x − 3y + 3 = 0.',
      },
    ],
  },
  'topic:al-mechanics': {
    why: 'A mecânica aplica a matemática ao movimento e às forças. A segunda lei de Newton, os gráficos velocidade-tempo, as roldanas e os momentos dependem todos de um diagrama claro e de uma escolha cuidadosa da equação.',
    key: 'Força resultante = massa × aceleração, a distância percorrida é a área sob um gráfico velocidade-tempo, e um corpo em equilíbrio tem força resultante nula e momento total nulo relativamente a qualquer ponto.',
    mistakes: [
      'Usar uma única força aplicada em F = ma em vez da força resultante.',
      'Dividir por uma só massa em vez da massa total no caso de partículas ligadas.',
      'Esquecer o peso de uma viga uniforme, que atua no seu ponto médio.',
    ],
    examTip: 'Desenha um diagrama de forças para cada corpo antes de escreveres equações. Marca o sentido do movimento para que cada força fique com o sinal certo.',
    faqs: [
      {
        q: 'Como encontro a aceleração de duas partículas ligadas por uma roldana?',
        a: 'Escreve F = ma para cada partícula, tomando o sentido do movimento como positivo. A tensão é a mesma nas duas equações, pelo que somá-las a elimina. Resolve em ordem a a e substitui de volta se também precisares da tensão.',
      },
      {
        q: 'Onde devo tomar momentos num problema com uma viga?',
        a: 'Toma momentos em relação a um ponto onde atue uma força desconhecida, muitas vezes um apoio. Essa força fica sem momento e desaparece. Depois resolve na vertical para encontrares a outra incógnita.',
      },
      {
        q: 'Que valor de g devo usar?',
        a: 'Usa o valor dado na questão. Muitas provas de A-Level indicam g = 9.8 m s⁻². Se usares um valor arredondado como 10, as tuas respostas podem não coincidir com os critérios de classificação.',
      },
    ],
  },
  // ---- A-Level Maths (new) ----
  'topic:al-vectors': {
    why: 'Os vetores fazem parte do conteúdo de matemática pura de A-Level Maths e apoiam a mecânica, em que as forças e as velocidades são vetores. As questões testam o módulo, a direção, os vetores posição e os vetores paralelos, muitas vezes em alíneas iniciais curtas.',
    key: 'Para a = xi + yj + zk, |a| = √(x² + y² + z²), e AB→ = b − a. Um vetor unitário na direção de a é a ÷ |a|, e vetores paralelos são múltiplos escalares um do outro.',
    mistakes: [
      'Calcular AB→ como a − b em vez de b − a.',
      'Somar as componentes em vez de as elevar ao quadrado ao calcular um módulo.',
      'Usar tan⁻¹ para uma direção e dar o ângulo agudo quando uma componente é negativa.',
    ],
    examTip: 'Esboça o vetor de forma aproximada antes de calculares um ângulo. O esboço mostra em que quadrante está, para poderes verificar se o teu ângulo é razoável.',
    faqs: [
      {
        q: 'Como encontro o vetor de A para B?',
        a: 'Subtrai os vetores posição: AB→ = b − a, ou seja, “fim menos início”. O vetor BA→ é então −AB→.',
      },
      {
        q: 'Como mostro que dois vetores são paralelos?',
        a: 'Mostra que um é múltiplo escalar do outro, isto é, b = λa para algum número λ. Encontra λ a partir de um par de componentes e verifica que funciona para as restantes.',
      },
      {
        q: 'Como encontro o ângulo que um vetor faz com i?',
        a: 'Usa cos θ = (componente em i) ÷ módulo. Isto dá um ângulo entre 0° e 180° e trata corretamente as componentes negativas. Confirma que a tua calculadora está em modo de graus.',
      },
    ],
  },
  'topic:al-statistics': {
    why: 'A estatística é uma grande parte do conteúdo aplicado de A-Level Maths. As distribuições binomial e normal e os testes de hipóteses são temas habituais, e os pontos de método são muito alcançáveis.',
    key: 'Para X ~ B(n, p), P(X = r) = C(n, r) × pʳ × (1 − p)ⁿ⁻ʳ, E(X) = np e Var(X) = np(1 − p). Para X ~ N(μ, σ²), estandardiza com z = (x − μ)/σ.',
    mistakes: [
      'Omitir C(n, r) ao calcular uma probabilidade binomial.',
      'Usar a variância em vez do desvio padrão em N(μ, σ²).',
      'Usar P(X = x) em vez da probabilidade da cauda num teste de hipóteses.',
    ],
    examTip: 'Num teste de hipóteses, enuncia H₀ e H₁ em função de p, indica a probabilidade ou a região crítica e escreve depois a conclusão no contexto da questão.',
    faqs: [
      {
        q: 'Quando posso usar uma distribuição binomial?',
        a: 'Quando há um número fixo de ensaios independentes, cada um com dois resultados e a mesma probabilidade de sucesso. Se uma questão pedir que critiques ou justifiques um modelo, refere estas condições no contexto.',
      },
      {
        q: 'Qual é a diferença entre σ e σ² em N(μ, σ²)?',
        a: 'O segundo número em N(μ, σ²) é a variância. Extrai a sua raiz quadrada para obteres σ antes de estandardizares. Por exemplo, N(50, 16) tem desvio padrão 4.',
      },
      {
        q: 'Como decido se rejeito H₀ num teste binomial?',
        a: 'Calcula a probabilidade de um resultado pelo menos tão extremo como o observado, supondo que H₀ é verdadeira. Se for menor ou igual ao nível de significância, rejeita H₀. Caso contrário, não há evidência suficiente para a rejeitar.',
      },
    ],
  },
  'topic:al-proof': {
    why: 'A demonstração é uma parte expressa do programa de A-Level Maths e pode aparecer em qualquer prova de matemática pura. As questões pedem-te que demonstres por dedução ou por exaustão, ou que refutes uma afirmação com um contraexemplo.',
    key: 'Escreve um número par como 2n e um número ímpar como 2n + 1, em que n é um inteiro. Para mostrar que um resultado é múltiplo de k, reorganiza-o na forma k × (um inteiro).',
    mistakes: [
      'Verificar alguns exemplos e chamar-lhe demonstração.',
      'Usar a mesma letra para dois números ímpares diferentes, o que só demonstra o resultado quando são iguais.',
      'Esquecer o termo do meio ao desenvolver um parêntesis como (3k + 2)².',
    ],
    examTip: 'Termina cada demonstração com uma frase clara que remeta para a afirmação, por exemplo “logo a soma é um múltiplo de 3”.',
    faqs: [
      {
        q: 'O que é um contraexemplo?',
        a: 'Um único caso em que a afirmação é falsa. Um contraexemplo basta para refutar uma afirmação que pretende ser verdadeira para todos os valores. Mostra os cálculos que provam que falha.',
      },
      {
        q: 'Quando devo usar a demonstração por exaustão?',
        a: 'Usa-a quando todos os casos se enquadram num pequeno número de tipos, como n = 3k, 3k + 1 e 3k + 2. Tens de verificar todos os casos e concluir depois que a afirmação se verifica em todos eles.',
      },
      {
        q: 'Como escrevo números pares e ímpares numa demonstração?',
        a: 'Usa 2m para um número par e 2m + 1 para um número ímpar, em que m é um inteiro. Usa letras diferentes, como m e n, quando os dois números não têm de ser iguais.',
      },
    ],
  },
  'topic:al-exponential-modelling': {
    why: 'Os modelos exponenciais ligam as exponenciais e os logaritmos a dados reais, como o crescimento de populações, a depreciação e o arrefecimento. As questões de A-Level pedem que uses um modelo, encontres as suas constantes com logaritmos e comentes se é razoável.',
    key: 'Em P = P₀e^(kt), P₀ é o valor quando t = 0, e k é positivo para crescimento e negativo para decaimento. Para encontrar k ou t, isola o termo exponencial e aplica logaritmos naturais.',
    mistakes: [
      'Aplicar logaritmos antes de o termo exponencial estar isolado.',
      'Esquecer-se de subtrair a constante num modelo como θ = 20 + 60e^(−kt) antes de aplicar logaritmos.',
      'Perder o sinal menos de k num modelo de decaimento.',
    ],
    examTip: 'Depois de encontrares t ou k, substitui-o de volta no modelo para verificares se dá o valor da questão.',
    faqs: [
      {
        q: 'Como encontro k a partir de dois valores?',
        a: 'Substitui os valores conhecidos, divide para isolar e^(kt) e aplica logaritmos naturais. Por exemplo, 800 = 500e^(4k) dá e^(4k) = 1.6, logo k = (ln 1.6) ÷ 4.',
      },
      {
        q: 'O que significa P₀ num modelo exponencial?',
        a: 'É o valor quando t = 0, porque e⁰ = 1. As questões chamam-lhe muitas vezes o valor inicial, e podes encontrá-lo dividindo um valor posterior por e^(kt).',
      },
      {
        q: 'Como encontro uma meia-vida ou um tempo de duplicação?',
        a: 'Iguala o modelo a metade ou ao dobro do valor inicial, e o valor inicial cancela-se. Obténs e^(kt) = 1/2 ou 2, logo o tempo é (ln 2) ÷ |k|.',
      },
    ],
  },
};
