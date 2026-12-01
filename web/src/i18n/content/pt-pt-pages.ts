// pt-pt hub (`hub:<examId>`) and landing (`landing:<slug>`) overrides; partials of HubCopy / Landing.
const EDEXCEL_URL = 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html';
const AQA_URL = 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes';
const AQA_SPEC_URL = 'https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357';
const OCR_A_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/';
const OCR_MEI_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/';
const AP_FRQ_URL = 'https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions';

const BOARD_SHARED = {
  h: 'Como usar estas perguntas em conjunto com os exames de anos anteriores',
  list: [
    'Começa por um tópico de cada vez na respetiva página, até o método se tornar rotina.',
    'Depois faz aqui um conjunto variado, em papel, sem apontamentos.',
    'Quando um tópico estiver sólido, faz um exame completo de anos anteriores do teu organismo de exames, com tempo limitado, e corrige-o com o critério de classificação oficial.',
    'Leva cada ponto perdido de volta à página do tópico correspondente e treina de novo essa competência.',
  ],
};

export const PTPT_PAGES: Record<string, unknown> = {
  'hub:sat': {
    title: 'Teste de treino de SAT Math: perguntas e respostas grátis | CalmExam SAT Math',
    description:
      'Teste de treino de SAT Math grátis: 15 perguntas principais em 16 tópicos e 10 novas todos os dias. Verifica as respostas de imediato e consulta passos verificados e armadilhas comuns.',
    h1: 'Teste de treino de SAT Math',
    lead: 'Quinze perguntas principais de SAT Math sobre álgebra, matemática avançada, resolução de problemas e geometria, mais dez novas todos os dias. Escolhe uma resposta para a verificar de imediato e depois consulta a resposta verificada, os passos e as armadilhas que apanham a maioria dos alunos.',
    level: 'Ensino secundário',
    coreTitle: 'Teste de treino de SAT Math: 15 perguntas principais',
    dailyTitle: 'Conjunto de treino de SAT Math de hoje',
    about: {
      h: 'Como funciona este treino de SAT Math',
      p: [
        'Todas as perguntas desta página vêm de um gerador que constrói o problema e a respetiva resposta em conjunto, por isso a resposta é calculada, não escrita à mão. É por isso que podemos dizer que cada resposta é “verificada”: os números da pergunta, as quatro opções e os passos resolvidos vêm todos da mesma fonte.',
        'O conjunto principal acima mantém-se igual, para o poderes repetir e acompanhar o teu progresso. O conjunto diário abaixo muda todos os dias. Em conjunto, cobrem as competências avaliadas pelo Digital SAT: equações do 1.º grau, funções e inequações, sistemas, equações do 2.º grau e funções não lineares, razões e percentagens, crescimento exponencial, probabilidade e dados, circunferências, triângulos, trigonometria, e áreas e volumes. Queres mais? Carrega em “Novo conjunto”.',
      ],
    },
    facts: [
      { k: 'Formato', v: 'Digital SAT Math: 2 módulos adaptativos, 44 perguntas, 70 minutos' },
      { k: 'Nota', v: 'De 200 a 800 na secção de Matemática' },
      { k: 'Calculadora', v: 'Permitida em todas as perguntas (Desmos incorporado)' },
      { k: 'Tipos de pergunta', v: 'Maioritariamente de escolha múltipla, mais algumas de resposta produzida pelo aluno' },
    ],
    howTo: [
      'Faz primeiro o conjunto sem apontamentos, como farias no dia do exame.',
      'Lê os passos de cada pergunta que falhares, mesmo as que “quase” acertaste.',
      'Usa a lista de armadilhas: a maior parte dos pontos perdidos vem dos mesmos poucos deslizes.',
      'Treina o teu tópico mais fraco na respetiva página até te parecer rotina.',
    ],
    faqs: [
      {
        q: 'Este teste de treino de SAT Math é gratuito?',
        a: 'Sim. Os conjuntos de treino em calmexam.com são gratuitos e não exigem conta. Tens 15 perguntas principais que ficam na página, 10 novas perguntas de SAT Math por dia e tantos conjuntos extra quantos quiseres com o botão Novo conjunto.',
      },
      {
        q: 'Estas são perguntas reais do SAT?',
        a: 'Não. São perguntas de treino originais, escritas para corresponder às competências e ao estilo do Digital SAT Math. As perguntas oficiais de anos anteriores pertencem ao College Board; usa os testes de treino gratuitos do Bluebook, em conjunto com o CalmExam, para treinares com o tempo de um teste completo.',
      },
      {
        q: 'Como sei que as respostas estão corretas?',
        a: 'Cada pergunta é produzida por um gerador que calcula a resposta e os passos a partir dos mesmos números que usa na pergunta. Nada é escrito à mão, por isso a resposta nunca pode ficar dessincronizada da pergunta.',
      },
      {
        q: 'Como devo usar um teste de treino para subir a minha nota de SAT Math?',
        a: 'Pratica um pouco todos os dias, revê cada resposta errada com os passos e dedica a maior parte do tempo aos teus dois ou três tópicos mais fracos. Sessões curtas diárias valem mais do que sessões longas ocasionais.',
      },
      {
        q: 'Quantas perguntas tem a secção de SAT Math?',
        a: 'A secção de Digital SAT Math tem 44 perguntas em dois módulos adaptativos de 22 perguntas, com 35 minutos por módulo. A maioria é de escolha múltipla e cerca de um quarto são respostas produzidas pelo aluno, em que escreves a resposta.',
      },
      {
        q: 'Posso usar calculadora?',
        a: 'Sim. No Digital SAT é permitida calculadora em toda a secção de Matemática, e aqui também. Muitas perguntas continuam a ser mais rápidas com álgebra, por isso os passos mostram o caminho mais curto.',
      },
    ],
    topicNoun: 'exercícios de treino',
  },
  'hub:ap-calc-ab': {
    title: 'Teste de treino e perguntas de AP Calculus AB (grátis) | CalmExam Math Practice',
    description:
      'Teste de treino de AP Calculus AB grátis: 15 perguntas principais e 10 novas por dia, com as 8 unidades e perguntas ao estilo FRQ, cada uma com resposta verificada e passos.',
    h1: 'Teste de treino de AP Calculus',
    lead: 'Quinze perguntas de treino principais de AP Calculus AB, mais dez novas todos os dias, dos limites às equações diferenciais. Verifica cada resposta de imediato e estuda a resolução verificada, passo a passo, com as armadilhas que os corretores mais veem.',
    level: 'Ensino secundário (AP)',
    coreTitle: 'Teste de treino de AP Calculus AB: 15 perguntas principais',
    dailyTitle: 'Conjunto de treino de AP Calculus AB de hoje',
    about: {
      h: 'Como funciona este treino de AP Calculus',
      p: [
        'Cada pergunta é gerada em conjunto com a resposta e a resolução completa, por isso todas as respostas são verificadas por construção. As perguntas cobrem o curso de Calculus AB: limites e continuidade, regras de derivação, derivação implícita e de funções compostas, taxas relacionadas e movimento, aplicações das derivadas, integrais e Teorema Fundamental, áreas e volumes, e equações diferenciais.',
        'Usa-as como aquecimento para a secção de escolha múltipla e resolve em papel, primeiro, as perguntas ao estilo de resposta aberta (taxas, acumulação, movimento de partículas e tabelas). O conjunto principal é fixo; o conjunto diário abaixo muda todos os dias, e “Novo conjunto” dá-te mais a qualquer momento.',
      ],
    },
    facts: [
      { k: 'Duração do exame', v: '3 horas e 15 minutos' },
      { k: 'Secção I', v: '45 perguntas de escolha múltipla (partes com e sem calculadora)' },
      { k: 'Secção II', v: '6 perguntas de resposta aberta' },
      { k: 'Nota', v: 'De 1 a 5; geralmente realizado em maio' },
    ],
    howTo: [
      'Escreve cada derivada ou integral antes de olhares para as opções.',
      'Em cada erro, encontra o passo exato em que a tua resolução se afastou dos passos verificados.',
      'Atenção aos deslizes clássicos: fatores da regra da cadeia, sinais e esquecer-se de calcular o valor.',
      'Alterna os tópicos: limites, derivadas, aplicações, integrais.',
    ],
    faqs: [
      {
        q: 'Este teste de treino de AP Calculus é gratuito?',
        a: 'Sim. Todos os conjuntos de treino em calmexam.com são gratuitos e não exigem registo. Tens 15 perguntas principais, 10 novas perguntas de AP Calculus AB por dia e conjuntos extra ilimitados.',
      },
      {
        q: 'Estas são perguntas oficiais de AP Calculus?',
        a: 'Não. São perguntas originais, escritas para as competências do curso de AP Calculus AB. As perguntas de resposta aberta divulgadas pelo College Board são um excelente complemento para treinar a escrita ao estilo do exame.',
      },
      {
        q: 'Há treino de resposta aberta (FRQ) de AP Calculus AB?',
        a: 'Sim. A página de FRQ de AP Calc AB tem perguntas ao estilo de resposta aberta sobre taxas e acumulação, movimento de partículas e dados em tabela. São de escolha múltipla para poderes verificá-las de imediato, mas resolve cada uma em papel primeiro, como farias na Secção II.',
      },
      {
        q: 'Isto cobre o AP Calculus BC?',
        a: 'Os conjuntos destinam-se ao Calculus AB. Os tópicos de AB são também a primeira parte de BC, por isso os alunos de BC podem usá-los para limites, derivadas e integrais, mas as séries e os tópicos paramétricos ainda não estão cobertos.',
      },
      {
        q: 'Porque é que as respostas vêm com armadilhas?',
        a: 'A maior parte dos pontos perdidos em cálculo vem de alguns deslizes repetidos, como esquecer a derivada da função interior na regra da cadeia. Ver a armadilha comum ao lado dos passos corretos ajuda-te a identificar o teu próprio padrão.',
      },
    ],
    topicNoun: 'exercícios de treino',
  },
  'hub:a-level': {
    title: 'Perguntas de treino de A-Level Maths por tópico (grátis) | CalmExam Math Practice',
    description:
      'Perguntas de treino de A-Level Maths grátis por tópico: matemática pura, estatística e mecânica para Edexcel, AQA e OCR. 15 perguntas principais e 10 por dia, com resoluções.',
    h1: 'Perguntas de treino de A-Level Maths',
    lead: 'Quinze perguntas principais de A-Level Maths sobre matemática pura, estatística e mecânica, mais dez novas todos os dias. Escolhe uma resposta para a verificar e depois acompanha a resolução verificada e as armadilhas habituais.',
    level: 'A-Level (Reino Unido, Year 12–13)',
    coreTitle: 'Perguntas de treino de A-Level Maths: 15 perguntas principais',
    dailyTitle: 'Perguntas de treino de A-Level Maths de hoje',
    about: {
      h: 'Como funcionam estas perguntas de A-Level Maths',
      p: [
        'Cada pergunta é construída por um gerador que calcula a resposta e a resolução a partir dos mesmos valores que usa na pergunta, por isso o critério de classificação é sempre coerente com a pergunta. Os tópicos seguem o conteúdo comum usado pelos principais organismos de exames do Reino Unido: álgebra, demonstração, derivação, integração, exponenciais, logaritmos e modelação exponencial, sucessões e séries, trigonometria, geometria analítica, vetores, estatística e mecânica SUVAT.',
        'O exame real é escrito, não de escolha múltipla, por isso usa as quatro opções como uma verificação rápida: resolve primeiro em papel, depois escolhe a resposta correspondente e compara o teu método com os passos verificados.',
      ],
    },
    facts: [
      { k: 'Provas', v: 'Geralmente 3 provas de 2 horas (confirma com o teu organismo de exames)' },
      { k: 'Conteúdo', v: 'Matemática pura, mais estatística e mecânica' },
      { k: 'Classificações', v: 'De A* a E' },
      { k: 'Organismos de exames', v: 'Edexcel, AQA, OCR e outros partilham o conteúdo comum' },
    ],
    howTo: [
      'Resolve primeiro em papel e só depois confirma com as opções.',
      'Compara o teu método linha a linha com a resolução apresentada.',
      'Regista os deslizes recorrentes (sinais, leis dos logaritmos, limites de integração).',
      'Mistura perguntas de matemática pura e de mecânica, como fazem as provas.',
    ],
    faqs: [
      {
        q: 'Estas perguntas de treino de A-Level Maths são gratuitas?',
        a: 'Sim. São gratuitas e sem registo. Há 15 perguntas principais, 10 novas perguntas por dia, e podes gerar tantos conjuntos extra quantos quiseres.',
      },
      {
        q: 'Que organismo de exames estas perguntas seguem?',
        a: 'Seguem o conteúdo comum aos principais organismos (Edexcel, AQA, OCR). Consulta sempre a especificação e os exames de anos anteriores do teu organismo para veres a formulação exata e os critérios de classificação.',
      },
      {
        q: 'Têm perguntas de treino para o meu organismo de exames?',
        a: 'Sim. Há páginas separadas para Edexcel, AQA e OCR (incluindo OCR MEI) que explicam cada prova e ligam aos exames oficiais de anos anteriores no site do organismo. As perguntas em si cobrem o conteúdo comum, por isso servem para todos.',
      },
      {
        q: 'Estas perguntas vêm de exames de anos anteriores?',
        a: 'Não. Todas as perguntas são originais e geradas com a sua própria resolução. Os exames de anos anteriores do teu organismo continuam a ser o melhor treino para provas completas com tempo limitado.',
      },
      {
        q: 'Porque é que são de escolha múltipla, se o exame de A-Level é escrito?',
        a: 'As opções permitem-te verificar a resposta de imediato em qualquer dispositivo. Trata-as como uma verificação: resolve primeiro em papel e depois compara a tua resolução com os passos verificados.',
      },
    ],
    topicNoun: 'questões de treino',
  },

  'landing:sat-math-questions': {
    title: 'Perguntas de SAT Math: perguntas de treino grátis com respostas | CalmExam SAT Math',
    description:
      'Perguntas de treino de SAT Math grátis com respostas verificadas e passos resolvidos. Perguntas de exemplo dos 4 domínios do Digital SAT Math e quantas perguntas tem o teste.',
    h1: 'Perguntas de SAT Math com respostas',
    lead: 'Perguntas de exemplo de SAT Math de todos os domínios de conteúdo, cada uma com resposta verificada, passos resolvidos e o deslize que apanha a maioria dos alunos. Quinze perguntas ficam nesta página; outras dez mudam todos os dias.',
    card: 'Perguntas de exemplo dos quatro domínios do Digital SAT Math, com respostas.',
    crumb: 'Perguntas de SAT Math',
    set: { coreSeed: 3101, coreTitle: 'Perguntas de treino de SAT Math: 15 exemplos', dailyTitle: 'Perguntas extra de SAT Math de hoje' },
    sections: [
      {
        h: 'Quantas perguntas tem o SAT Math?',
        p: [
          'A secção de Digital SAT Math tem 44 perguntas divididas em dois módulos de 22. Tens 35 minutos para cada módulo, 70 minutos no total. O teste é adaptativo: o teu desempenho no primeiro módulo decide se o segundo módulo é mais fácil ou mais difícil.',
          'Cerca de três quartos das perguntas são de escolha múltipla com quatro opções. As restantes são respostas produzidas pelo aluno, em que escreves a tua própria resposta. É permitida calculadora em todas as perguntas, e a calculadora gráfica Desmos está incorporada na aplicação do teste.',
        ],
      },
      {
        h: 'O que abrangem as perguntas de SAT Math',
        p: ['O College Board agrupa as perguntas de SAT Math em quatro domínios de conteúdo. Aproximadamente:'],
        list: [
          'Álgebra (cerca de 35%): equações do 1.º grau, funções lineares, sistemas de equações e inequações lineares.',
          'Matemática Avançada (cerca de 35%): equações do 2.º grau, funções não lineares, modelos exponenciais e expressões equivalentes.',
          'Resolução de Problemas e Análise de Dados (cerca de 15%): razões, taxas, percentagens, probabilidade e leitura de dados.',
          'Geometria e Trigonometria (cerca de 15%): áreas e volumes, triângulos retângulos, trigonometria e circunferências.',
        ],
      },
      {
        h: 'Como praticar perguntas de SAT Math',
        list: [
          'Faz as 15 perguntas de exemplo acima sem apontamentos e conta quantas acertas à primeira.',
          'Abre os passos de cada erro e encontra a linha exata em que a tua resolução falhou.',
          'Passa à página do tópico das perguntas que falhaste duas vezes e depois volta a tentar os exemplos.',
          'Para um conjunto mais difícil, experimenta as perguntas difíceis de SAT Math; para aquecer, começa pelas fáceis.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Quantas perguntas tem a secção de SAT Math?',
        a: 'Tem 44 perguntas em dois módulos de 22, com 35 minutos por módulo. A maioria é de escolha múltipla; cerca de um quarto pede-te que escrevas a tua própria resposta.',
      },
      {
        q: 'Estas são perguntas reais de SAT Math?',
        a: 'Não. São perguntas originais, escritas para corresponder às competências e ao estilo do Digital SAT. Para perguntas oficiais, usa os testes de treino completos e gratuitos da aplicação Bluebook do College Board.',
      },
      {
        q: 'Onde posso encontrar mais perguntas de exemplo de SAT Math?',
        a: 'Cada uma das 16 páginas de tópicos de SAT Math tem 15 perguntas principais mais um conjunto diário, e o botão Novo conjunto gera as que quiseres. A página do teste de treino de SAT Math mistura todos os tópicos.',
      },
      {
        q: 'O que é uma boa nota de SAT Math?',
        a: 'As notas por secção vão de 200 a 800. O que é bom depende dos teus objetivos: consulta o intervalo dos 50% intermédios publicado pelas universidades a que te candidatas e aponta ao topo desse intervalo.',
      },
    ],
  },
  'landing:hard-sat-math-questions': {
    title: 'Perguntas difíceis de SAT Math: treino grátis com resoluções | CalmExam SAT Math',
    description:
      'Perguntas difíceis de SAT Math para quem aponta a 700 ou mais: perguntas de desafio de álgebra, matemática avançada, dados e geometria com respostas e passos verificados.',
    h1: 'Perguntas difíceis de SAT Math',
    lead: 'Perguntas de SAT Math de nível desafiante, do tipo que aparece no segundo módulo, mais difícil. Cada pergunta tem resposta verificada e passos completos, para que um erro se transforme numa lição e não num palpite.',
    card: 'Perguntas de desafio para o segundo módulo mais difícil, com resoluções.',
    crumb: 'Perguntas difíceis de SAT Math',
    set: { difficulty: [3], coreSeed: 3202, coreTitle: '15 perguntas difíceis de SAT Math', dailyTitle: 'Perguntas difíceis de SAT Math de hoje' },
    sections: [
      {
        h: 'O que torna difícil uma pergunta de SAT Math',
        p: [
          'As perguntas difíceis de SAT Math raramente exigem matemática nova. Escondem uma competência conhecida atrás de um passo extra: um sistema com um parâmetro, uma equação do 2.º grau que tens de reescrever antes de leres o vértice, uma variação percentual aplicada duas vezes, ou um problema de enunciado em que tens de decidir o que significa a variável.',
          'No Digital SAT, ir bem no primeiro módulo encaminha-te para um segundo módulo mais difícil. É aí que surgem estas perguntas, e valem o mesmo que qualquer outra.',
        ],
      },
      {
        h: 'Estratégias para perguntas difíceis',
        list: [
          'Escreve o que a pergunta realmente pede. Muitas perguntas difíceis pedem uma expressão como 2x + 3, não x.',
          'Traduz as palavras numa equação antes de mexeres nos números.',
          'Usa o Desmos para verificar: representa os dois membros, ou representa um sistema e lê a interseção.',
          'Substitui uma opção na equação quando a álgebra se alongar. Uma opção errada costuma falhar depressa.',
          'Se estiveres preso há mais de um minuto, marca a pergunta, avança e volta depois. Todas as perguntas valem o mesmo.',
        ],
      },
    ],
    faqs: [
      {
        q: 'As perguntas difíceis de SAT Math valem mais pontos?',
        a: 'Nenhuma pergunta vale mais do que outra. Mas chegar ao segundo módulo, mais difícil, é o que torna possível o topo da escala de 200 a 800, por isso acertar nas perguntas difíceis conta para uma nota de 700 ou mais.',
      },
      {
        q: 'De que tópicos vêm as perguntas mais difíceis de SAT Math?',
        a: 'A maioria vem de Matemática Avançada e Álgebra: equações do 2.º grau, sistemas sem solução ou com infinitas soluções, funções não lineares e modelos exponenciais. As perguntas difíceis de geometria costumam combinar circunferências ou triângulos com álgebra.',
      },
      {
        q: 'Como devo praticar perguntas difíceis de SAT Math?',
        a: 'Fá-las primeiro sem limite de tempo e lê os passos de cada erro; depois repete as mesmas 15 perguntas principais alguns dias mais tarde. A rapidez vem depois de o método ser fiável.',
      },
    ],
  },
  'landing:easy-sat-math-questions': {
    title: 'Perguntas fáceis de SAT Math: treino de aquecimento com respostas | CalmExam SAT Math',
    description:
      'Perguntas fáceis de SAT Math para ganhar confiança: equações do 1.º grau, percentagens, razões, geometria e dados de aquecimento, cada uma com resposta e passos verificados.',
    h1: 'Perguntas fáceis de SAT Math',
    lead: 'Perguntas de aquecimento de SAT Math que ajudam a ganhar rapidez e confiança. São os pontos que nunca deves perder no dia do teste, por isso compensa torná-los automáticos.',
    card: 'Perguntas de aquecimento para ganhar rapidez e confiança antes de conjuntos mais difíceis.',
    crumb: 'Perguntas fáceis de SAT Math',
    set: { difficulty: [1], coreSeed: 3303, coreTitle: '15 perguntas fáceis de SAT Math', dailyTitle: 'Perguntas fáceis de SAT Math de hoje' },
    sections: [
      {
        h: 'Porque é que as perguntas fáceis importam',
        p: [
          'Todas as perguntas de SAT Math valem o mesmo, e o primeiro módulo decide a dificuldade do segundo. Descuidos em perguntas fáceis custam mais do que parece, porque podem manter-te no segundo módulo mais fácil.',
          'O objetivo com as perguntas fáceis é rapidez sem erros, para ganhares tempo para as mais difíceis.',
        ],
      },
      {
        h: 'Como usar esta página',
        list: [
          'Faz as 15 perguntas de seguida e cronometra-te.',
          'Aponta a acertar todas, em cerca de um minuto cada.',
          'Qualquer erro aqui é um padrão que vale a pena corrigir: abre os passos e as armadilhas.',
          'Quando este conjunto te parecer fácil, passa ao teste de treino de SAT Math e depois às perguntas difíceis.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Há perguntas fáceis na secção de SAT Math?',
        a: 'Sim. Cada módulo mistura perguntas fáceis, médias e difíceis. As mais fáceis tendem a ser diretas: resolver uma equação do 1.º grau, calcular uma percentagem, ler um valor numa tabela.',
      },
      {
        q: 'Devo saltar as perguntas fáceis para poupar tempo?',
        a: 'Não. As perguntas fáceis são os pontos mais rápidos que existem. Responde-lhes com cuidado e gasta o tempo que poupas nas mais difíceis.',
      },
      {
        q: 'O que devo praticar depois das perguntas fáceis de SAT Math?',
        a: 'Passa ao teste de treino misto de SAT Math e depois às perguntas difíceis. Se um tópico te continuar a causar problemas, treina-o na respetiva página.',
      },
    ],
  },
  'landing:desmos-sat-math': {
    title: 'Calculadora Desmos no SAT: como usar, 6 truques e treino | CalmExam SAT Math',
    description:
      'Como usar a calculadora Desmos incorporada no Digital SAT: 6 truques para equações, sistemas, equações do 2.º grau, cursores e regressão, quando não a usar e perguntas grátis para treinares.',
    h1: 'A calculadora Desmos do SAT: como a usar',
    lead: 'O Digital SAT tem a calculadora gráfica Desmos incorporada em toda a secção de Matemática. Bem usada, transforma álgebra longa numa verificação rápida. Aqui ficam seis truques de Desmos para o SAT, quando não a usar e perguntas para praticares.',
    card: 'Seis truques da calculadora Desmos do SAT para resolver e verificar perguntas mais depressa.',
    crumb: 'Calculadora Desmos do SAT',
    set: { difficulty: [2, 3], coreSeed: 3404, coreTitle: 'Pratica com o Desmos: 15 perguntas de SAT Math', dailyTitle: 'Perguntas extra de hoje para experimentar com o Desmos' },
    sections: [
      {
        h: 'Onde está o Desmos no SAT',
        p: [
          'Na aplicação de teste Bluebook, o botão da calculadora abre uma calculadora gráfica Desmos que podes usar em todas as perguntas de Matemática. Também podes levar a tua própria calculadora aprovada, mas a incorporada é a mesma ferramenta com que podes treinar gratuitamente no site do Desmos.',
          'Treina com ela antes do dia do teste. Conhecer bem três ou quatro operações vale mais do que conhecer todas as funcionalidades.',
        ],
      },
      {
        h: 'Seis truques do Desmos no SAT que poupam tempo',
        list: [
          'Resolve uma equação representando os dois membros. Escreve o membro esquerdo como y = … e o direito como y = … e clica na interseção. A coordenada x é a solução.',
          'Resolve um sistema de equações. Escreve as duas equações exatamente como estão dadas (o Desmos aceita formas como 3x + 2y = 12) e clica no ponto onde as retas se cruzam.',
          'Lê uma equação do 2.º grau. Escreve a equação e clica no gráfico: o Desmos marca o vértice, os zeros e a ordenada na origem.',
          'Usa um cursor para uma constante desconhecida. Escreve uma equação com uma letra como k e acrescenta o cursor. Arrasta-o para veres que valor faz os gráficos tocarem-se, cruzarem-se ou nunca se encontrarem.',
          'Verifica uma opção. Representa a tua resposta, ou escreve a expressão com a resposta substituída, para a confirmares antes de avançares.',
          'Ajusta uma reta a dados. Põe os pontos numa tabela (colunas x₁ e y₁) e escreve y₁ ~ mx₁ + b. O Desmos dá-te a reta de melhor ajuste com m e b, que responde à maioria das perguntas sobre diagramas de dispersão e modelos.',
        ],
      },
      {
        h: 'Quando não usar o Desmos',
        p: [
          'Algumas perguntas são mais rápidas à mão: uma percentagem num só passo, uma razão simples ou ler um valor numa tabela. Outras pedem uma forma exata, como uma fração ou um radical, que um valor decimal no gráfico não mostra diretamente. Se consegues fazer a álgebra numa ou duas linhas, faz a álgebra e usa o Desmos para verificar.',
        ],
      },
      {
        h: 'Perguntas para experimentar com o Desmos',
        p: ['As perguntas desta página são de nível base e de desafio, e muitas delas, como sistemas, equações do 2.º grau, inequações e funções não lineares, podem ser resolvidas ou verificadas por via gráfica. Resolve cada uma e depois confirma-a no Desmos.'],
      },
    ],
    faqs: [
      {
        q: 'Posso usar o Desmos em toda a secção de SAT Math?',
        a: 'Sim. No Digital SAT é permitida calculadora em todas as perguntas de Matemática, e a calculadora gráfica Desmos está incorporada na aplicação Bluebook.',
      },
      {
        q: 'Onde se encontra a calculadora Desmos do SAT?',
        a: 'Na aplicação de teste Bluebook, clica no botão Calculadora, no topo de qualquer pergunta de Matemática. Para praticares antes do dia do teste, usa a calculadora gráfica Desmos gratuita online ou os testes de treino do Bluebook.',
      },
      {
        q: 'O Desmos do SAT é igual ao site gratuito do Desmos?',
        a: 'É a mesma calculadora gráfica, por isso treinar no site gratuito do Desmos cria os hábitos certos. Algumas funcionalidades podem diferir ligeiramente na aplicação do teste, por isso experimenta também nos testes de treino do Bluebook.',
      },
      {
        q: 'Que perguntas de SAT Math são mais fáceis de resolver com o Desmos?',
        a: 'Sistemas de equações, equações do 2.º grau (vértice e zeros), equações com a variável nos dois membros, inequações e perguntas sobre o ponto onde dois gráficos se encontram. As perguntas que exigem uma fração ou um radical exatos continuam a precisar de alguma álgebra.',
      },
    ],
  },
  'landing:ap-calc-ab-frq': {
    title: 'Treino de FRQ de AP Calc AB: perguntas de resposta aberta | CalmExam Math Practice',
    description:
      'Treino grátis de FRQ de AP Calculus AB: perguntas ao estilo de resposta aberta sobre taxas e acumulação, movimento de partículas e tabelas, com respostas verificadas e resolução completa.',
    h1: 'Treino de FRQ de AP Calc AB',
    lead: 'Perguntas de AP Calculus AB ao estilo de resposta aberta, sobre os três formatos que aparecem quase todos os anos: taxas e acumulação, movimento de partículas e dados em tabela. Resolve cada uma primeiro em papel e depois confirma com a resposta e os passos verificados.',
    card: 'Perguntas ao estilo de resposta aberta sobre taxas, movimento e tabelas, com resolução completa.',
    crumb: 'FRQ de AP Calc AB',
    set: { style: 'frq', coreSeed: 3505, coreTitle: '15 perguntas de AP Calc AB ao estilo de resposta aberta', dailyTitle: 'Perguntas extra ao estilo FRQ de hoje' },
    sections: [
      {
        h: 'Como funciona a secção de resposta aberta do AP Calculus AB',
        p: [
          'A Secção II do exame de AP Calculus AB tem 6 perguntas de resposta aberta em 90 minutos e vale metade da tua nota. A Parte A tem 2 perguntas em 30 minutos, com calculadora gráfica. A Parte B tem 4 perguntas em 60 minutos, sem calculadora.',
          'Cada pergunta tem várias alíneas e é cotada para 9 pontos. Os pontos vêm da montagem e do raciocínio, não apenas do número final, por isso o que escreves na resolução conta tanto como a resposta.',
        ],
      },
      {
        h: 'Os formatos de FRQ que vais encontrar',
        list: [
          'Taxas e acumulação: água, pessoas ou areia a entrar e a sair a taxas dadas. Integras uma taxa para obter uma quantidade e comparas taxas para decidir se a quantidade está a aumentar.',
          'Movimento de partículas: velocidade e posição. Calculas o deslocamento, a distância total, quando a partícula muda de sentido e se está a acelerar.',
          'Dados em tabela: valores de uma função em instantes irregulares. Estimas com somas de Riemann ou dos trapézios e com taxas de variação médias, e justificas com o Teorema do Valor Médio.',
          'Também frequentes: gráficos de f′, áreas e volumes, e equações diferenciais com campos de declives.',
        ],
      },
      {
        h: 'Como praticar FRQs de AP Calc AB',
        list: [
          'Escreve cada resposta como se um corretor a fosse ler: o integral com os seus limites e depois o valor com unidades.',
          'Justifica as respostas por palavras, por exemplo “porque v(t) passa de positiva a negativa em t = 3”.',
          'Faz em papel as 15 perguntas principais acima e confirma-as com a resolução verificada.',
          'Termina com perguntas divulgadas de exames anteriores, para treinar com tempo limitado.',
        ],
        links: [{ label: 'Perguntas de resposta aberta de AP Calculus AB de anos anteriores (College Board)', href: AP_FRQ_URL }],
      },
    ],
    faqs: [
      {
        q: 'Quantas FRQs tem o exame de AP Calculus AB?',
        a: 'Há 6 perguntas de resposta aberta em 90 minutos: 2 com calculadora na Parte A e 4 sem calculadora na Parte B. Em conjunto, valem 50% da nota do exame.',
      },
      {
        q: 'Onde posso encontrar as FRQs de AP Calc AB de 2026?',
        a: 'O College Board costuma publicar as perguntas de resposta aberta de cada ano, com os critérios de classificação, no AP Central depois do exame. Usa-as para treinar com tempo limitado quando os formatos desta página te parecerem familiares.',
      },
      {
        q: 'Porque é que estas perguntas ao estilo FRQ são de escolha múltipla?',
        a: 'Para poderes verificar a resposta de imediato em qualquer dispositivo. Trata as opções como uma verificação: escreve primeiro a resolução completa em papel e depois compara-a com os passos verificados.',
      },
      {
        q: 'Qual é o erro mais comum nas FRQs de AP Calc AB?',
        a: 'Falta de justificação e de unidades. Um número correto sem raciocínio, por exemplo sem análise de sinais para uma mudança de sentido, costuma valer apenas parte dos pontos.',
      },
    ],
  },
  'landing:ap-calculus-ab-practice-questions': {
    title: 'Perguntas de treino de AP Calculus AB (escolha múltipla) com respostas | CalmExam Math Practice',
    description:
      'Perguntas de treino de AP Calculus AB grátis em formato de escolha múltipla, das 8 unidades, com respostas verificadas, passos resolvidos e os erros comuns de cada pergunta.',
    h1: 'Perguntas de treino de AP Calculus AB',
    lead: 'Perguntas de treino de AP Calculus AB de escolha múltipla, de todas as unidades, dos limites às equações diferenciais. Quinze ficam nesta página para as poderes repetir; outras dez mudam todos os dias.',
    card: 'Perguntas de escolha múltipla das 8 unidades, com respostas verificadas.',
    crumb: 'Perguntas de treino de AP Calculus AB',
    set: { style: 'mcq', coreSeed: 3606, coreTitle: '15 perguntas de treino de AP Calculus AB', dailyTitle: 'Perguntas extra de AP Calculus AB de hoje' },
    sections: [
      {
        h: 'A secção de escolha múltipla do AP Calculus AB',
        p: [
          'A Secção I tem 45 perguntas de escolha múltipla em 1 hora e 45 minutos e vale metade da tua nota. A Parte A tem 30 perguntas em 60 minutos, sem calculadora. A Parte B tem 15 perguntas em 45 minutos, com calculadora gráfica.',
          'As perguntas de escolha múltipla premeiam uma técnica rápida e rigorosa: derivadas e integrais limpos, leitura de gráficos e tabelas, e identificar que regra se aplica.',
        ],
      },
      {
        h: 'O que abrangem as perguntas',
        list: [
          'Limites e continuidade',
          'Derivação: definição e regras básicas, depois funções compostas, implícitas e inversas',
          'Aplicações contextuais da derivação, como taxas relacionadas e movimento',
          'Aplicações analíticas da derivação, como extremos e concavidade',
          'Integração e acumulação de variação',
          'Equações diferenciais',
          'Aplicações da integração, como áreas e volumes',
        ],
      },
    ],
    faqs: [
      {
        q: 'Quantas perguntas de escolha múltipla tem o AP Calculus AB?',
        a: 'Há 45 perguntas em 1 hora e 45 minutos: 30 sem calculadora e 15 com calculadora. A secção de escolha múltipla vale 50% da nota.',
      },
      {
        q: 'Estas perguntas cobrem todas as unidades do AP Calculus AB?',
        a: 'Sim. Há páginas de tópicos para limites, derivadas, derivação implícita e de funções compostas, taxas relacionadas e movimento, aplicações das derivadas, integrais, áreas e volumes, e equações diferenciais.',
      },
      {
        q: 'Devo arriscar nas perguntas de escolha múltipla de AP Calculus?',
        a: 'Sim. Não há penalização por respostas erradas, por isso nunca deixes uma pergunta em branco. Elimina as opções que conseguires e escolhe entre as que restarem.',
      },
    ],
  },
  'landing:edexcel-a-level-maths-practice-questions': {
    title: 'Perguntas de treino de Edexcel A Level Maths por tópico | CalmExam Math Practice',
    description:
      'Perguntas de treino de Edexcel A Level Maths (9MA0) por tópico para Pure 1, Pure 2 e Statistics and Mechanics, com resoluções e ligações para os exames oficiais de anos anteriores.',
    h1: 'Perguntas de treino de Edexcel A Level Maths',
    lead: 'Treino ao estilo dos exames de anos anteriores para Edexcel A Level Maths (9MA0), organizado por tópico e prova. Cada pergunta tem resposta verificada e resolução completa. Para as provas reais, usa as ligações para a Pearson abaixo.',
    card: 'Treino por tópico para Pure 1, Pure 2 e Statistics and Mechanics.',
    crumb: 'Edexcel A Level Maths',
    set: { coreSeed: 3707, coreTitle: '15 perguntas de A Level Maths ao estilo Edexcel', dailyTitle: 'Perguntas extra de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de Edexcel A Level Maths',
        list: [
          'Prova 1: Pure Mathematics 1 (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics 2 (2 horas, 100 pontos).',
          'Prova 3: Statistics and Mechanics (2 horas, 100 pontos). A Secção A é de estatística e a Secção B de mecânica, 50 pontos cada.',
        ],
        p: ['Cada prova vale um terço do A Level. Os tópicos de matemática pura podem aparecer em qualquer das duas provas de matemática pura, por isso treina todos para ambas.'],
      },
      {
        h: 'Exames de anos anteriores de Edexcel A Level Maths',
        p: [
          'A Pearson publica exames de anos anteriores e critérios de classificação do 9MA0 na página da qualificação. Nós não alojamos essas provas. Usa-as para treinar com tempo limitado quando as perguntas dos tópicos aqui te parecerem rotina.',
        ],
        links: [{ label: 'Exames de anos anteriores e especificação de Edexcel A Level Mathematics (Pearson)', href: EDEXCEL_URL }],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Estas são perguntas de exames de anos anteriores da Edexcel?',
        a: 'Não. São perguntas originais ao estilo das provas da Edexcel, cada uma gerada com a sua própria resolução. Os exames de anos anteriores e os critérios de classificação estão no site da Pearson.',
      },
      {
        q: 'Que tópicos saem na Prova 3 da Edexcel?',
        a: 'A Prova 3 abrange estatística (amostragem, dados, probabilidade, distribuições binomial e normal e testes de hipóteses) e mecânica (cinemática, forças, leis de Newton e momentos).',
      },
      {
        q: 'Preciso de calculadora para Edexcel A Level Maths?',
        a: 'Sim. É permitida calculadora nas três provas. Consulta as regras do organismo de exames para saberes que modelos são permitidos.',
      },
    ],
  },
  'landing:aqa-a-level-maths-practice-questions': {
    title: 'Perguntas de treino de AQA A Level Maths por tópico | CalmExam Math Practice',
    description:
      'Perguntas de treino de AQA A Level Maths (7357) por tópico para as Provas 1, 2 e 3: matemática pura, mecânica e estatística, com resoluções e ligações para os exames de anos anteriores da AQA.',
    h1: 'Perguntas de treino de AQA A Level Maths',
    lead: 'Treino ao estilo dos exames de anos anteriores para AQA A Level Maths (7357), organizado por tópico e prova, com resposta verificada e resolução completa em cada pergunta. Para as provas reais, usa as ligações da AQA abaixo.',
    card: 'Treino por tópico para as Provas 1, 2 e 3 da AQA.',
    crumb: 'AQA A Level Maths',
    set: { coreSeed: 3808, coreTitle: '15 perguntas de A Level Maths ao estilo AQA', dailyTitle: 'Perguntas extra de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de AQA A Level Maths',
        list: [
          'Prova 1: matemática pura (2 horas, 100 pontos).',
          'Prova 2: matemática pura e mecânica (2 horas, 100 pontos).',
          'Prova 3: matemática pura e estatística (2 horas, 100 pontos).',
        ],
        p: ['Cada prova vale um terço do A Level, e a matemática pura pode aparecer nas três, por isso mantém esses tópicos em dia até à Prova 3.'],
      },
      {
        h: 'Exames de anos anteriores de AQA A Level Maths',
        p: ['A AQA publica no seu site exames de anos anteriores, critérios de classificação e relatórios dos examinadores. Nós não alojamos essas provas. Os relatórios dos examinadores são especialmente úteis: listam os erros que mais pontos custaram aos alunos.'],
        links: [
          { label: 'Exames de anos anteriores e critérios de classificação da AQA', href: AQA_URL },
          { label: 'Especificação de AQA A Level Mathematics (7357)', href: AQA_SPEC_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Estas são perguntas de exames de anos anteriores da AQA?',
        a: 'Não. São perguntas originais ao estilo de AQA A Level Maths, cada uma com a sua própria resolução. Os exames de anos anteriores, os critérios de classificação e os relatórios dos examinadores estão no site da AQA.',
      },
      {
        q: 'Onde fica a mecânica em AQA A Level Maths?',
        a: 'A mecânica está na Secção B da Prova 2, depois da matemática pura da Secção A. A estatística está na Secção B da Prova 3.',
      },
      {
        q: 'As provas da AQA fornecem fórmulas?',
        a: 'A AQA fornece no exame um caderno de fórmulas e tabelas estatísticas. Muitos resultados essenciais, como a fórmula resolvente e as leis dos logaritmos, não constam dele, por isso tens de os saber.',
      },
    ],
  },
  'landing:ocr-a-level-maths-practice-questions': {
    title: 'Perguntas de treino de OCR A Level Maths (OCR A e MEI) | CalmExam Math Practice',
    description:
      'Perguntas de treino de OCR A Level Maths por tópico para OCR A (H240) e OCR MEI (H640): matemática pura, estatística e mecânica, com resoluções e ligações oficiais para exames de anos anteriores.',
    h1: 'Perguntas de treino de OCR A Level Maths',
    lead: 'Treino ao estilo dos exames de anos anteriores para OCR A Level Maths A (H240) e Maths B MEI (H640), organizado por tópico, com resposta verificada e resolução completa em cada pergunta. Para as provas reais, usa as ligações da OCR abaixo.',
    card: 'Treino por tópico para OCR A (H240) e OCR MEI (H640).',
    crumb: 'OCR A Level Maths',
    set: { coreSeed: 3909, coreTitle: '15 perguntas de A Level Maths ao estilo OCR', dailyTitle: 'Perguntas extra de A Level Maths de hoje' },
    sections: [
      {
        h: 'Provas de OCR A Level Maths A (H240)',
        list: [
          'Prova 1: Pure Mathematics (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics and Statistics (2 horas, 100 pontos).',
          'Prova 3: Pure Mathematics and Mechanics (2 horas, 100 pontos).',
        ],
      },
      {
        h: 'Provas de OCR A Level Maths B MEI (H640)',
        list: [
          'Prova 1: Pure Mathematics and Mechanics (2 horas, 100 pontos).',
          'Prova 2: Pure Mathematics and Statistics (2 horas, 100 pontos).',
          'Prova 3: Pure Mathematics and Comprehension (2 horas, 75 pontos), que inclui perguntas sobre um artigo impresso num encarte entregue com a prova.',
        ],
        p: ['As duas especificações da OCR partilham o mesmo conteúdo comum dos outros organismos, por isso todas as perguntas desta página servem para OCR A e OCR MEI.'],
      },
      {
        h: 'Exames de anos anteriores de OCR A Level Maths',
        p: ['A OCR publica exames de anos anteriores e critérios de classificação na página de cada qualificação. Nós não alojamos essas provas.'],
        links: [
          { label: 'Exames de anos anteriores de OCR A Level Mathematics A (H240)', href: OCR_A_URL },
          { label: 'Exames de anos anteriores de OCR A Level Mathematics B MEI (H640)', href: OCR_MEI_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre OCR A e OCR MEI A Level Maths?',
        a: 'Ambos abrangem o mesmo conteúdo comum. Diferem na organização das provas: o OCR MEI junta mecânica e matemática pura na Prova 1 e tem uma prova de compreensão baseada num artigo entregue com o exame.',
      },
      {
        q: 'Estas são perguntas de exames de anos anteriores da OCR?',
        a: 'Não. São perguntas originais ao estilo de OCR A Level Maths, cada uma com a sua própria resolução. Os exames de anos anteriores e os critérios de classificação estão no site da OCR.',
      },
      {
        q: 'Como me devo preparar para a prova de compreensão do OCR MEI?',
        a: 'Mantém a matemática pura afiada, já que a maior parte da Prova 3 é de matemática pura. Para a secção de compreensão, treina com tarefas de compreensão de anos anteriores, para te habituares a ler um artigo matemático novo e a responder a perguntas sobre ele sob pressão de tempo.',
      },
    ],
  },
};
