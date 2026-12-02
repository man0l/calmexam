// pt-br hub (`hub:<examId>`) and landing (`landing:<slug>`) overrides; partials of HubCopy / Landing.
const EDEXCEL_URL = 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html';
const AQA_URL = 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes';
const AQA_SPEC_URL = 'https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357';
const OCR_A_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/';
const OCR_MEI_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/';
const AP_FRQ_URL = 'https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions';

const BOARD_SHARED = {
  h: 'Como usar estas questões junto com provas anteriores',
  list: [
    'Comece com um tópico de cada vez na página dele, até o método ficar automático.',
    'Depois faça aqui um conjunto variado, no papel, sem consultar anotações.',
    'Quando um tópico estiver firme, resolva uma prova anterior completa da sua banca, com o tempo marcado, e corrija com o gabarito oficial.',
    'Leve cada ponto perdido de volta à página do tópico correspondente e treine essa habilidade de novo.',
  ],
};

export const PTBR_PAGES: Record<string, unknown> = {
  'hub:sat': {
    title: 'Simulado de SAT Math: questões e respostas grátis | CalmExam SAT Math',
    description:
      'Simulado grátis de SAT Math: 15 questões principais em 16 tópicos, mais 10 novas por dia. Confira as respostas na hora e veja os passos verificados e as armadilhas comuns.',
    h1: 'Simulado de SAT Math',
    lead: 'Quinze questões principais de SAT Math sobre álgebra, matemática avançada, resolução de problemas e geometria, mais dez novas todos os dias. Escolha uma resposta para conferir na hora e veja a resposta verificada, os passos e as armadilhas que pegam a maioria dos alunos.',
    level: 'Ensino médio',
    coreTitle: 'Simulado de SAT Math: 15 questões principais',
    dailyTitle: 'Conjunto de prática de SAT Math de hoje',
    about: {
      h: 'Como funciona esta prática de SAT Math',
      p: [
        'Cada questão desta página vem de um gerador que cria o problema e a resposta juntos, então o gabarito é calculado, não digitado à mão. É por isso que podemos chamar cada resposta de “verificada”: os números da questão, as quatro alternativas e os passos resolvidos vêm todos da mesma fonte.',
        'O conjunto principal acima não muda, para você poder refazê-lo e acompanhar seu progresso. O conjunto diário abaixo muda todos os dias. Juntos, eles cobrem as habilidades avaliadas pelo Digital SAT: equações lineares, funções e inequações, sistemas, equações quadráticas e funções não lineares, razões e porcentagens, crescimento exponencial, probabilidade e dados, círculos, triângulos, trigonometria, e área e volume. Quer mais? Aperte “Novo conjunto”.',
      ],
    },
    facts: [
      { k: 'Formato', v: 'Digital SAT Math: 2 módulos adaptativos, 44 questões, 70 minutos' },
      { k: 'Pontuação', v: '200 a 800 na seção de Matemática' },
      { k: 'Calculadora', v: 'Permitida em todas as questões (Desmos integrada)' },
      { k: 'Tipos de questão', v: 'Principalmente múltipla escolha, mais algumas respostas produzidas pelo aluno' },
    ],
    howTo: [
      'Faça o conjunto primeiro sem anotações, como você faria no dia da prova.',
      'Leia os passos de cada erro, até das questões em que você “quase” acertou.',
      'Use a lista de armadilhas: a maior parte dos pontos perdidos vem de poucos deslizes sempre iguais.',
      'Treine seu tópico mais fraco na página dele até ficar automático.',
    ],
    faqs: [
      {
        q: 'Este simulado de SAT Math é grátis?',
        a: 'Sim. Os conjuntos de prática em calmexam.com são grátis e não exigem conta. Você tem 15 questões principais que ficam na página, 10 novas questões de SAT Math por dia e quantos conjuntos extras quiser com o botão Novo conjunto.',
      },
      {
        q: 'Estas são questões reais do SAT?',
        a: 'Não. São questões de prática originais, escritas para corresponder às habilidades e ao estilo do Digital SAT Math. As questões oficiais de provas anteriores pertencem ao College Board; use os simulados gratuitos do Bluebook junto com o CalmExam para treinar o tempo de uma prova completa.',
      },
      {
        q: 'Como sei que as respostas estão corretas?',
        a: 'Cada questão é produzida por um gerador que calcula a resposta e os passos com os mesmos números que coloca no enunciado. Nada é digitado à mão, então o gabarito não pode ficar fora de sincronia com a questão.',
      },
      {
        q: 'Como usar um simulado para aumentar minha nota em SAT Math?',
        a: 'Pratique um pouco todos os dias, revise cada resposta errada com os passos e dedique a maior parte do tempo aos seus dois ou três tópicos mais fracos. Sessões curtas e diárias funcionam melhor do que sessões longas de vez em quando.',
      },
      {
        q: 'Quantas questões tem a seção de SAT Math?',
        a: 'A seção de Digital SAT Math tem 44 questões em dois módulos adaptativos de 22 questões, com 35 minutos por módulo. A maioria é de múltipla escolha e cerca de um quarto são respostas produzidas pelo aluno, em que você digita a resposta.',
      },
      {
        q: 'Posso usar calculadora?',
        a: 'Sim. No Digital SAT a calculadora é permitida em toda a seção de Matemática, e aqui também. Muitas questões ainda são mais rápidas com álgebra, então os passos mostram o caminho mais curto.',
      },
    ],
    topicNoun: 'questões de prática',
  },
  'hub:ap-calc-ab': {
    title: 'Simulado e questões de AP Calculus AB (grátis) | CalmExam Math Practice',
    description:
      'Simulado grátis de AP Calculus AB: 15 questões principais mais 10 novas por dia, cobrindo as 8 unidades e questões no estilo FRQ, cada uma com resposta verificada e passos.',
    h1: 'Simulado de AP Calculus',
    lead: 'Quinze questões principais de prática de AP Calculus AB, mais dez novas todos os dias, de limites a equações diferenciais. Confira cada resposta na hora e estude a solução verificada, passo a passo, com as armadilhas que mais aparecem na correção.',
    level: 'Ensino médio (AP)',
    coreTitle: 'Simulado de AP Calculus AB: 15 questões principais',
    dailyTitle: 'Conjunto de prática de AP Calculus AB de hoje',
    about: {
      h: 'Como funciona esta prática de AP Calculus',
      p: [
        'Cada questão é gerada junto com a resposta e a resolução completa, então toda resposta é verificada por construção. As questões cobrem o curso de Calculus AB: limites e continuidade, regras de derivação, derivação implícita e de funções compostas, taxas relacionadas e movimento, aplicações de derivadas, integrais e o Teorema Fundamental, área e volume, e equações diferenciais.',
        'Use-as como aquecimento para a seção de múltipla escolha e resolva primeiro no papel as questões no estilo dissertativo (taxas, acúmulo, movimento de partículas e tabelas). O conjunto principal é fixo; o conjunto diário abaixo muda todos os dias, e “Novo conjunto” dá mais questões a qualquer momento.',
      ],
    },
    facts: [
      { k: 'Duração da prova', v: '3 horas e 15 minutos' },
      { k: 'Seção I', v: '45 questões de múltipla escolha (partes com e sem calculadora)' },
      { k: 'Seção II', v: '6 questões dissertativas' },
      { k: 'Pontuação', v: '1 a 5; normalmente feita em maio' },
    ],
    howTo: [
      'Escreva cada derivada ou integral antes de olhar as alternativas.',
      'Em cada erro, encontre o passo exato em que sua resolução se afastou dos passos verificados.',
      'Fique atento aos deslizes clássicos: fatores da regra da cadeia, sinais e esquecer de calcular o valor.',
      'Alterne os tópicos: limites, derivadas, aplicações, integrais.',
    ],
    faqs: [
      {
        q: 'Este simulado de AP Calculus é grátis?',
        a: 'Sim. Todos os conjuntos de prática em calmexam.com são grátis e não exigem cadastro. Você tem 15 questões principais, 10 novas questões de AP Calculus AB por dia e conjuntos extras ilimitados.',
      },
      {
        q: 'Estas são questões oficiais de AP Calculus?',
        a: 'Não. São questões originais, escritas para as habilidades do curso de AP Calculus AB. As questões dissertativas divulgadas pelo College Board são um ótimo complemento para praticar a escrita no estilo da prova.',
      },
      {
        q: 'Há prática de questões dissertativas (FRQ) de AP Calculus AB?',
        a: 'Sim. A página de FRQ de AP Calc AB tem questões no estilo dissertativo sobre taxas e acúmulo, movimento de partículas e dados em tabelas. Elas são de múltipla escolha para você conferir na hora, mas resolva cada uma primeiro no papel, como faria na Seção II.',
      },
      {
        q: 'Isto cobre AP Calculus BC?',
        a: 'Os conjuntos são voltados para Calculus AB. Os tópicos de AB também são a primeira parte de BC, então alunos de BC podem usá-los para limites, derivadas e integrais, mas séries e tópicos paramétricos ainda não estão cobertos.',
      },
      {
        q: 'Por que as respostas vêm com armadilhas?',
        a: 'A maioria dos pontos perdidos em cálculo vem de poucos deslizes repetidos, como esquecer a derivada interna na regra da cadeia. Ver a armadilha comum ao lado dos passos corretos ajuda você a identificar o seu próprio padrão.',
      },
    ],
    topicNoun: 'questões de prática',
  },
  'hub:a-level': {
    title: 'Questões de A-Level Maths por tópico (grátis) | CalmExam Math Practice',
    description:
      'Questões grátis de A-Level Maths por tópico: matemática pura, estatística e mecânica para Edexcel, AQA e OCR. 15 questões principais mais 10 por dia, com resoluções.',
    h1: 'Questões de prática de A-Level Maths',
    lead: 'Quinze questões principais de A-Level Maths sobre matemática pura, estatística e mecânica, mais dez novas todos os dias. Escolha uma resposta para conferir e depois estude a solução verificada e as armadilhas mais comuns.',
    level: 'A-Level (Reino Unido, anos 12–13)',
    coreTitle: 'Questões de A-Level Maths: 15 questões principais',
    dailyTitle: 'Questões de prática de A-Level Maths de hoje',
    about: {
      h: 'Como funcionam estas questões de A-Level Maths',
      p: [
        'Cada questão é criada por um gerador que calcula a resposta e a resolução com os mesmos valores que coloca no enunciado, então o gabarito é sempre coerente com a questão. Os tópicos seguem o conteúdo comum usado pelas principais bancas do Reino Unido: álgebra, demonstração, derivação, integração, exponenciais, logaritmos e modelagem exponencial, sequências e séries, trigonometria, geometria analítica, vetores, estatística e mecânica com equações SUVAT.',
        'A prova de verdade é escrita, não de múltipla escolha, então use as quatro alternativas como uma conferência rápida: resolva primeiro no papel, escolha a resposta correspondente e compare seu método com os passos verificados.',
      ],
    },
    facts: [
      { k: 'Provas', v: 'Normalmente 3 provas de 2 horas (confira sua banca)' },
      { k: 'Conteúdo', v: 'Matemática pura, mais estatística e mecânica' },
      { k: 'Notas', v: 'A* a E' },
      { k: 'Bancas', v: 'Edexcel, AQA, OCR e outras compartilham o conteúdo comum' },
    ],
    howTo: [
      'Resolva primeiro no papel e só depois confira com as alternativas.',
      'Compare seu método linha a linha com a resolução.',
      'Anote os deslizes recorrentes (sinais, propriedades dos logaritmos, limites de integração).',
      'Misture questões de matemática pura e de mecânica, como fazem as provas.',
    ],
    faqs: [
      {
        q: 'Estas questões de A-Level Maths são grátis?',
        a: 'Sim. São grátis e sem cadastro. Há 15 questões principais, 10 novas por dia, e você pode gerar quantos conjuntos extras quiser.',
      },
      {
        q: 'Qual banca de exames estas questões seguem?',
        a: 'Elas seguem o conteúdo comum das principais bancas (Edexcel, AQA, OCR). Consulte sempre a especificação e as provas anteriores da sua própria banca para ver o texto exato e os critérios de correção.',
      },
      {
        q: 'Vocês têm questões para a minha banca?',
        a: 'Sim. Há páginas separadas para Edexcel, AQA e OCR (incluindo OCR MEI) que explicam cada prova e levam às provas anteriores oficiais no site da banca. As questões em si cobrem o conteúdo comum, então servem para todas as bancas.',
      },
      {
        q: 'Estas são questões de provas anteriores?',
        a: 'Não. Cada questão é original e gerada com a própria resolução. As provas anteriores da sua banca continuam sendo a melhor prática para provas completas com tempo marcado.',
      },
      {
        q: 'Por que múltipla escolha se a prova de A-Level é escrita?',
        a: 'As alternativas permitem conferir a resposta na hora em qualquer dispositivo. Use-as como conferência: resolva primeiro no papel e depois compare sua resolução com os passos verificados.',
      },
    ],
    topicNoun: 'questões de prática',
  },

  'landing:sat-math-questions': {
    title: 'Questões de SAT Math: prática grátis com respostas | CalmExam SAT Math',
    description:
      'Questões grátis de SAT Math com respostas verificadas e passos resolvidos. Exemplos dos 4 domínios do Digital SAT Math e quantas questões a prova tem.',
    h1: 'Questões de SAT Math com respostas',
    lead: 'Exemplos de questões de SAT Math de todos os domínios de conteúdo, cada uma com resposta verificada, passos resolvidos e o deslize que pega a maioria dos alunos. Quinze questões ficam nesta página; outras dez mudam todos os dias.',
    card: 'Exemplos de questões dos quatro domínios do Digital SAT Math, com respostas.',
    crumb: 'Questões de SAT Math',
    set: { coreSeed: 3101, coreTitle: 'Questões de prática de SAT Math: 15 exemplos', dailyTitle: 'Questões extras de SAT Math de hoje' },
    sections: [
      {
        h: 'Quantas questões tem o SAT Math?',
        p: [
          'A seção de Digital SAT Math tem 44 questões divididas em dois módulos de 22. Você tem 35 minutos para cada módulo, 70 minutos no total. A prova é adaptativa: seu desempenho no primeiro módulo decide se o segundo será mais fácil ou mais difícil.',
          'Cerca de três quartos das questões são de múltipla escolha com quatro alternativas. O restante são respostas produzidas pelo aluno, em que você digita sua própria resposta. A calculadora é permitida em todas as questões, e a calculadora gráfica Desmos está integrada ao app da prova.',
        ],
      },
      {
        h: 'O que as questões de SAT Math abordam',
        p: ['O College Board agrupa as questões de SAT Math em quatro domínios de conteúdo. Aproximadamente:'],
        list: [
          'Álgebra (cerca de 35%): equações lineares, funções lineares, sistemas de equações e inequações lineares.',
          'Matemática Avançada (cerca de 35%): equações quadráticas, funções não lineares, modelos exponenciais e expressões equivalentes.',
          'Resolução de Problemas e Análise de Dados (cerca de 15%): razões, taxas, porcentagens, probabilidade e leitura de dados.',
          'Geometria e Trigonometria (cerca de 15%): área e volume, triângulos retângulos, trigonometria e círculos.',
        ],
      },
      {
        h: 'Como praticar questões de SAT Math',
        list: [
          'Faça as 15 questões de exemplo acima sem anotações e conte quantas você acerta de primeira.',
          'Abra os passos de cada erro e encontre a linha exata em que sua resolução saiu do caminho.',
          'Vá para a página do tópico em qualquer assunto que você errou duas vezes e depois volte para refazer os exemplos.',
          'Para um conjunto mais difícil, experimente as questões difíceis de SAT Math; para aquecer, comece pelas fáceis.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Quantas questões tem a seção de SAT Math?',
        a: 'São 44 questões em dois módulos de 22, com 35 minutos por módulo. A maioria é de múltipla escolha; cerca de um quarto pede que você digite sua própria resposta.',
      },
      {
        q: 'Estas são questões reais do SAT Math?',
        a: 'Não. São questões originais, escritas para corresponder às habilidades e ao estilo do Digital SAT. Para questões oficiais, use os simulados completos gratuitos no app Bluebook do College Board.',
      },
      {
        q: 'Onde encontro mais exemplos de questões de SAT Math?',
        a: 'Cada uma das 16 páginas de tópico de SAT Math tem 15 questões principais mais um conjunto diário, e o botão Novo conjunto gera quantas mais você quiser. A página do simulado de SAT Math mistura todos os tópicos.',
      },
      {
        q: 'O que é uma boa nota em SAT Math?',
        a: 'As notas da seção vão de 200 a 800. O que é bom depende dos seus objetivos: confira a faixa dos 50% intermediários publicada pelas universidades para as quais você está se candidatando e mire no topo dessa faixa.',
      },
    ],
  },
  'landing:hard-sat-math-questions': {
    title: 'Questões difíceis de SAT Math: prática grátis com resoluções | CalmExam SAT Math',
    description:
      'Questões difíceis de SAT Math para quem busca 700 pontos ou mais: questões de nível desafiador de álgebra, matemática avançada, dados e geometria, com respostas verificadas e passos.',
    h1: 'Questões difíceis de SAT Math',
    lead: 'Questões de SAT Math de nível desafiador, do tipo que aparece no segundo módulo, mais difícil. Cada questão tem resposta verificada e passos completos, então um erro vira aprendizado em vez de chute.',
    card: 'Questões de nível desafiador para o segundo módulo, mais difícil, com resoluções.',
    crumb: 'Questões difíceis de SAT Math',
    set: { difficulty: [3], coreSeed: 3202, coreTitle: '15 questões difíceis de SAT Math', dailyTitle: 'Questões difíceis de SAT Math de hoje' },
    sections: [
      {
        h: 'O que torna uma questão de SAT Math difícil',
        p: [
          'As questões difíceis de SAT Math raramente exigem matemática nova. Elas escondem uma habilidade conhecida atrás de um passo extra: um sistema com parâmetro, uma equação quadrática que você precisa reescrever antes de ler o vértice, uma variação percentual aplicada duas vezes ou um problema de texto em que você precisa decidir o que a variável significa.',
          'No Digital SAT, ir bem no primeiro módulo leva você a um segundo módulo mais difícil. É lá que essas questões aparecem, e elas valem o mesmo que qualquer outra.',
        ],
      },
      {
        h: 'Estratégias para questões difíceis',
        list: [
          'Escreva o que a questão realmente pede. Muitas questões difíceis pedem uma expressão como 2x + 3, e não x.',
          'Traduza as palavras em uma equação antes de mexer nos números.',
          'Use o Desmos para conferir: faça o gráfico dos dois lados ou de um sistema e leia a interseção.',
          'Substitua uma alternativa na equação quando a álgebra ficar longa. Uma alternativa errada costuma falhar rápido.',
          'Se você ficar travado por mais de um minuto, marque a questão, siga em frente e volte depois. Toda questão tem o mesmo peso.',
        ],
      },
    ],
    faqs: [
      {
        q: 'As questões difíceis de SAT Math valem mais pontos?',
        a: 'Nenhuma questão vale mais do que outra. Mas chegar ao segundo módulo, mais difícil, é o que torna possível o topo da escala de 200 a 800, então a precisão nas questões difíceis importa para uma nota de 700 ou mais.',
      },
      {
        q: 'De quais tópicos vêm as questões mais difíceis de SAT Math?',
        a: 'A maioria vem de Matemática Avançada e Álgebra: equações quadráticas, sistemas sem solução ou com infinitas soluções, funções não lineares e modelos exponenciais. As questões difíceis de geometria geralmente combinam círculos ou triângulos com álgebra.',
      },
      {
        q: 'Como devo praticar questões difíceis de SAT Math?',
        a: 'Faça-as primeiro sem limite de tempo e leia os passos de cada erro; depois refaça as mesmas 15 questões principais alguns dias mais tarde. A velocidade vem depois que o método está confiável.',
      },
    ],
  },
  'landing:easy-sat-math-questions': {
    title: 'Questões fáceis de SAT Math: aquecimento com respostas | CalmExam SAT Math',
    description:
      'Questões fáceis de SAT Math para ganhar confiança: equações lineares, porcentagens, razões, geometria e dados em nível de aquecimento, cada uma com resposta verificada e passos.',
    h1: 'Questões fáceis de SAT Math',
    lead: 'Questões de aquecimento de SAT Math que ajudam a ganhar velocidade e confiança. São os pontos que você nunca deve perder no dia da prova, por isso vale a pena torná-los automáticos.',
    card: 'Questões de aquecimento para ganhar velocidade e confiança antes de conjuntos mais difíceis.',
    crumb: 'Questões fáceis de SAT Math',
    set: { difficulty: [1], coreSeed: 3303, coreTitle: '15 questões fáceis de SAT Math', dailyTitle: 'Questões fáceis de SAT Math de hoje' },
    sections: [
      {
        h: 'Por que as questões fáceis importam',
        p: [
          'Toda questão de SAT Math vale o mesmo, e o primeiro módulo decide a dificuldade do segundo. Deslizes por descuido em questões fáceis custam mais do que parece, porque podem manter você no segundo módulo mais fácil.',
          'O objetivo com as questões fáceis é velocidade sem nenhum erro, para sobrar tempo para as mais difíceis.',
        ],
      },
      {
        h: 'Como usar esta página',
        list: [
          'Faça as 15 questões de uma vez só e marque o tempo.',
          'Mire em acertar todas, em cerca de um minuto cada.',
          'Qualquer erro aqui é um padrão que vale corrigir: abra os passos e as armadilhas.',
          'Quando este conjunto parecer fácil, passe para o simulado de SAT Math e depois para as questões difíceis.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Há questões fáceis na seção de SAT Math?',
        a: 'Sim. Cada módulo mistura questões fáceis, médias e difíceis. As mais fáceis tendem a ser diretas: resolver uma equação linear, calcular uma porcentagem, ler um valor em uma tabela.',
      },
      {
        q: 'Devo pular as questões fáceis para economizar tempo?',
        a: 'Não. As questões fáceis são os pontos mais rápidos de conseguir. Responda-as com cuidado e use o tempo que sobrar nas mais difíceis.',
      },
      {
        q: 'O que praticar depois das questões fáceis de SAT Math?',
        a: 'Passe para o simulado variado de SAT Math e depois para as questões difíceis de SAT Math. Se um tópico continuar atrapalhando, treine-o na página dele.',
      },
    ],
  },
  'landing:desmos-sat-math': {
    title: 'Calculadora Desmos no SAT: como usar, 6 truques e prática | CalmExam SAT Math',
    description:
      'Como usar a calculadora Desmos integrada ao Digital SAT: 6 truques para equações, sistemas, quadráticas, controles deslizantes e regressão, quando não usar e questões grátis para praticar.',
    h1: 'A calculadora Desmos no SAT: como usar',
    lead: 'O Digital SAT tem a calculadora gráfica Desmos integrada em toda a seção de Matemática. Bem usada, ela transforma álgebra longa em uma conferência rápida. Aqui estão seis truques do Desmos para o SAT, quando não usá-la e questões para praticar.',
    card: 'Seis truques da calculadora Desmos no SAT para resolver e conferir questões mais rápido.',
    crumb: 'Calculadora Desmos no SAT',
    guideFirst: true,
    set: { difficulty: [2, 3], coreSeed: 3404, coreTitle: 'Pratique com o Desmos: 15 questões de SAT Math', dailyTitle: 'Questões extras de hoje para tentar com o Desmos' },
    sections: [
      {
        h: 'Onde está o Desmos no SAT',
        p: [
          'No app de prova Bluebook, o botão da calculadora abre uma calculadora gráfica Desmos que você pode usar em todas as questões de Matemática. Você também pode levar sua própria calculadora aprovada, mas a integrada é a mesma ferramenta com a qual você pode praticar de graça no site do Desmos.',
          'Pratique com ela antes do dia da prova. Saber bem três ou quatro movimentos vale mais do que conhecer todos os recursos.',
        ],
      },
      {
        h: 'Seis truques do Desmos no SAT que economizam tempo',
        list: [
          'Resolva uma equação fazendo o gráfico dos dois lados. Digite o lado esquerdo como y = … e o direito como y = …, depois clique na interseção. A coordenada x é a solução.',
          'Resolva um sistema de equações. Digite as duas equações exatamente como foram dadas (o Desmos aceita formas como 3x + 2y = 12) e clique onde as retas se cruzam.',
          'Leia uma equação quadrática. Digite a equação e clique no gráfico: o Desmos marca o vértice, as raízes e o ponto onde cruza o eixo y.',
          'Use um controle deslizante para uma constante desconhecida. Digite uma equação com uma letra como k e adicione o controle deslizante. Arraste-o para ver qual valor faz os gráficos se tocarem, se cruzarem ou nunca se encontrarem.',
          'Confira uma alternativa. Faça o gráfico da sua resposta, ou digite a expressão com a resposta substituída, para confirmá-la antes de seguir em frente.',
          'Ajuste uma reta aos dados. Coloque os pontos em uma tabela (colunas x₁ e y₁) e digite y₁ ~ mx₁ + b. O Desmos mostra a reta de melhor ajuste com m e b, o que responde à maioria das questões de diagrama de dispersão e de modelos.',
        ],
      },
      {
        h: 'Quando não usar o Desmos',
        p: [
          'Algumas questões são mais rápidas à mão: uma porcentagem de um passo, uma razão simples ou a leitura de um valor em uma tabela. Outras pedem uma forma exata, como uma fração ou um radical, que um decimal no gráfico não mostra diretamente. Se você domina a álgebra em uma ou duas linhas, faça a álgebra e use o Desmos para conferir.',
        ],
      },
      {
        h: 'Questões para tentar com o Desmos',
        p: ['As questões desta página são de nível principal e desafiador, e muitas delas, como sistemas, equações quadráticas, inequações e funções não lineares, podem ser resolvidas ou conferidas por meio de gráficos. Resolva cada uma e depois confirme no Desmos.'],
      },
    ],
    faqs: [
      {
        q: 'Dá para usar o Desmos em toda a seção de SAT Math?',
        a: 'Sim. No Digital SAT a calculadora é permitida em todas as questões de Matemática, e a calculadora gráfica Desmos está integrada ao app Bluebook.',
      },
      {
        q: 'Onde encontro a calculadora Desmos do SAT?',
        a: 'No app de prova Bluebook, clique no botão Calculadora, no topo de qualquer questão de Matemática. Para praticar antes do dia da prova, use a calculadora gráfica gratuita do Desmos online ou os simulados do Bluebook.',
      },
      {
        q: 'O Desmos do SAT é o mesmo do site gratuito do Desmos?',
        a: 'É a mesma calculadora gráfica, então praticar no site gratuito do Desmos cria os hábitos certos. Alguns recursos podem ser um pouco diferentes no app da prova, então experimente também nos simulados do Bluebook.',
      },
      {
        q: 'Quais questões de SAT Math são mais fáceis de resolver com o Desmos?',
        a: 'Sistemas de equações, equações quadráticas (vértice e raízes), equações com variável nos dois lados, inequações e questões sobre onde dois gráficos se encontram. Questões que exigem uma fração ou um radical exatos ainda precisam de um pouco de álgebra.',
      },
    ],
  },
  'landing:ap-calc-ab-frq': {
    title: 'Prática de FRQ de AP Calc AB: questões no estilo dissertativo | CalmExam Math Practice',
    description:
      'Prática grátis de FRQ de AP Calculus AB: questões no estilo dissertativo sobre taxa e acúmulo, movimento de partículas e tabelas, com respostas verificadas e resolução completa.',
    h1: 'Prática de FRQ de AP Calc AB',
    lead: 'Questões de AP Calculus AB no estilo dissertativo sobre os três formatos que aparecem quase todos os anos: taxa e acúmulo, movimento de partículas e dados em tabelas. Resolva cada uma primeiro no papel e depois confira com a resposta e os passos verificados.',
    card: 'Questões no estilo dissertativo sobre taxas, movimento e tabelas, com resolução completa.',
    crumb: 'FRQ de AP Calc AB',
    set: { style: 'frq', coreSeed: 3505, coreTitle: '15 questões de AP Calc AB no estilo dissertativo', dailyTitle: 'Questões extras no estilo FRQ de hoje' },
    sections: [
      {
        h: 'Como funciona a seção dissertativa de AP Calculus AB',
        p: [
          'A Seção II da prova de AP Calculus AB tem 6 questões dissertativas em 90 minutos e vale metade da sua nota. A Parte A tem 2 questões em 30 minutos, com calculadora gráfica. A Parte B tem 4 questões em 60 minutos, sem calculadora.',
          'Cada questão tem várias partes e vale 9 pontos. Os pontos vêm da montagem e do raciocínio, não só do número final, então a resolução que você escreve importa tanto quanto a resposta.',
        ],
      },
      {
        h: 'Os formatos de FRQ que você vai encontrar',
        list: [
          'Taxa e acúmulo: água, pessoas ou areia entrando e saindo em taxas dadas. Você integra uma taxa para encontrar uma quantidade e compara taxas para decidir se a quantidade está aumentando.',
          'Movimento de partículas: velocidade e posição. Você encontra o deslocamento, a distância total, quando a partícula muda de direção e se está acelerando.',
          'Dados em tabelas: valores de uma função em tempos irregulares. Você estima com somas de Riemann ou trapezoidais e com taxas médias de variação, e justifica com o Teorema do Valor Médio.',
          'Também são comuns: gráficos de f′, área e volume, e equações diferenciais com campos de direções.',
        ],
      },
      {
        h: 'Como praticar FRQs de AP Calc AB',
        list: [
          'Escreva cada resposta como se um corretor fosse lê-la: a integral com os limites e depois o valor com as unidades.',
          'Justifique as respostas com palavras, por exemplo “porque v(t) muda de positiva para negativa em t = 3”.',
          'Faça as 15 questões principais acima no papel e depois confira com a resolução verificada.',
          'Termine com questões divulgadas de provas anteriores para praticar com o tempo marcado.',
        ],
        links: [{ label: 'Questões dissertativas anteriores de AP Calculus AB (College Board)', href: AP_FRQ_URL }],
      },
    ],
    faqs: [
      {
        q: 'Quantas FRQs tem a prova de AP Calculus AB?',
        a: 'São 6 questões dissertativas em 90 minutos: 2 com calculadora na Parte A e 4 sem calculadora na Parte B. Juntas, elas valem 50% da nota da prova.',
      },
      {
        q: 'Onde encontro as FRQs de AP Calc AB de 2026?',
        a: 'O College Board costuma publicar as questões dissertativas de cada ano, com os critérios de correção, no AP Central depois da prova. Use-as para praticar com o tempo marcado quando os formatos desta página já estiverem familiares.',
      },
      {
        q: 'Por que estas questões no estilo FRQ são de múltipla escolha?',
        a: 'Para você conferir a resposta na hora em qualquer dispositivo. Use as alternativas como conferência: escreva primeiro a solução completa no papel e depois compare com os passos verificados.',
      },
      {
        q: 'Qual é o erro mais comum nas FRQs de AP Calc AB?',
        a: 'Falta de justificativa e de unidades. Um número correto sem raciocínio, como a ausência de análise de sinal para uma mudança de direção, muitas vezes rende só parte dos pontos.',
      },
    ],
  },
  'landing:ap-calculus-ab-practice-questions': {
    title: 'Questões de AP Calculus AB (múltipla escolha) com respostas | CalmExam Math Practice',
    description:
      'Questões grátis de AP Calculus AB em múltipla escolha, das 8 unidades, com respostas verificadas, passos resolvidos e os erros comuns de cada questão.',
    h1: 'Questões de prática de AP Calculus AB',
    lead: 'Questões de prática de AP Calculus AB em múltipla escolha de todas as unidades, de limites a equações diferenciais. Quinze ficam nesta página para você refazê-las; outras dez mudam todos os dias.',
    card: 'Questões de múltipla escolha das 8 unidades, com respostas verificadas.',
    crumb: 'Questões de prática de AP Calculus AB',
    set: { style: 'mcq', coreSeed: 3606, coreTitle: '15 questões de prática de AP Calculus AB', dailyTitle: 'Questões extras de AP Calculus AB de hoje' },
    sections: [
      {
        h: 'A seção de múltipla escolha de AP Calculus AB',
        p: [
          'A Seção I tem 45 questões de múltipla escolha em 1 hora e 45 minutos e vale metade da sua nota. A Parte A tem 30 questões em 60 minutos, sem calculadora. A Parte B tem 15 questões em 45 minutos, com calculadora gráfica.',
          'As questões de múltipla escolha premiam técnica rápida e precisa: derivadas e integrais limpas, leitura de gráficos e tabelas e saber qual regra se aplica.',
        ],
      },
      {
        h: 'O que as questões abordam',
        list: [
          'Limites e continuidade',
          'Derivação: definição e regras básicas, depois funções compostas, implícitas e inversas',
          'Aplicações contextuais da derivação, como taxas relacionadas e movimento',
          'Aplicações analíticas da derivação, como extremos e concavidade',
          'Integração e acúmulo de variação',
          'Equações diferenciais',
          'Aplicações da integração, como área e volume',
        ],
      },
    ],
    faqs: [
      {
        q: 'Quantas questões de múltipla escolha tem AP Calculus AB?',
        a: 'São 45 questões em 1 hora e 45 minutos: 30 sem calculadora e 15 com calculadora. A seção de múltipla escolha vale 50% da nota.',
      },
      {
        q: 'Estas questões cobrem todas as unidades de AP Calculus AB?',
        a: 'Sim. Há páginas de tópico para limites, derivadas, derivação implícita e de funções compostas, taxas relacionadas e movimento, aplicações de derivadas, integrais, área e volume, e equações diferenciais.',
      },
      {
        q: 'Devo chutar nas questões de múltipla escolha de AP Calculus?',
        a: 'Sim. Não há penalidade por respostas erradas, então nunca deixe uma questão em branco. Elimine as alternativas que puder e escolha entre as que sobrarem.',
      },
    ],
  },
  'landing:edexcel-a-level-maths-practice-questions': {
    title: 'Questões de A Level Maths Edexcel por tópico | CalmExam Math Practice',
    description:
      'Questões de A Level Maths Edexcel (9MA0) por tópico para Pure 1, Pure 2 e Statistics and Mechanics, com resoluções e links para as provas anteriores oficiais.',
    h1: 'Questões de prática de A Level Maths Edexcel',
    lead: 'Prática no estilo das provas anteriores de A Level Maths Edexcel (9MA0), organizada por tópico e prova. Toda questão tem resposta verificada e resolução. Para as provas reais, use os links da Pearson abaixo.',
    card: 'Prática por tópico para Pure 1, Pure 2 e Statistics and Mechanics.',
    crumb: 'A Level Maths Edexcel',
    set: { coreSeed: 3707, coreTitle: '15 questões de A Level Maths no estilo Edexcel', dailyTitle: 'Questões extras de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de A Level Maths Edexcel',
        list: [
          'Prova 1: Pure Mathematics 1 (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics 2 (2 horas, 100 pontos).',
          'Prova 3: Statistics and Mechanics (2 horas, 100 pontos). A Seção A é de estatística e a Seção B é de mecânica, 50 pontos cada.',
        ],
        p: ['Cada prova vale um terço do A Level. Tópicos de matemática pura podem aparecer em qualquer uma das duas provas de matemática pura, então pratique todos para as duas.'],
      },
      {
        h: 'Provas anteriores de A Level Maths Edexcel',
        p: [
          'A Pearson publica provas anteriores e critérios de correção do 9MA0 na página da qualificação. Nós não hospedamos essas provas. Use-as para praticar provas completas com o tempo marcado quando as questões por tópico daqui já estiverem automáticas.',
        ],
        links: [{ label: 'Provas anteriores e especificação de A Level Mathematics Edexcel (Pearson)', href: EDEXCEL_URL }],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Estas são questões de provas anteriores da Edexcel?',
        a: 'Não. São questões originais no estilo das provas da Edexcel, cada uma gerada com a própria resolução. As provas anteriores e os critérios de correção estão no site da Pearson.',
      },
      {
        q: 'Quais tópicos estão na Prova 3 da Edexcel?',
        a: 'A Prova 3 cobre estatística (amostragem, dados, probabilidade, as distribuições binomial e normal e testes de hipóteses) e mecânica (cinemática, forças, leis de Newton e momentos).',
      },
      {
        q: 'Preciso de calculadora no A Level Maths Edexcel?',
        a: 'Sim. A calculadora é permitida nas três provas. Consulte as regras da banca para saber quais modelos são permitidos.',
      },
    ],
  },
  'landing:aqa-a-level-maths-practice-questions': {
    title: 'Questões de A Level Maths AQA por tópico | CalmExam Math Practice',
    description:
      'Questões de A Level Maths AQA (7357) por tópico para as Provas 1, 2 e 3: matemática pura, mecânica e estatística, com resoluções e links para as provas anteriores da AQA.',
    h1: 'Questões de prática de A Level Maths AQA',
    lead: 'Prática no estilo das provas anteriores de A Level Maths AQA (7357), organizada por tópico e prova, com resposta verificada e resolução para cada questão. Para as provas reais, use os links da AQA abaixo.',
    card: 'Prática por tópico para as Provas 1, 2 e 3 da AQA.',
    crumb: 'A Level Maths AQA',
    set: { coreSeed: 3808, coreTitle: '15 questões de A Level Maths no estilo AQA', dailyTitle: 'Questões extras de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de A Level Maths AQA',
        list: [
          'Prova 1: matemática pura (2 horas, 100 pontos).',
          'Prova 2: matemática pura e mecânica (2 horas, 100 pontos).',
          'Prova 3: matemática pura e estatística (2 horas, 100 pontos).',
        ],
        p: ['Cada prova vale um terço do A Level, e a matemática pura pode aparecer nas três, então mantenha esses tópicos em dia até a Prova 3.'],
      },
      {
        h: 'Provas anteriores de A Level Maths AQA',
        p: ['A AQA publica provas anteriores, critérios de correção e relatórios dos examinadores em seu site. Nós não hospedamos essas provas. Os relatórios dos examinadores são especialmente úteis: eles listam os erros que mais custaram pontos aos alunos.'],
        links: [
          { label: 'Provas anteriores e critérios de correção da AQA', href: AQA_URL },
          { label: 'Especificação de A Level Mathematics (7357) da AQA', href: AQA_SPEC_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Estas são questões de provas anteriores da AQA?',
        a: 'Não. São questões originais no estilo do A Level Maths da AQA, cada uma com a própria resolução. As provas anteriores, os critérios de correção e os relatórios dos examinadores estão no site da AQA.',
      },
      {
        q: 'Onde fica a mecânica no A Level Maths da AQA?',
        a: 'A mecânica está na Seção B da Prova 2, depois da matemática pura da Seção A. A estatística está na Seção B da Prova 3.',
      },
      {
        q: 'As provas da AQA fornecem fórmulas?',
        a: 'A AQA fornece um caderno de fórmulas e tabelas estatísticas na prova. Muitos resultados básicos, como a fórmula de Bhaskara e as propriedades dos logaritmos, não estão nele, então aprenda-os.',
      },
    ],
  },
  'landing:ocr-a-level-maths-practice-questions': {
    title: 'Questões de A Level Maths OCR (OCR A e MEI) | CalmExam Math Practice',
    description:
      'Questões de A Level Maths OCR por tópico para OCR A (H240) e OCR MEI (H640): matemática pura, estatística e mecânica, com resoluções e links para as provas anteriores oficiais.',
    h1: 'Questões de prática de A Level Maths OCR',
    lead: 'Prática no estilo das provas anteriores de A Level Maths A (H240) e Maths B MEI (H640) da OCR, organizada por tópico, com resposta verificada e resolução para cada questão. Para as provas reais, use os links da OCR abaixo.',
    card: 'Prática por tópico para OCR A (H240) e OCR MEI (H640).',
    crumb: 'A Level Maths OCR',
    set: { coreSeed: 3909, coreTitle: '15 questões de A Level Maths no estilo OCR', dailyTitle: 'Questões extras de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de A Level Maths A (H240) da OCR',
        list: [
          'Prova 1: Pure Mathematics (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics and Statistics (2 horas, 100 pontos).',
          'Prova 3: Pure Mathematics and Mechanics (2 horas, 100 pontos).',
        ],
      },
      {
        h: 'Provas de A Level Maths B MEI (H640) da OCR',
        list: [
          'Prova 1: Pure Mathematics and Mechanics (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics and Statistics (2 horas, 100 pontos).',
          'Prova 3: Pure Mathematics and Comprehension (2 horas, 75 pontos), que inclui questões sobre um artigo impresso em um encarte entregue com a prova.',
        ],
        p: ['As duas especificações da OCR compartilham o mesmo conteúdo comum das outras bancas, então todas as questões desta página servem para OCR A e OCR MEI.'],
      },
      {
        h: 'Provas anteriores de A Level Maths OCR',
        p: ['A OCR publica provas anteriores e critérios de correção na página de cada qualificação. Nós não hospedamos essas provas.'],
        links: [
          { label: 'Provas anteriores de A Level Mathematics A (H240) da OCR', href: OCR_A_URL },
          { label: 'Provas anteriores de A Level Mathematics B MEI (H640) da OCR', href: OCR_MEI_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre o A Level Maths OCR A e o OCR MEI?',
        a: 'Os dois cobrem o mesmo conteúdo comum. A diferença está na organização das provas: o OCR MEI combina mecânica com matemática pura na Prova 1 e tem uma prova de compreensão baseada em um artigo entregue junto com a prova.',
      },
      {
        q: 'Estas são questões de provas anteriores da OCR?',
        a: 'Não. São questões originais no estilo do A Level Maths da OCR, cada uma com a própria resolução. As provas anteriores e os critérios de correção estão no site da OCR.',
      },
      {
        q: 'Como me preparo para a prova de compreensão do OCR MEI?',
        a: 'Mantenha sua matemática pura afiada, já que a maior parte da Prova 3 é de matemática pura. Para a parte de compreensão, pratique com tarefas de compreensão de provas anteriores, para se acostumar a ler um artigo matemático novo e responder a perguntas sobre ele com o tempo contado.',
      },
    ],
  },
};
