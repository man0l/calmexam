// es (neutral Latin American Spanish) hub (`hub:<examId>`) and landing (`landing:<slug>`) overrides; partials of HubCopy / Landing.
const EDEXCEL_URL = 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html';
const AQA_URL = 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes';
const AQA_SPEC_URL = 'https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357';
const OCR_A_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/';
const OCR_MEI_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/';
const AP_FRQ_URL = 'https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions';

const BOARD_SHARED = {
  h: 'Cómo usar estas preguntas junto con exámenes anteriores',
  list: [
    'Empieza con un tema a la vez en su página, hasta que el método te salga de forma natural.',
    'Después haz aquí un conjunto variado, en papel y sin consultar tus apuntes.',
    'Cuando un tema esté firme, resuelve un examen anterior completo de tu junta examinadora, con el tiempo marcado, y corrígelo con los criterios de calificación oficiales.',
    'Lleva cada punto perdido de vuelta a la página del tema correspondiente y practica esa habilidad otra vez.',
  ],
};

export const ES_PAGES: Record<string, unknown> = {
  'hub:sat': {
    title: 'Examen de práctica de SAT Math: preguntas y respuestas gratis | CalmExam SAT Math',
    description:
      'Examen de práctica gratis de SAT Math: 15 preguntas principales en 16 temas, más 10 nuevas al día. Revisa las respuestas al instante y consulta los pasos verificados y los errores comunes.',
    h1: 'Examen de práctica de SAT Math',
    lead: 'Quince preguntas principales de SAT Math sobre álgebra, matemática avanzada, resolución de problemas y geometría, más diez nuevas cada día. Elige una respuesta para revisarla al instante y mira la respuesta verificada, los pasos y los errores en los que cae la mayoría de los estudiantes.',
    level: 'Preparatoria / secundaria',
    coreTitle: 'Examen de práctica de SAT Math: 15 preguntas principales',
    dailyTitle: 'Conjunto de práctica de SAT Math de hoy',
    about: {
      h: 'Cómo funciona esta práctica de SAT Math',
      p: [
        'Cada pregunta de esta página viene de un generador que crea el problema y la respuesta juntos, así que la clave de respuestas se calcula, no se escribe a mano. Por eso podemos llamar “verificada” a cada respuesta: los números de la pregunta, las cuatro opciones y los pasos resueltos salen todos de la misma fuente.',
        'El conjunto principal de arriba no cambia, para que puedas repetirlo y seguir tu progreso. El conjunto diario de abajo cambia cada día. Juntos cubren las habilidades que evalúa el Digital SAT: ecuaciones lineales, funciones e desigualdades, sistemas de ecuaciones, ecuaciones cuadráticas y funciones no lineales, razones y porcentajes, crecimiento exponencial, probabilidad y datos, círculos, triángulos, trigonometría, y área y volumen. ¿Quieres más? Presiona “Nuevo conjunto”.',
      ],
    },
    facts: [
      { k: 'Formato', v: 'Digital SAT Math: 2 módulos adaptativos, 44 preguntas, 70 minutos' },
      { k: 'Puntaje', v: '200 a 800 en la sección de Matemáticas' },
      { k: 'Calculadora', v: 'Permitida en todas las preguntas (Desmos integrada)' },
      { k: 'Tipos de pregunta', v: 'Principalmente de opción múltiple, más algunas respuestas escritas por el estudiante' },
    ],
    howTo: [
      'Haz primero el conjunto sin apuntes, como lo harías el día del examen.',
      'Lee los pasos de cada error, incluso en las preguntas que “casi” aciertas.',
      'Usa la lista de errores comunes: la mayoría de los puntos perdidos vienen de unos pocos descuidos que se repiten.',
      'Practica tu tema más débil en su página hasta que te salga de forma natural.',
    ],
    faqs: [
      {
        q: '¿Este examen de práctica de SAT Math es gratis?',
        a: 'Sí. Los conjuntos de práctica en calmexam.com son gratis y no requieren cuenta. Tienes 15 preguntas principales que permanecen en la página, 10 preguntas nuevas de SAT Math cada día y todos los conjuntos extra que quieras con el botón Nuevo conjunto.',
      },
      {
        q: '¿Son preguntas reales del SAT?',
        a: 'No. Son preguntas de práctica originales, escritas para coincidir con las habilidades y el estilo del Digital SAT Math. Las preguntas oficiales de exámenes anteriores pertenecen a College Board; usa los exámenes de práctica gratuitos de Bluebook junto con CalmExam para practicar el manejo del tiempo de un examen completo.',
      },
      {
        q: '¿Cómo sé que las respuestas son correctas?',
        a: 'Cada pregunta la produce un generador que calcula la respuesta y los pasos con los mismos números que pone en el enunciado. Nada se escribe a mano, así que la clave de respuestas no puede quedar desfasada respecto de la pregunta.',
      },
      {
        q: '¿Cómo uso un examen de práctica para subir mi puntaje en SAT Math?',
        a: 'Practica un poco todos los días, revisa cada respuesta incorrecta con sus pasos y dedica la mayor parte del tiempo a tus dos o tres temas más débiles. Las sesiones cortas y diarias funcionan mejor que las largas de vez en cuando.',
      },
      {
        q: '¿Cuántas preguntas tiene la sección de SAT Math?',
        a: 'La sección de Digital SAT Math tiene 44 preguntas en dos módulos adaptativos de 22 preguntas, con 35 minutos por módulo. La mayoría es de opción múltiple y cerca de una cuarta parte son respuestas escritas por el estudiante, en las que tú escribes la respuesta.',
      },
      {
        q: '¿Puedo usar calculadora?',
        a: 'Sí. En el Digital SAT la calculadora está permitida en toda la sección de Matemáticas, y aquí también. Muchas preguntas siguen siendo más rápidas con álgebra, así que los pasos te muestran el camino más corto.',
      },
    ],
    topicNoun: 'preguntas de práctica',
  },
  'hub:ap-calc-ab': {
    title: 'Examen de práctica y preguntas de AP Calculus AB (gratis) | CalmExam Math Practice',
    description:
      'Examen de práctica gratis de AP Calculus AB: 15 preguntas principales más 10 nuevas al día, que cubren las 8 unidades y preguntas estilo FRQ, cada una con respuesta verificada y pasos.',
    h1: 'Examen de práctica de AP Calculus',
    lead: 'Quince preguntas principales de práctica de AP Calculus AB, más diez nuevas cada día, desde límites hasta ecuaciones diferenciales. Revisa cada respuesta al instante y estudia la solución verificada, paso a paso, con los errores que más aparecen al calificar.',
    level: 'Preparatoria / secundaria (AP)',
    coreTitle: 'Examen de práctica de AP Calculus AB: 15 preguntas principales',
    dailyTitle: 'Conjunto de práctica de AP Calculus AB de hoy',
    about: {
      h: 'Cómo funciona esta práctica de AP Calculus',
      p: [
        'Cada pregunta se genera junto con su respuesta y su resolución completa, así que toda respuesta queda verificada por construcción. Las preguntas cubren el curso de Calculus AB: límites y continuidad, reglas de derivación, derivación implícita y de funciones compuestas, razones de cambio relacionadas y movimiento, aplicaciones de las derivadas, integrales y el Teorema Fundamental, área y volumen, y ecuaciones diferenciales.',
        'Úsalas como calentamiento para la sección de opción múltiple y resuelve primero en papel las preguntas de estilo FRQ (razones de cambio, acumulación, movimiento de partículas y tablas). El conjunto principal es fijo; el conjunto diario de abajo cambia cada día, y “Nuevo conjunto” te da más preguntas en cualquier momento.',
      ],
    },
    facts: [
      { k: 'Duración del examen', v: '3 horas y 15 minutos' },
      { k: 'Sección I', v: '45 preguntas de opción múltiple (partes con y sin calculadora)' },
      { k: 'Sección II', v: '6 preguntas de desarrollo (FRQ)' },
      { k: 'Puntaje', v: '1 a 5; normalmente se presenta en mayo' },
    ],
    howTo: [
      'Escribe cada derivada o integral antes de mirar las opciones.',
      'En cada error, encuentra el paso exacto en el que tu resolución se apartó de los pasos verificados.',
      'Ten cuidado con los descuidos clásicos: factores de la regla de la cadena, signos y olvidar evaluar.',
      'Alterna los temas: límites, derivadas, aplicaciones, integrales.',
    ],
    faqs: [
      {
        q: '¿Este examen de práctica de AP Calculus es gratis?',
        a: 'Sí. Todos los conjuntos de práctica en calmexam.com son gratis y no requieren registro. Tienes 15 preguntas principales, 10 preguntas nuevas de AP Calculus AB cada día y conjuntos extra ilimitados.',
      },
      {
        q: '¿Son preguntas oficiales de AP Calculus?',
        a: 'No. Son preguntas originales, escritas para las habilidades del curso de AP Calculus AB. Las preguntas de desarrollo publicadas por College Board son un excelente complemento para practicar la escritura al estilo del examen.',
      },
      {
        q: '¿Hay práctica de preguntas de desarrollo (FRQ) de AP Calculus AB?',
        a: 'Sí. La página de FRQ de AP Calc AB tiene preguntas estilo FRQ sobre razones de cambio y acumulación, movimiento de partículas y datos en tablas. Son de opción múltiple para que las revises al instante, pero resuelve cada una primero en papel, como lo harías en la Sección II.',
      },
      {
        q: '¿Esto cubre AP Calculus BC?',
        a: 'Los conjuntos están pensados para Calculus AB. Los temas de AB también son la primera parte de BC, así que los estudiantes de BC pueden usarlos para límites, derivadas e integrales, pero las series y los temas paramétricos todavía no están cubiertos.',
      },
      {
        q: '¿Por qué las respuestas vienen con errores comunes?',
        a: 'La mayoría de los puntos perdidos en cálculo vienen de unos pocos descuidos repetidos, como olvidar la derivada interna en la regla de la cadena. Ver el error común junto a los pasos correctos te ayuda a identificar tu propio patrón.',
      },
    ],
    topicNoun: 'preguntas de práctica',
  },
  'hub:a-level': {
    title: 'Preguntas de A-Level Maths por tema (gratis) | CalmExam Math Practice',
    description:
      'Preguntas gratis de A-Level Maths por tema: matemática pura, estadística y mecánica para Edexcel, AQA y OCR. 15 preguntas principales más 10 al día, con resoluciones.',
    h1: 'Preguntas de práctica de A-Level Maths',
    lead: 'Quince preguntas principales de A-Level Maths sobre matemática pura, estadística y mecánica, más diez nuevas cada día. Elige una respuesta para revisarla y luego estudia la solución verificada y los errores más comunes.',
    level: 'A-Level (Reino Unido, años 12–13)',
    coreTitle: 'Preguntas de A-Level Maths: 15 preguntas principales',
    dailyTitle: 'Preguntas de práctica de A-Level Maths de hoy',
    about: {
      h: 'Cómo funcionan estas preguntas de A-Level Maths',
      p: [
        'Cada pregunta la crea un generador que calcula la respuesta y la resolución con los mismos valores que pone en el enunciado, así que la clave de respuestas siempre es coherente con la pregunta. Los temas siguen el contenido común que usan las principales juntas examinadoras del Reino Unido: álgebra, demostración, derivación, integración, exponenciales, logaritmos y modelación exponencial, sucesiones y series, trigonometría, geometría analítica, vectores, estadística y mecánica con ecuaciones SUVAT.',
        'El examen real es de desarrollo, no de opción múltiple, así que usa las cuatro opciones como una revisión rápida: resuelve primero en papel, elige la respuesta que coincida y compara tu método con los pasos verificados.',
      ],
    },
    facts: [
      { k: 'Exámenes', v: 'Normalmente 3 exámenes de 2 horas (confirma con tu junta examinadora)' },
      { k: 'Contenido', v: 'Matemática pura, más estadística y mecánica' },
      { k: 'Calificaciones', v: 'A* a E' },
      { k: 'Juntas examinadoras', v: 'Edexcel, AQA, OCR y otras comparten el contenido común' },
    ],
    howTo: [
      'Resuelve primero en papel y solo después revisa con las opciones.',
      'Compara tu método línea por línea con la resolución.',
      'Anota los descuidos recurrentes (signos, propiedades de los logaritmos, límites de integración).',
      'Mezcla preguntas de matemática pura y de mecánica, como lo hacen los exámenes.',
    ],
    faqs: [
      {
        q: '¿Estas preguntas de A-Level Maths son gratis?',
        a: 'Sí. Son gratis y sin registro. Hay 15 preguntas principales, 10 nuevas cada día, y puedes generar todos los conjuntos extra que quieras.',
      },
      {
        q: '¿Qué junta examinadora siguen estas preguntas?',
        a: 'Siguen el contenido común de las principales juntas (Edexcel, AQA, OCR). Consulta siempre la especificación y los exámenes anteriores de tu propia junta para ver el texto exacto y los criterios de calificación.',
      },
      {
        q: '¿Tienen preguntas para mi junta examinadora?',
        a: 'Sí. Hay páginas separadas para Edexcel, AQA y OCR (incluido OCR MEI) que explican cada examen y enlazan a los exámenes anteriores oficiales en el sitio de la junta. Las preguntas en sí cubren el contenido común, así que sirven para todas las juntas.',
      },
      {
        q: '¿Son preguntas de exámenes anteriores?',
        a: 'No. Cada pregunta es original y se genera con su propia resolución. Los exámenes anteriores de tu junta siguen siendo la mejor práctica para exámenes completos con el tiempo marcado.',
      },
      {
        q: '¿Por qué opción múltiple si el examen de A-Level es de desarrollo?',
        a: 'Las opciones te permiten revisar la respuesta al instante en cualquier dispositivo. Úsalas como revisión: resuelve primero en papel y luego compara tu resolución con los pasos verificados.',
      },
    ],
    topicNoun: 'preguntas de práctica',
  },

  'landing:sat-math-questions': {
    title: 'Preguntas de SAT Math: práctica gratis con respuestas | CalmExam SAT Math',
    description:
      'Preguntas gratis de SAT Math con respuestas verificadas y pasos resueltos. Ejemplos de los 4 dominios del Digital SAT Math y cuántas preguntas tiene el examen.',
    h1: 'Preguntas de SAT Math con respuestas',
    lead: 'Ejemplos de preguntas de SAT Math de todos los dominios de contenido, cada una con respuesta verificada, pasos resueltos y el descuido en el que cae la mayoría de los estudiantes. Quince preguntas permanecen en esta página; otras diez cambian cada día.',
    card: 'Ejemplos de preguntas de los cuatro dominios del Digital SAT Math, con respuestas.',
    crumb: 'Preguntas de SAT Math',
    set: { coreSeed: 3101, coreTitle: 'Preguntas de práctica de SAT Math: 15 ejemplos', dailyTitle: 'Preguntas extra de SAT Math de hoy' },
    sections: [
      {
        h: '¿Cuántas preguntas tiene el SAT Math?',
        p: [
          'La sección de Digital SAT Math tiene 44 preguntas divididas en dos módulos de 22. Tienes 35 minutos para cada módulo, 70 minutos en total. El examen es adaptativo: tu desempeño en el primer módulo decide si el segundo será más fácil o más difícil.',
          'Cerca de tres cuartas partes de las preguntas son de opción múltiple con cuatro opciones. El resto son respuestas escritas por el estudiante, en las que escribes tu propia respuesta. La calculadora está permitida en todas las preguntas, y la calculadora gráfica Desmos viene integrada en la aplicación del examen.',
        ],
      },
      {
        h: 'Qué abordan las preguntas de SAT Math',
        p: ['College Board agrupa las preguntas de SAT Math en cuatro dominios de contenido. Aproximadamente:'],
        list: [
          'Álgebra (cerca del 35%): ecuaciones lineales, funciones lineales, sistemas de ecuaciones e desigualdades lineales.',
          'Matemática avanzada (cerca del 35%): ecuaciones cuadráticas, funciones no lineales, modelos exponenciales y expresiones equivalentes.',
          'Resolución de problemas y análisis de datos (cerca del 15%): razones, tasas, porcentajes, probabilidad y lectura de datos.',
          'Geometría y trigonometría (cerca del 15%): área y volumen, triángulos rectángulos, trigonometría y círculos.',
        ],
      },
      {
        h: 'Cómo practicar preguntas de SAT Math',
        list: [
          'Haz las 15 preguntas de ejemplo de arriba sin apuntes y cuenta cuántas aciertas al primer intento.',
          'Abre los pasos de cada error y encuentra la línea exacta en la que tu resolución se desvió.',
          'Ve a la página del tema de cualquier tema en el que hayas fallado dos veces y luego vuelve a repetir los ejemplos.',
          'Para un conjunto más difícil, prueba las preguntas difíciles de SAT Math; para calentar, empieza por las fáciles.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuántas preguntas tiene la sección de SAT Math?',
        a: 'Son 44 preguntas en dos módulos de 22, con 35 minutos por módulo. La mayoría es de opción múltiple; cerca de una cuarta parte te pide escribir tu propia respuesta.',
      },
      {
        q: '¿Son preguntas reales del SAT Math?',
        a: 'No. Son preguntas originales, escritas para coincidir con las habilidades y el estilo del Digital SAT. Para preguntas oficiales, usa los exámenes de práctica completos y gratuitos en la aplicación Bluebook de College Board.',
      },
      {
        q: '¿Dónde encuentro más ejemplos de preguntas de SAT Math?',
        a: 'Cada una de las 16 páginas de tema de SAT Math tiene 15 preguntas principales más un conjunto diario, y el botón Nuevo conjunto genera todas las que quieras. La página del examen de práctica de SAT Math mezcla todos los temas.',
      },
      {
        q: '¿Qué es un buen puntaje en SAT Math?',
        a: 'Los puntajes de la sección van de 200 a 800. Lo que es bueno depende de tus metas: revisa el rango del 50% central que publican las universidades a las que quieres ingresar y apunta a la parte alta de ese rango.',
      },
    ],
  },
  'landing:hard-sat-math-questions': {
    title: 'Preguntas difíciles de SAT Math: práctica gratis con resoluciones | CalmExam SAT Math',
    description:
      'Preguntas difíciles de SAT Math para quienes buscan 700 puntos o más: preguntas de nivel desafiante de álgebra, matemática avanzada, datos y geometría, con respuestas verificadas y pasos.',
    h1: 'Preguntas difíciles de SAT Math',
    lead: 'Preguntas de SAT Math de nivel desafiante, del tipo que aparece en el segundo módulo, más difícil. Cada pregunta tiene respuesta verificada y pasos completos, así que un error se convierte en aprendizaje en lugar de una adivinanza.',
    card: 'Preguntas de nivel desafiante para el segundo módulo, más difícil, con resoluciones.',
    crumb: 'Preguntas difíciles de SAT Math',
    set: { difficulty: [3], coreSeed: 3202, coreTitle: '15 preguntas difíciles de SAT Math', dailyTitle: 'Preguntas difíciles de SAT Math de hoy' },
    sections: [
      {
        h: 'Qué hace difícil a una pregunta de SAT Math',
        p: [
          'Las preguntas difíciles de SAT Math rara vez exigen matemática nueva. Esconden una habilidad conocida detrás de un paso extra: un sistema con un parámetro, una ecuación cuadrática que debes reescribir antes de leer el vértice, una variación porcentual aplicada dos veces o un problema de enunciado en el que debes decidir qué significa la variable.',
          'En el Digital SAT, que te vaya bien en el primer módulo te lleva a un segundo módulo más difícil. Ahí es donde aparecen estas preguntas, y valen lo mismo que cualquier otra.',
        ],
      },
      {
        h: 'Estrategias para preguntas difíciles',
        list: [
          'Escribe lo que la pregunta realmente pide. Muchas preguntas difíciles piden una expresión como 2x + 3, y no x.',
          'Traduce las palabras a una ecuación antes de tocar los números.',
          'Usa Desmos para comprobar: grafica los dos lados o un sistema y lee la intersección.',
          'Sustituye una opción en la ecuación cuando el álgebra se alargue. Una opción incorrecta suele fallar rápido.',
          'Si te quedas atascado por más de un minuto, marca la pregunta, sigue adelante y vuelve después. Todas las preguntas tienen el mismo peso.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Las preguntas difíciles de SAT Math valen más puntos?',
        a: 'Ninguna pregunta vale más que otra. Pero llegar al segundo módulo, más difícil, es lo que hace posible la parte alta de la escala de 200 a 800, así que la precisión en las preguntas difíciles importa para un puntaje de 700 o más.',
      },
      {
        q: '¿De qué temas vienen las preguntas más difíciles de SAT Math?',
        a: 'La mayoría viene de Matemática avanzada y Álgebra: ecuaciones cuadráticas, sistemas sin solución o con infinitas soluciones, funciones no lineales y modelos exponenciales. Las preguntas difíciles de geometría suelen combinar círculos o triángulos con álgebra.',
      },
      {
        q: '¿Cómo debo practicar las preguntas difíciles de SAT Math?',
        a: 'Hazlas primero sin límite de tiempo y lee los pasos de cada error; luego repite las mismas 15 preguntas principales unos días después. La velocidad llega cuando el método ya es confiable.',
      },
    ],
  },
  'landing:easy-sat-math-questions': {
    title: 'Preguntas fáciles de SAT Math: calentamiento con respuestas | CalmExam SAT Math',
    description:
      'Preguntas fáciles de SAT Math para ganar confianza: ecuaciones lineales, porcentajes, razones, geometría y datos de nivel calentamiento, cada una con respuesta verificada y pasos.',
    h1: 'Preguntas fáciles de SAT Math',
    lead: 'Preguntas de calentamiento de SAT Math que te ayudan a ganar velocidad y confianza. Son los puntos que nunca deberías perder el día del examen, por eso vale la pena hacerlos automáticos.',
    card: 'Preguntas de calentamiento para ganar velocidad y confianza antes de conjuntos más difíciles.',
    crumb: 'Preguntas fáciles de SAT Math',
    set: { difficulty: [1], coreSeed: 3303, coreTitle: '15 preguntas fáciles de SAT Math', dailyTitle: 'Preguntas fáciles de SAT Math de hoy' },
    sections: [
      {
        h: 'Por qué importan las preguntas fáciles',
        p: [
          'Toda pregunta de SAT Math vale lo mismo, y el primer módulo decide la dificultad del segundo. Los descuidos en preguntas fáciles cuestan más de lo que parece, porque pueden dejarte en el segundo módulo más fácil.',
          'El objetivo con las preguntas fáciles es la velocidad sin ningún error, para que te sobre tiempo para las más difíciles.',
        ],
      },
      {
        h: 'Cómo usar esta página',
        list: [
          'Haz las 15 preguntas de una sola vez y mide el tiempo.',
          'Apunta a acertarlas todas, en cerca de un minuto cada una.',
          'Cualquier error aquí es un patrón que vale la pena corregir: abre los pasos y los errores comunes.',
          'Cuando este conjunto te parezca fácil, pasa al examen de práctica de SAT Math y luego a las preguntas difíciles.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Hay preguntas fáciles en la sección de SAT Math?',
        a: 'Sí. Cada módulo mezcla preguntas fáciles, medias y difíciles. Las más fáciles tienden a ser directas: resolver una ecuación lineal, calcular un porcentaje, leer un valor en una tabla.',
      },
      {
        q: '¿Debo saltarme las preguntas fáciles para ahorrar tiempo?',
        a: 'No. Las preguntas fáciles son los puntos más rápidos de conseguir. Respóndelas con cuidado y usa el tiempo que te sobre en las más difíciles.',
      },
      {
        q: '¿Qué practicar después de las preguntas fáciles de SAT Math?',
        a: 'Pasa al examen de práctica variado de SAT Math y luego a las preguntas difíciles de SAT Math. Si un tema sigue complicándote, practícalo en su página.',
      },
    ],
  },
  'landing:desmos-sat-math': {
    title: 'Calculadora Desmos en el SAT: cómo usarla, 6 trucos y práctica | CalmExam SAT Math',
    description:
      'Cómo usar la calculadora Desmos integrada en el Digital SAT: 6 trucos para ecuaciones, sistemas, cuadráticas, deslizadores y regresión, cuándo no usarla y preguntas gratis para practicar.',
    h1: 'La calculadora Desmos en el SAT: cómo usarla',
    lead: 'El Digital SAT tiene la calculadora gráfica Desmos integrada en toda la sección de Matemáticas. Bien usada, convierte un álgebra larga en una revisión rápida. Aquí tienes seis trucos de Desmos para el SAT, cuándo no usarla y preguntas para practicar.',
    card: 'Seis trucos de la calculadora Desmos en el SAT para resolver y comprobar preguntas más rápido.',
    crumb: 'Calculadora Desmos en el SAT',
    guideFirst: true,
    set: { difficulty: [2, 3], coreSeed: 3404, coreTitle: 'Practica con Desmos: 15 preguntas de SAT Math', dailyTitle: 'Preguntas extra de hoy para probar con Desmos' },
    sections: [
      {
        h: 'Dónde está Desmos en el SAT',
        p: [
          'En la aplicación del examen Bluebook, el botón de la calculadora abre una calculadora gráfica Desmos que puedes usar en todas las preguntas de Matemáticas. También puedes llevar tu propia calculadora aprobada, pero la integrada es la misma herramienta con la que puedes practicar gratis en el sitio de Desmos.',
          'Practica con ella antes del día del examen. Dominar tres o cuatro movimientos vale más que conocer todas las funciones.',
        ],
      },
      {
        h: 'Seis trucos de Desmos en el SAT que ahorran tiempo',
        list: [
          'Resuelve una ecuación graficando los dos lados. Escribe el lado izquierdo como y = … y el derecho como y = …, luego haz clic en la intersección. La coordenada x es la solución.',
          'Resuelve un sistema de ecuaciones. Escribe las dos ecuaciones tal como se dieron (Desmos acepta formas como 3x + 2y = 12) y haz clic donde se cruzan las rectas.',
          'Lee una ecuación cuadrática. Escribe la ecuación y haz clic en la gráfica: Desmos marca el vértice, las raíces y el punto donde corta el eje y.',
          'Usa un deslizador para una constante desconocida. Escribe una ecuación con una letra como k y agrega el deslizador. Arrástralo para ver qué valor hace que las gráficas se toquen, se crucen o nunca se encuentren.',
          'Comprueba una opción. Grafica tu respuesta, o escribe la expresión con la respuesta sustituida, para confirmarla antes de seguir.',
          'Ajusta una recta a los datos. Pon los puntos en una tabla (columnas x₁ y y₁) y escribe y₁ ~ mx₁ + b. Desmos muestra la recta de mejor ajuste con m y b, lo que responde a la mayoría de las preguntas de diagramas de dispersión y de modelos.',
        ],
      },
      {
        h: 'Cuándo no usar Desmos',
        p: [
          'Algunas preguntas son más rápidas a mano: un porcentaje de un solo paso, una razón sencilla o la lectura de un valor en una tabla. Otras piden una forma exacta, como una fracción o un radical, que un decimal en la gráfica no muestra directamente. Si dominas el álgebra en una o dos líneas, haz el álgebra y usa Desmos para comprobar.',
        ],
      },
      {
        h: 'Preguntas para probar con Desmos',
        p: ['Las preguntas de esta página son de nivel principal y desafiante, y muchas de ellas, como sistemas, ecuaciones cuadráticas, desigualdades y funciones no lineales, se pueden resolver o comprobar con gráficas. Resuelve cada una y luego confírmala en Desmos.'],
      },
    ],
    faqs: [
      {
        q: '¿Puedo usar Desmos en toda la sección de SAT Math?',
        a: 'Sí. En el Digital SAT la calculadora está permitida en todas las preguntas de Matemáticas, y la calculadora gráfica Desmos viene integrada en la aplicación Bluebook.',
      },
      {
        q: '¿Dónde encuentro la calculadora Desmos del SAT?',
        a: 'En la aplicación del examen Bluebook, haz clic en el botón Calculadora, en la parte superior de cualquier pregunta de Matemáticas. Para practicar antes del día del examen, usa la calculadora gráfica gratuita de Desmos en línea o los exámenes de práctica de Bluebook.',
      },
      {
        q: '¿El Desmos del SAT es el mismo del sitio gratuito de Desmos?',
        a: 'Es la misma calculadora gráfica, así que practicar en el sitio gratuito de Desmos crea los hábitos correctos. Algunas funciones pueden ser un poco distintas en la aplicación del examen, así que pruébala también en los exámenes de práctica de Bluebook.',
      },
      {
        q: '¿Qué preguntas de SAT Math son más fáciles de resolver con Desmos?',
        a: 'Sistemas de ecuaciones, ecuaciones cuadráticas (vértice y raíces), ecuaciones con variable en ambos lados, desigualdades y preguntas sobre dónde se encuentran dos gráficas. Las preguntas que requieren una fracción o un radical exactos todavía necesitan un poco de álgebra.',
      },
    ],
  },
  'landing:ap-calc-ab-frq': {
    title: 'Práctica de FRQ de AP Calc AB: preguntas estilo desarrollo | CalmExam Math Practice',
    description:
      'Práctica gratis de FRQ de AP Calculus AB: preguntas estilo desarrollo sobre razón de cambio y acumulación, movimiento de partículas y tablas, con respuestas verificadas y resolución completa.',
    h1: 'Práctica de FRQ de AP Calc AB',
    lead: 'Preguntas de AP Calculus AB estilo desarrollo sobre los tres formatos que aparecen casi todos los años: razón de cambio y acumulación, movimiento de partículas y datos en tablas. Resuelve cada una primero en papel y luego revisa con la respuesta y los pasos verificados.',
    card: 'Preguntas estilo desarrollo sobre razones de cambio, movimiento y tablas, con resolución completa.',
    crumb: 'FRQ de AP Calc AB',
    set: { style: 'frq', coreSeed: 3505, coreTitle: '15 preguntas de AP Calc AB estilo desarrollo', dailyTitle: 'Preguntas extra estilo FRQ de hoy' },
    sections: [
      {
        h: 'Cómo funciona la sección de desarrollo de AP Calculus AB',
        p: [
          'La Sección II del examen de AP Calculus AB tiene 6 preguntas de desarrollo en 90 minutos y vale la mitad de tu puntaje. La Parte A tiene 2 preguntas en 30 minutos, con calculadora gráfica. La Parte B tiene 4 preguntas en 60 minutos, sin calculadora.',
          'Cada pregunta tiene varias partes y vale 9 puntos. Los puntos vienen del planteamiento y el razonamiento, no solo del número final, así que la resolución que escribes importa tanto como la respuesta.',
        ],
      },
      {
        h: 'Los formatos de FRQ que te encontrarás',
        list: [
          'Razón de cambio y acumulación: agua, personas o arena que entran y salen a tasas dadas. Integras una tasa para encontrar una cantidad y comparas tasas para decidir si la cantidad está aumentando.',
          'Movimiento de partículas: velocidad y posición. Encuentras el desplazamiento, la distancia total, cuándo la partícula cambia de dirección y si está acelerando.',
          'Datos en tablas: valores de una función en tiempos irregulares. Estimas con sumas de Riemann o trapezoidales y con razones de cambio promedio, y justificas con el Teorema del Valor Medio.',
          'También son comunes: gráficas de f′, área y volumen, y ecuaciones diferenciales con campos de pendientes.',
        ],
      },
      {
        h: 'Cómo practicar FRQ de AP Calc AB',
        list: [
          'Escribe cada respuesta como si un calificador fuera a leerla: la integral con sus límites y luego el valor con sus unidades.',
          'Justifica las respuestas con palabras, por ejemplo “porque v(t) cambia de positiva a negativa en t = 3”.',
          'Haz en papel las 15 preguntas principales de arriba y luego revisa con la resolución verificada.',
          'Termina con preguntas publicadas de exámenes anteriores para practicar con el tiempo marcado.',
        ],
        links: [{ label: 'Preguntas de desarrollo anteriores de AP Calculus AB (College Board)', href: AP_FRQ_URL }],
      },
    ],
    faqs: [
      {
        q: '¿Cuántas FRQ tiene el examen de AP Calculus AB?',
        a: 'Son 6 preguntas de desarrollo en 90 minutos: 2 con calculadora en la Parte A y 4 sin calculadora en la Parte B. Juntas valen el 50% del puntaje del examen.',
      },
      {
        q: '¿Dónde encuentro las FRQ de AP Calc AB de 2026?',
        a: 'College Board suele publicar las preguntas de desarrollo de cada año, con sus criterios de calificación, en AP Central después del examen. Úsalas para practicar con el tiempo marcado cuando los formatos de esta página ya te resulten familiares.',
      },
      {
        q: '¿Por qué estas preguntas estilo FRQ son de opción múltiple?',
        a: 'Para que puedas revisar la respuesta al instante en cualquier dispositivo. Usa las opciones como revisión: escribe primero la solución completa en papel y luego compárala con los pasos verificados.',
      },
      {
        q: '¿Cuál es el error más común en las FRQ de AP Calc AB?',
        a: 'La falta de justificación y de unidades. Un número correcto sin razonamiento, como la ausencia de un análisis de signos para un cambio de dirección, muchas veces obtiene solo parte de los puntos.',
      },
    ],
  },
  'landing:ap-calculus-ab-practice-questions': {
    title: 'Preguntas de AP Calculus AB (opción múltiple) con respuestas | CalmExam Math Practice',
    description:
      'Preguntas gratis de AP Calculus AB de opción múltiple, de las 8 unidades, con respuestas verificadas, pasos resueltos y los errores comunes de cada pregunta.',
    h1: 'Preguntas de práctica de AP Calculus AB',
    lead: 'Preguntas de práctica de AP Calculus AB de opción múltiple de todas las unidades, desde límites hasta ecuaciones diferenciales. Quince permanecen en esta página para que las repitas; otras diez cambian cada día.',
    card: 'Preguntas de opción múltiple de las 8 unidades, con respuestas verificadas.',
    crumb: 'Preguntas de práctica de AP Calculus AB',
    set: { style: 'mcq', coreSeed: 3606, coreTitle: '15 preguntas de práctica de AP Calculus AB', dailyTitle: 'Preguntas extra de AP Calculus AB de hoy' },
    sections: [
      {
        h: 'La sección de opción múltiple de AP Calculus AB',
        p: [
          'La Sección I tiene 45 preguntas de opción múltiple en 1 hora y 45 minutos y vale la mitad de tu puntaje. La Parte A tiene 30 preguntas en 60 minutos, sin calculadora. La Parte B tiene 15 preguntas en 45 minutos, con calculadora gráfica.',
          'Las preguntas de opción múltiple premian la técnica rápida y precisa: derivadas e integrales limpias, lectura de gráficas y tablas y saber qué regla se aplica.',
        ],
      },
      {
        h: 'Qué abordan las preguntas',
        list: [
          'Límites y continuidad',
          'Derivación: definición y reglas básicas, luego funciones compuestas, implícitas e inversas',
          'Aplicaciones contextuales de la derivación, como razones de cambio relacionadas y movimiento',
          'Aplicaciones analíticas de la derivación, como extremos y concavidad',
          'Integración y acumulación de cambio',
          'Ecuaciones diferenciales',
          'Aplicaciones de la integración, como área y volumen',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuántas preguntas de opción múltiple tiene AP Calculus AB?',
        a: 'Son 45 preguntas en 1 hora y 45 minutos: 30 sin calculadora y 15 con calculadora. La sección de opción múltiple vale el 50% del puntaje.',
      },
      {
        q: '¿Estas preguntas cubren todas las unidades de AP Calculus AB?',
        a: 'Sí. Hay páginas de tema para límites, derivadas, derivación implícita y de funciones compuestas, razones de cambio relacionadas y movimiento, aplicaciones de las derivadas, integrales, área y volumen, y ecuaciones diferenciales.',
      },
      {
        q: '¿Debo adivinar en las preguntas de opción múltiple de AP Calculus?',
        a: 'Sí. No hay penalización por respuestas incorrectas, así que nunca dejes una pregunta en blanco. Descarta las opciones que puedas y elige entre las que queden.',
      },
    ],
  },
  'landing:edexcel-a-level-maths-practice-questions': {
    title: 'Preguntas de A Level Maths Edexcel por tema | CalmExam Math Practice',
    description:
      'Preguntas de A Level Maths Edexcel (9MA0) por tema para Pure 1, Pure 2 y Statistics and Mechanics, con resoluciones y enlaces a los exámenes anteriores oficiales.',
    h1: 'Preguntas de práctica de A Level Maths Edexcel',
    lead: 'Práctica al estilo de los exámenes anteriores de A Level Maths Edexcel (9MA0), organizada por tema y examen. Cada pregunta tiene respuesta verificada y resolución. Para los exámenes reales, usa los enlaces de Pearson de abajo.',
    card: 'Práctica por tema para Pure 1, Pure 2 y Statistics and Mechanics.',
    crumb: 'A Level Maths Edexcel',
    set: { coreSeed: 3707, coreTitle: '15 preguntas de A Level Maths estilo Edexcel', dailyTitle: 'Preguntas extra de A Level Maths de hoy' },
    sections: [
      {
        h: 'Exámenes de A Level Maths Edexcel',
        list: [
          'Examen 1: Pure Mathematics 1 (2 horas, 100 puntos).',
          'Examen 2: Pure Mathematics 2 (2 horas, 100 puntos).',
          'Examen 3: Statistics and Mechanics (2 horas, 100 puntos). La Sección A es de estadística y la Sección B es de mecánica, 50 puntos cada una.',
        ],
        p: ['Cada examen vale un tercio del A Level. Los temas de matemática pura pueden aparecer en cualquiera de los dos exámenes de matemática pura, así que practica todos para ambos.'],
      },
      {
        h: 'Exámenes anteriores de A Level Maths Edexcel',
        p: [
          'Pearson publica exámenes anteriores y criterios de calificación del 9MA0 en la página de la calificación. Nosotros no alojamos esos exámenes. Úsalos para practicar exámenes completos con el tiempo marcado cuando las preguntas por tema de aquí ya te salgan de forma natural.',
        ],
        links: [{ label: 'Exámenes anteriores y especificación de A Level Mathematics Edexcel (Pearson)', href: EDEXCEL_URL }],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: '¿Son preguntas de exámenes anteriores de Edexcel?',
        a: 'No. Son preguntas originales al estilo de los exámenes de Edexcel, cada una generada con su propia resolución. Los exámenes anteriores y los criterios de calificación están en el sitio de Pearson.',
      },
      {
        q: '¿Qué temas hay en el Examen 3 de Edexcel?',
        a: 'El Examen 3 cubre estadística (muestreo, datos, probabilidad, las distribuciones binomial y normal y pruebas de hipótesis) y mecánica (cinemática, fuerzas, leyes de Newton y momentos).',
      },
      {
        q: '¿Necesito calculadora en el A Level Maths Edexcel?',
        a: 'Sí. La calculadora está permitida en los tres exámenes. Consulta las reglas de la junta para saber qué modelos se permiten.',
      },
    ],
  },
  'landing:aqa-a-level-maths-practice-questions': {
    title: 'Preguntas de A Level Maths AQA por tema | CalmExam Math Practice',
    description:
      'Preguntas de A Level Maths AQA (7357) por tema para los Exámenes 1, 2 y 3: matemática pura, mecánica y estadística, con resoluciones y enlaces a los exámenes anteriores de AQA.',
    h1: 'Preguntas de práctica de A Level Maths AQA',
    lead: 'Práctica al estilo de los exámenes anteriores de A Level Maths AQA (7357), organizada por tema y examen, con respuesta verificada y resolución para cada pregunta. Para los exámenes reales, usa los enlaces de AQA de abajo.',
    card: 'Práctica por tema para los Exámenes 1, 2 y 3 de AQA.',
    crumb: 'A Level Maths AQA',
    set: { coreSeed: 3808, coreTitle: '15 preguntas de A Level Maths estilo AQA', dailyTitle: 'Preguntas extra de A Level Maths de hoy' },
    sections: [
      {
        h: 'Exámenes de A Level Maths AQA',
        list: [
          'Examen 1: matemática pura (2 horas, 100 puntos).',
          'Examen 2: matemática pura y mecánica (2 horas, 100 puntos).',
          'Examen 3: matemática pura y estadística (2 horas, 100 puntos).',
        ],
        p: ['Cada examen vale un tercio del A Level, y la matemática pura puede aparecer en los tres, así que mantén esos temas al día hasta el Examen 3.'],
      },
      {
        h: 'Exámenes anteriores de A Level Maths AQA',
        p: ['AQA publica exámenes anteriores, criterios de calificación e informes de los examinadores en su sitio. Nosotros no alojamos esos exámenes. Los informes de los examinadores son especialmente útiles: enumeran los errores que más puntos costaron a los estudiantes.'],
        links: [
          { label: 'Exámenes anteriores y criterios de calificación de AQA', href: AQA_URL },
          { label: 'Especificación de A Level Mathematics (7357) de AQA', href: AQA_SPEC_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: '¿Son preguntas de exámenes anteriores de AQA?',
        a: 'No. Son preguntas originales al estilo del A Level Maths de AQA, cada una con su propia resolución. Los exámenes anteriores, los criterios de calificación y los informes de los examinadores están en el sitio de AQA.',
      },
      {
        q: '¿Dónde está la mecánica en el A Level Maths de AQA?',
        a: 'La mecánica está en la Sección B del Examen 2, después de la matemática pura de la Sección A. La estadística está en la Sección B del Examen 3.',
      },
      {
        q: '¿Los exámenes de AQA entregan fórmulas?',
        a: 'AQA entrega un cuadernillo de fórmulas y tablas estadísticas en el examen. Muchos resultados básicos, como la fórmula cuadrática y las propiedades de los logaritmos, no están en él, así que apréndelos.',
      },
    ],
  },
  'landing:ocr-a-level-maths-practice-questions': {
    title: 'Preguntas de A Level Maths OCR (OCR A y MEI) | CalmExam Math Practice',
    description:
      'Preguntas de A Level Maths OCR por tema para OCR A (H240) y OCR MEI (H640): matemática pura, estadística y mecánica, con resoluciones y enlaces a los exámenes anteriores oficiales.',
    h1: 'Preguntas de práctica de A Level Maths OCR',
    lead: 'Práctica al estilo de los exámenes anteriores de A Level Maths A (H240) y Maths B MEI (H640) de OCR, organizada por tema, con respuesta verificada y resolución para cada pregunta. Para los exámenes reales, usa los enlaces de OCR de abajo.',
    card: 'Práctica por tema para OCR A (H240) y OCR MEI (H640).',
    crumb: 'A Level Maths OCR',
    set: { coreSeed: 3909, coreTitle: '15 preguntas de A Level Maths estilo OCR', dailyTitle: 'Preguntas extra de A Level Maths de hoy' },
    sections: [
      {
        h: 'Exámenes de A Level Maths A (H240) de OCR',
        list: [
          'Examen 1: Pure Mathematics (2 horas, 100 puntos).',
          'Examen 2: Pure Mathematics and Statistics (2 horas, 100 puntos).',
          'Examen 3: Pure Mathematics and Mechanics (2 horas, 100 puntos).',
        ],
      },
      {
        h: 'Exámenes de A Level Maths B MEI (H640) de OCR',
        list: [
          'Examen 1: Pure Mathematics and Mechanics (2 horas, 100 puntos).',
          'Examen 2: Pure Mathematics and Statistics (2 horas, 100 puntos).',
          'Examen 3: Pure Mathematics and Comprehension (2 horas, 75 puntos), que incluye preguntas sobre un artículo impreso en un cuadernillo que se entrega con el examen.',
        ],
        p: ['Las dos especificaciones de OCR comparten el mismo contenido común de las otras juntas, así que todas las preguntas de esta página sirven para OCR A y OCR MEI.'],
      },
      {
        h: 'Exámenes anteriores de A Level Maths OCR',
        p: ['OCR publica exámenes anteriores y criterios de calificación en la página de cada calificación. Nosotros no alojamos esos exámenes.'],
        links: [
          { label: 'Exámenes anteriores de A Level Mathematics A (H240) de OCR', href: OCR_A_URL },
          { label: 'Exámenes anteriores de A Level Mathematics B MEI (H640) de OCR', href: OCR_MEI_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre el A Level Maths OCR A y el OCR MEI?',
        a: 'Los dos cubren el mismo contenido común. La diferencia está en la organización de los exámenes: OCR MEI combina mecánica con matemática pura en el Examen 1 y tiene un examen de comprensión basado en un artículo que se entrega junto con el examen.',
      },
      {
        q: '¿Son preguntas de exámenes anteriores de OCR?',
        a: 'No. Son preguntas originales al estilo del A Level Maths de OCR, cada una con su propia resolución. Los exámenes anteriores y los criterios de calificación están en el sitio de OCR.',
      },
      {
        q: '¿Cómo me preparo para el examen de comprensión de OCR MEI?',
        a: 'Mantén afilada tu matemática pura, ya que la mayor parte del Examen 3 es de matemática pura. Para la parte de comprensión, practica con tareas de comprensión de exámenes anteriores, para acostumbrarte a leer un artículo matemático nuevo y responder preguntas sobre él con el tiempo contado.',
      },
    ],
  },
};
