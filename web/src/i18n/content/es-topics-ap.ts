// es (es-419) topic overrides for AP Calculus AB and A-Level (`topic:<topicId>`); each value is a full TopicCopy.
export const ES_TOPICS_AP: Record<string, unknown> = {
  'topic:calc-limits': {
    why: 'Los límites son la base de AP Calculus AB: la continuidad, la derivada y la integral definida se definen con ellos. Las preguntas evalúan límites resueltos con álgebra, a partir de funciones definidas por partes y en el infinito.',
    key: 'Un límite es el valor al que se acerca f(x), que no tiene por qué ser igual a f(a). Para funciones racionales en el infinito, compara los grados, y recuerda que lim (x → 0) sin x / x = 1.',
    mistakes: [
      'Detenerte en 0/0 y decir que el límite no existe, cuando factorizar o usar un límite conocido resolvería el problema.',
      'Dividir los términos constantes en lugar de los coeficientes principales en un límite en el infinito.',
      'Tratar un límite lateral como bilateral, u olvidar que un límite bilateral exige que ambos lados coincidan.',
    ],
    examTip: 'Prueba primero la sustitución directa. Por lo general un número es la respuesta, 0/0 significa que debes simplificar, y un número distinto de cero sobre 0 significa que debes revisar el signo de cada lado.',
    faqs: [
      {
        q: '¿Cómo encuentro el límite en el infinito de una función racional?',
        a: 'Compara los grados del numerador y del denominador. Si son iguales, el límite es la razón de los coeficientes principales. Si el denominador tiene mayor grado, el límite es 0; si el numerador tiene mayor grado, la función crece sin cota.',
      },
      {
        q: '¿Qué significa que una función sea continua en un punto?',
        a: 'f(a) debe existir, el límite cuando x tiende a a debe existir, y ambos deben ser iguales. En una función definida por partes, esto significa que las dos partes dan el mismo valor en el punto donde se unen.',
      },
      {
        q: '¿Cuándo uso lim sin x / x = 1?',
        a: 'Úsalo cuando la sustitución directa da 0/0 y la expresión contiene sin(kx) o tan(kx) sobre un término lineal. Reescribe la expresión para que el ángulo dentro del seno coincida con el denominador y luego multiplica por la razón constante que sobre.',
      },
    ],
  },
  'topic:calc-derivatives': {
    why: 'Las derivadas aparecen en todo el examen de AP Calculus AB, tanto en las preguntas de opción múltiple como en las de desarrollo (FRQ). Usar las reglas con rapidez y precisión te deja más tiempo para las preguntas de aplicación más difíciles.',
    key: 'Conoce las reglas de la potencia, del producto, del cociente y de la cadena, además de las derivadas de sin x, cos x, eˣ y ln x. El límite de [f(a + h) − f(a)] / h cuando h → 0 es f′(a).',
    mistakes: [
      'Multiplicar las derivadas de dos factores en lugar de usar la regla del producto.',
      'Invertir el orden en el numerador de la regla del cociente, lo que cambia el signo de la respuesta.',
      'Olvidar multiplicar por la derivada interna al usar la regla de la cadena.',
    ],
    examTip: 'Cuando una pregunta muestra un límite con h, revisa si es una derivada disfrazada antes de hacer cualquier álgebra.',
    faqs: [
      {
        q: '¿Cuándo debo usar la regla del cociente en lugar de reescribir?',
        a: 'Úsala cuando el denominador contiene x y no se puede separar en potencias simples. Si el denominador es un solo término como x², suele ser más rápido reescribir con potencias negativas y usar la regla de la potencia.',
      },
      {
        q: '¿Cuál es la derivada de ln(kx)?',
        a: 'Es 1/x para cualquier constante positiva k. La regla de la cadena da k/(kx), y la k se cancela. También se ve porque ln(kx) = ln k + ln x.',
      },
      {
        q: '¿Cómo reconozco una definición de la derivada mediante límites?',
        a: 'Busca [f(a + h) − f(a)] / h cuando h → 0, o [f(x) − f(a)] / (x − a) cuando x → a. Identifica la función f y el punto a, y el límite es igual a f′(a).',
      },
    ],
  },
  'topic:calc-applications': {
    why: 'Las aplicaciones de las derivadas conectan las reglas con gráficas y situaciones reales. Las preguntas de AP Calculus AB piden rectas tangentes, extremos, intervalos de crecimiento y concavidad, y esperan respuestas justificadas con el signo de f′ o f″.',
    key: 'f′ muestra dónde f crece, decrece y cambia de dirección; f″ muestra la concavidad y los puntos de inflexión. En un intervalo cerrado, los extremos absolutos ocurren en los puntos críticos o en los extremos del intervalo.',
    mistakes: [
      'Olvidar revisar los extremos del intervalo al buscar un máximo o mínimo absoluto en un intervalo cerrado.',
      'Igualar f′(x) = 0 para hallar un punto de inflexión en lugar de f″(x) = 0.',
      'Dar el valor de x cuando la pregunta pide el valor máximo de f.',
    ],
    examTip: 'Haz un esquema rápido de la tabla de signos de f′ o f″ antes de responder. Muestra de un vistazo los intervalos de crecimiento, los extremos y la concavidad, y es el tipo de justificación que necesitan las respuestas FRQ.',
    faqs: [
      {
        q: '¿Cómo encuentro el máximo absoluto en un intervalo cerrado?',
        a: 'Encuentra los puntos críticos dentro del intervalo, donde f′ es cero o no está definida. Evalúa f en esos puntos y en ambos extremos, y elige el valor más grande. Esto suele llamarse la Prueba de los Candidatos.',
      },
      {
        q: '¿Qué es una aproximación por la recta tangente?',
        a: 'Cerca de x = a, f(x) ≈ f(a) + f′(a)(x − a). Usa la recta tangente en lugar de la curva, por lo que funciona mejor para x cercano a a.',
      },
      {
        q: '¿Cómo justifico un punto de inflexión?',
        a: 'Muestra que f″ cambia de signo en ese valor de x. f″ = 0 por sí solo no basta, porque f″ puede tocar el cero sin cambiar de signo.',
      },
    ],
  },
  'topic:calc-integrals': {
    why: 'La integración es la segunda mitad de AP Calculus AB y está ligada al Teorema Fundamental del Cálculo. Las preguntas evalúan antiderivadas, integrales definidas, sustitución u y propiedades de las integrales dadas solo como números.',
    key: 'Una antiderivada revierte la derivación, y la integral de f de a a b es F(b) − F(a). Las integrales en intervalos adyacentes se suman, intercambiar los límites cambia el signo, y los factores constantes salen de la integral.',
    mistakes: [
      'Subir la potencia al integrar pero olvidar dividir entre la nueva potencia.',
      'Conservar los límites originales en x después de una sustitución u.',
      'Equivocarte en el signo de ∫ sin x dx, que es −cos x + C.',
    ],
    examTip: 'Verifica una integral indefinida derivando tu respuesta. Si obtienes de vuelta el integrando, es correcta.',
    faqs: [
      {
        q: '¿Cuándo debo usar la sustitución u?',
        a: 'Úsala cuando el integrando contiene una función y, salvo una constante, su derivada, como x(x² + 1)³. Haz que u sea la función interna. En una integral definida, cambia los límites a valores de u o vuelve a x antes de sustituir.',
      },
      {
        q: '¿Cómo uso las propiedades de las integrales cuando no se da f?',
        a: 'Divide o une intervalos: la integral de a a c es igual a la integral de a a b más la integral de b a c. Las constantes salen de la integral, e invertir los límites cambia el signo.',
      },
      {
        q: '¿Necesito + C en toda integral indefinida?',
        a: 'Sí. Una integral indefinida es una familia de funciones que difieren en una constante. En una integral definida la constante se cancela, así que ahí puedes omitirla.',
      },
    ],
  },
  'topic:calc-implicit': {
    why: 'Las preguntas de AP Calculus AB suelen esconder la regla de la cadena dentro de otra cosa: una curva que no está despejada para y, una función inversa o una composición dada solo mediante algunos valores. Si puedes aplicar la regla de la cadena en las tres formas, toda una familia de preguntas de derivadas se vuelve rutina.',
    key: 'Deriva ambos lados con respecto a x y agrega dy/dx cada vez que derives un término con y, de modo que y² se convierte en 2y·dy/dx. Para composiciones, h′(x) = f′(g(x))·g′(x), y para una inversa g de f, g′(b) = 1/f′(a) donde f(a) = b.',
    mistakes: [
      'Escribir la derivada de y² como 2y y olvidar el factor dy/dx.',
      'Derivar un producto como xy como x·dy/dx solamente y omitir el término con y de la regla del producto.',
      'Evaluar la derivada externa en x en lugar de en g(x), por ejemplo usar f′(1) cuando la regla de la cadena necesita f′(g(1)).',
    ],
    examTip: 'Antes de derivar una composición a partir de una lista de valores, escribe primero el valor interno, como g(1) = 2, y luego busca la derivada externa en ese número.',
    faqs: [
      {
        q: '¿Cuándo necesito la derivación implícita en el examen de AP Calculus AB?',
        a: 'Úsala cuando la ecuación mezcla x e y y es difícil o imposible despejar y, como x² + xy + y² = 7. Deriva cada término con respecto a x y luego despeja dy/dx del resultado. Después puedes sustituir el punto que te den.',
      },
      {
        q: '¿Cómo encuentro la derivada de una función inversa en un punto?',
        a: 'Si g es la inversa de f y quieres g′(b), primero encuentra la entrada a con f(a) = b. Entonces g′(b) = 1/f′(a). El error común es evaluar f′ en b en lugar de en a.',
      },
      {
        q: '¿Cómo encuentro una segunda derivada de forma implícita?',
        a: 'Deriva de nuevo tu expresión para dy/dx, tratando a y como función de x, de modo que cada término con y obtiene otro dy/dx. Luego sustituye de vuelta la expresión de dy/dx. Para una circunferencia x² + y² = r², esto da d²y/dx² = −r²/y³.',
      },
    ],
  },
  'topic:calc-contextual': {
    why: 'Las preguntas de razones de cambio relacionadas y de movimiento evalúan si puedes convertir una situación en una ecuación y leer una derivada como una razón de cambio con unidades. Aparecen tanto en la sección de MCQ como en la de FRQ de AP Calculus AB, a menudo con una tabla o una pequeña historia.',
    key: 'Escribe una ecuación que relacione las cantidades, derívala con respecto al tiempo y solo entonces sustituye los valores en el instante que te interesa. Para el movimiento, v(t) = x′(t) y a(t) = v′(t), y la rapidez aumenta cuando v y a tienen el mismo signo.',
    mistakes: [
      'Sustituir los valores fijos, como el radio en ese instante, antes de derivar, lo que convierte una cantidad que cambia en una constante.',
      'Decidir que una partícula se acelera solo porque la aceleración es positiva, sin revisar el signo de la velocidad.',
      'Omitir las unidades o la dirección, por ejemplo dar una altura que cae como una razón de cambio positiva sin decir que está disminuyendo.',
    ],
    examTip: 'Anota cada razón de cambio del problema como una derivada, como dr/dt = 3 cm/s, y marca con un signo de interrogación la que necesitas antes de escribir cualquier ecuación.',
    faqs: [
      {
        q: '¿Cómo planteo un problema de razones de cambio relacionadas en AP Calculus AB?',
        a: 'Dibuja o imagina la situación, nombra las cantidades que cambian y escribe una ecuación que las conecte, como x² + y² = 13² para una escalera. Deriva ambos lados con respecto a t. Luego sustituye los valores en el momento de la pregunta y despeja la razón de cambio desconocida.',
      },
      {
        q: '¿Cómo sé si una partícula se está acelerando o frenando?',
        a: 'Encuentra la velocidad v(t) y la aceleración a(t) en el tiempo dado. Si tienen el mismo signo, la rapidez aumenta, y si tienen signos opuestos, la rapidez disminuye. El signo de la aceleración por sí solo no basta.',
      },
      {
        q: '¿Cuándo puedo usar el Teorema del Valor Medio con una tabla de valores?',
        a: 'La función debe ser derivable en el intervalo, lo que también la hace continua. Si la razón de cambio promedio entre dos valores de la tabla es igual a k, el teorema garantiza algún instante entre ellos en el que la derivada es igual a k. No dice nada sobre intervalos cuya razón promedio es diferente.',
      },
    ],
  },
  'topic:calc-integration-applications': {
    why: 'En AP Calculus AB, una integral definida rara vez es solo un número por calcular. Se te pide qué significa: un área, un volumen, un desplazamiento o la cantidad acumulada a partir de una razón de cambio, a menudo con una tabla de datos.',
    key: 'La integral de una razón de cambio en un intervalo da el cambio neto, así que la cantidad en el tiempo T es la cantidad inicial más la integral de la razón de cambio. El área entre curvas es la integral de la curva superior menos la inferior, y el método de discos da V = π∫ [f(x)]² dx.',
    mistakes: [
      'Olvidar sumar la cantidad inicial cuando la pregunta pide la cantidad en un tiempo posterior y no el cambio.',
      'Integrar la velocidad directamente en un intervalo cuando la velocidad cambia de signo, lo que da el desplazamiento y no la distancia total.',
      'Tratar los subintervalos de una tabla como de igual ancho en una suma de Riemann o de trapecios cuando los tiempos están espaciados de forma desigual.',
    ],
    examTip: 'Para la distancia total, encuentra primero dónde la velocidad es cero, luego integra los tramos por separado y suma sus valores absolutos.',
    faqs: [
      {
        q: '¿Cuál es la diferencia entre desplazamiento y distancia total?',
        a: 'El desplazamiento es la integral de v(t) y mide el cambio neto de posición, así que el movimiento hacia atrás cancela el movimiento hacia adelante. La distancia total es la integral de |v(t)| y cuenta cada metro recorrido. Coinciden solo cuando la velocidad no cambia de signo.',
      },
      {
        q: '¿Cómo encuentro el volumen de un sólido de revolución con el método de discos?',
        a: 'Cuando una región bajo y = f(x) gira alrededor del eje x, cada rebanada es un disco de radio f(x). El volumen es π por la integral de [f(x)]² en el intervalo. Eleva al cuadrado toda la función, incluida cualquier constante que la multiplique.',
      },
      {
        q: '¿Cómo uso una tabla de valores para estimar una integral?',
        a: 'Multiplica cada valor por el ancho de su subintervalo y suma los resultados. Una suma izquierda usa el primer valor de cada subintervalo, una suma derecha usa el último, y una suma de trapecios promedia ambos. Revisa los anchos con cuidado, porque a menudo son desiguales.',
      },
    ],
  },
  'topic:calc-differential-equations': {
    why: 'Las ecuaciones diferenciales conectan una razón de cambio con la cantidad misma, que es como AP Calculus AB modela el crecimiento, el decaimiento y el enfriamiento. Es posible que te pidan leer un campo de pendientes, encontrar una solución particular o usar la ecuación directamente para hallar una pendiente o una concavidad en un punto.',
    key: 'La ecuación dy/dt = ky se separa en dy/y = k dt, lo que da y = y₀e^(kt). Para encontrar una solución particular, integra y luego usa la condición inicial para hallar la constante.',
    mistakes: [
      'Sumar el valor inicial como constante después de aplicar la exponencial en lugar de usarlo como el factor frente a e^(kt).',
      'Igualar la constante al valor inicial de y cuando la condición inicial se da en un valor de x distinto de 0.',
      'Tratar a y como constante al hallar la segunda derivada a partir de una ecuación diferencial, lo que elimina el término dy/dx.',
    ],
    examTip: 'Cuando una pregunta pide la concavidad o la segunda derivada a partir de una ecuación diferencial, encuentra primero dy/dx en el punto, porque lo necesitarás de nuevo.',
    faqs: [
      {
        q: '¿Cómo resuelvo dy/dt = ky en AP Calculus AB?',
        a: 'Separa las variables para obtener dy/y = k dt e integra ambos lados para obtener ln|y| = kt + C. Aplica la exponencial para obtener y = Ae^(kt), donde A es el valor de y cuando t = 0. Una k positiva significa crecimiento, y una k negativa significa decaimiento.',
      },
      {
        q: '¿Cómo leo un campo de pendientes?',
        a: 'Cada segmento corto muestra la pendiente de una curva solución que pasa por ese punto. Para encontrarla, sustituye las coordenadas x e y del punto en la expresión de dy/dx. El segmento es horizontal donde ese valor es cero.',
      },
      {
        q: '¿Cómo encuentro k a partir de un tiempo de duplicación o una vida media?',
        a: 'Si la cantidad se duplica cada D unidades de tiempo, entonces e^(kD) = 2, por lo que k = (ln 2)/D. Para una vida media de D, e^(kD) = 1/2, por lo que k = −(ln 2)/D. El signo de k te dice si el modelo crece o decae.',
      },
    ],
  },
  'topic:al-algebra': {
    why: 'El álgebra es el conjunto de herramientas de casi todos los demás temas de A-Level Maths. Completar el cuadrado, el teorema del factor y las desigualdades cuadráticas aparecen solos y dentro de preguntas más largas de cálculo y geometría analítica.',
    key: 'x² + bx + c = (x + b/2)² + c − (b/2)², y (x − k) es un factor de f(x) exactamente cuando f(k) = 0.',
    mistakes: [
      'Olvidar restar (b/2)² al completar el cuadrado.',
      'Sustituir x = −k en lugar de x = k cuando (x − k) es un factor.',
      'Elegir la región entre las raíces cuando la desigualdad pide la región fuera de ellas, o al revés.',
    ],
    examTip: 'En una desigualdad cuadrática, esboza la parábola y sus raíces en el margen antes de escribir la respuesta. El esbozo muestra qué región necesitas.',
    faqs: [
      {
        q: '¿Cómo completo el cuadrado cuando el coeficiente de x² no es 1?',
        a: 'Primero saca el coeficiente como factor común de los términos en x² y x, de modo que 2x² + 12x + 5 se convierte en 2(x² + 6x) + 5. Completa el cuadrado dentro del paréntesis y luego multiplica de vuelta la constante que restaste. Verifica expandiendo tu respuesta.',
      },
      {
        q: '¿Cuál es la diferencia entre el teorema del factor y el teorema del resto?',
        a: 'El teorema del resto dice que dividir f(x) entre (x − a) deja un resto f(a). El teorema del factor es el caso especial en que ese resto es 0, así que (x − a) es un factor. En ambos basta con sustituir x = a.',
      },
      {
        q: '¿Cómo debo escribir la respuesta de una desigualdad cuadrática?',
        a: 'Región entre las raíces: escribe una sola desigualdad como −2 < x < 5. Región fuera de ellas: escribe dos partes como x < −2 o x > 5. La notación de conjuntos como {x : x < −2} ∪ {x : x > 5} también se acepta cuando la pregunta la pide.',
      },
    ],
  },
  'topic:al-differentiation': {
    why: 'La derivación da pendientes, tangentes, normales y puntos estacionarios. Estas habilidades sustentan los problemas de optimización y gran parte del cálculo posterior del curso.',
    key: 'd/dx(xⁿ) = nxⁿ⁻¹ para cualquier n racional, d/dx(e^(kx)) = ke^(kx), y d/dx(ln(kx)) = 1/x.',
    mistakes: [
      'Escribir √x como x² o 1/x como x en lugar de x^(1/2) y x⁻¹ antes de derivar.',
      'Usar la pendiente de la tangente para la normal en lugar de −1 dividido entre ella.',
      'Confundir la regla de la segunda derivada: positiva significa un mínimo, negativa significa un máximo.',
    ],
    examTip: 'Reescribe cada raíz y cada fracción como una potencia de x antes de derivar. La mayoría de los puntos perdidos vienen de ese primer paso, no del cálculo.',
    faqs: [
      {
        q: '¿Cómo encuentro la ecuación de la normal a una curva?',
        a: 'Deriva y sustituye el valor de x para obtener la pendiente de la tangente m. La pendiente de la normal es −1/m. Usa y − y₁ = (−1/m)(x − x₁) con el punto de la curva y luego reordénala en la forma que pide la pregunta.',
      },
      {
        q: '¿Qué pasa si la segunda derivada es cero en un punto estacionario?',
        a: 'En ese caso la prueba no decide la naturaleza del punto. Revisa en su lugar el signo de dy/dx justo a cada lado del punto. Un cambio de positivo a negativo es un máximo, de negativo a positivo es un mínimo, y si no hay cambio es un punto de inflexión.',
      },
      {
        q: '¿Por qué la derivada de ln(3x) es igual a la derivada de ln x?',
        a: 'Por las leyes de los logaritmos, ln(3x) = ln 3 + ln x. La parte ln 3 es una constante, así que su derivada es 0. Por lo tanto, ambas funciones tienen derivada 1/x.',
      },
    ],
  },
  'topic:al-integration': {
    why: 'La integración revierte la derivación y encuentra áreas bajo curvas. Las preguntas suelen combinarla con factorización, búsqueda de raíces o una estimación numérica como la regla del trapecio.',
    key: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c para n ≠ −1, ∫ 1/x dx = ln|x| + c, y un área bajo el eje x da una integral negativa.',
    mistakes: [
      'Multiplicar por la nueva potencia en lugar de dividir entre ella.',
      'Omitir la constante de integración y luego no poder usar un punto dado de la curva.',
      'Dar un valor negativo como área cuando la región está bajo el eje x.',
    ],
    examTip: 'Antes de integrar para un área, encuentra dónde la curva cruza el eje x. Si el eje divide la región, integra cada parte por separado y suma sus tamaños.',
    faqs: [
      {
        q: '¿Cómo encuentro la ecuación de una curva a partir de dy/dx?',
        a: 'Integra dy/dx e incluye + c. Sustituye las coordenadas del punto dado para hallar c. Luego escribe la ecuación completa con ese valor de c.',
      },
      {
        q: '¿Cuándo la regla del trapecio sobreestima o subestima?',
        a: 'Si la curva es cóncava hacia arriba en el intervalo, los lados rectos de los trapecios quedan por encima de ella, así que la regla sobreestima. Si la curva es cóncava hacia abajo, subestima. Usar más franjas acerca la estimación.',
      },
      {
        q: '¿Cómo integro √x o 1/√x?',
        a: 'Escríbelas como x^(1/2) y x^(−1/2). Suma 1 a la potencia y divide entre la nueva potencia, lo que da (2/3)x^(3/2) y 2x^(1/2). Dividir entre una fracción es lo mismo que multiplicar por su recíproco.',
      },
    ],
  },
  'topic:al-exponentials-logs': {
    why: 'Los logaritmos permiten resolver ecuaciones en las que la incógnita es una potencia. También aparecen en el cálculo con e y ln, y en el modelado de crecimiento y decaimiento.',
    key: 'log a + log b = log ab, log a − log b = log(a/b), n log a = log aⁿ, y logₐ b = log b ÷ log a.',
    mistakes: [
      'Tratar log(x + k) como log x + log k.',
      'Dividir los logaritmos al revés al resolver aˣ = b.',
      'Conservar una raíz negativa de una ecuación logarítmica, aunque el logaritmo de un número negativo no está definido.',
    ],
    examTip: 'Después de resolver cualquier ecuación logarítmica, sustituye cada respuesta en los logaritmos originales. Descarta cualquier valor que haga que el interior de un logaritmo sea cero o negativo.',
    faqs: [
      {
        q: '¿Cómo resuelvo una ecuación como 3ˣ = 20?',
        a: 'Aplica logaritmos a ambos lados para obtener x log 3 = log 20. Entonces x = log 20 ÷ log 3. Puedes usar logaritmo en base 10 o ln, siempre que uses el mismo arriba y abajo.',
      },
      {
        q: '¿Para qué sirve la fórmula del cambio de base?',
        a: 'Reescribe logₐ b como log b ÷ log a en la base que elijas. Ayuda con las calculadoras y con valores exactos como log₈ 32, donde ambos números son potencias de 2. Ese ejemplo da 5/3.',
      },
      {
        q: '¿Por qué algunas ecuaciones logarítmicas se convierten en cuadráticas?',
        a: 'Combinar logaritmos como log x + log(x + 2) da log(x(x + 2)). Al quitar el logaritmo queda una cuadrática en x. Resuélvela y luego revisa cada raíz, porque solo son válidos los valores que mantienen definidos todos los logaritmos.',
      },
    ],
  },
  'topic:al-sequences': {
    why: 'Las sucesiones y series evalúan si puedes reconocer la estructura y usar la fórmula correcta. Llevan a problemas financieros y de crecimiento, y la notación sigma aparece a lo largo del curso.',
    key: 'Para una serie geométrica, uₙ = arⁿ⁻¹ y Sₙ = a(rⁿ − 1)/(r − 1). Una relación de recurrencia uₙ₊₁ = f(uₙ) construye cada término a partir del anterior.',
    mistakes: [
      'Usar el término con r = 0 como primer término cuando una suma sigma empieza en r = 1.',
      'Olvidar sacar la raíz al hallar r a partir de dos términos separados por varios lugares.',
      'Detenerte un término antes al generar términos a partir de una relación de recurrencia.',
    ],
    examTip: 'En una suma sigma, escribe los primeros dos o tres términos antes de usar una fórmula. Eso muestra el primer término, la razón o la diferencia, y cuántos términos hay.',
    faqs: [
      {
        q: '¿Cómo encuentro la razón común a partir de dos términos de una sucesión geométrica?',
        a: 'Divide el término posterior entre el anterior. Si están separados por k lugares, el resultado es rᵏ, así que saca la raíz k-ésima. Con k par hay dos raíces reales, así que usa la condición de la pregunta para elegir.',
      },
      {
        q: '¿Cuántos términos hay en Σ de r = 1 a n?',
        a: 'Hay n términos, desde r = 1 hasta r = n. Si la suma empieza en r = 0, hay n + 1 términos. En general, la cantidad es el valor superior menos el valor inferior más 1.',
      },
      {
        q: '¿Qué significa una relación de recurrencia como uₙ₊₁ = 2uₙ + 3?',
        a: 'Cada término se obtiene del anterior: duplícalo y luego suma 3. Necesitas un valor inicial como u₁ para comenzar. Avanza término por término y rotula cada uno.',
      },
    ],
  },
  'topic:al-trigonometry': {
    why: 'La trigonometría abarca triángulos que no son rectángulos, la medida circular en radianes y las ecuaciones trigonométricas. También sustenta el trabajo posterior en cálculo y mecánica.',
    key: 'a/sin A = b/sin B, a² = b² + c² − 2bc cos A, longitud de arco = rθ y área del sector = ½r²θ con θ en radianes, y sin²θ + cos²θ = 1.',
    mistakes: [
      'Dejar la calculadora en el modo de ángulo equivocado para grados o radianes.',
      'Usar las fórmulas de sector rθ y ½r²θ con un ángulo en grados.',
      'Pasar por alto la segunda solución de una ecuación trigonométrica en el intervalo dado.',
    ],
    examTip: 'Revisa el modo de tu calculadora al comienzo de cada pregunta de trigonometría. Esboza la gráfica del seno o del coseno en el intervalo para encontrar todas las soluciones.',
    faqs: [
      {
        q: '¿Cuándo debo usar la ley de los senos y cuándo la ley de los cosenos?',
        a: 'Usa la ley de los cosenos cuando conoces dos lados y el ángulo entre ellos, o los tres lados. Usa la ley de los senos cuando conoces un lado y su ángulo opuesto, más otro lado u otro ángulo. Rotula primero el triángulo para que las letras coincidan.',
      },
      {
        q: '¿Por qué las fórmulas de longitud de arco y área de sector necesitan radianes?',
        a: 'Las fórmulas rθ y ½r²θ vienen de definir un radián como el ángulo de un arco igual al radio. En grados necesitarías θ/360 × 2πr. Convierte grados a radianes multiplicando por π/180.',
      },
      {
        q: '¿Cómo resuelvo una ecuación con sin θ y cos²θ a la vez?',
        a: 'Usa cos²θ = 1 − sin²θ para escribir todo en términos de sin θ. Esto da una cuadrática en sin θ que puedes factorizar. Descarta cualquier valor fuera de −1 a 1 y luego resuelve el resto en el intervalo.',
      },
    ],
  },
  'topic:al-coordinate-geometry': {
    why: 'La geometría analítica conecta el álgebra con rectas y circunferencias. Muchas preguntas piden una ecuación exacta en una forma establecida, así que la precisión con los signos importa.',
    key: 'Pendiente = (y₂ − y₁)/(x₂ − x₁), las pendientes perpendiculares se multiplican para dar −1, y una tangente a una circunferencia es perpendicular al radio en ese punto.',
    mistakes: [
      'Escribir el cambio en x sobre el cambio en y para la pendiente.',
      'Usar la pendiente del radio para la tangente en lugar de la pendiente perpendicular.',
      'Dejar fracciones en una respuesta que debe escribirse como ax + by + c = 0 con enteros.',
    ],
    examTip: 'Cuando la pregunta pide ax + by + c = 0, multiplica todo por cada denominador, pasa todos los términos a un lado y verifica que los puntos dados satisfacen tu ecuación.',
    faqs: [
      {
        q: '¿Cómo encuentro la tangente a una circunferencia en un punto dado?',
        a: 'Encuentra el centro y luego la pendiente del radio desde el centro hasta el punto. La pendiente de la tangente es −1 dividido entre esa. Usa y − y₁ = m(x − x₁) con el punto de la circunferencia.',
      },
      {
        q: '¿Cómo encuentro el punto medio y la longitud de un segmento?',
        a: 'El punto medio es el promedio de las coordenadas x y el promedio de las coordenadas y. La longitud viene de Pitágoras: √((x₂ − x₁)² + (y₂ − y₁)²). Deja la longitud como un radical si no es un número entero.',
      },
      {
        q: '¿Se acepta y = mx + c cuando la pregunta pide ax + by + c = 0?',
        a: 'No, si la forma está indicada. Reordena para que todos los términos estén en un lado y los coeficientes sean enteros. Por ejemplo, y = (2/3)x + 1 se convierte en 2x − 3y + 3 = 0.',
      },
    ],
  },
  'topic:al-mechanics': {
    why: 'La mecánica aplica las matemáticas al movimiento y a las fuerzas. La segunda ley de Newton, las gráficas de velocidad-tiempo, las poleas y los momentos dependen de un diagrama claro y de una elección cuidadosa de la ecuación.',
    key: 'Fuerza resultante = masa × aceleración, la distancia recorrida es el área bajo una gráfica de velocidad-tiempo, y un cuerpo en equilibrio tiene fuerza resultante cero y momento total cero respecto a cualquier punto.',
    mistakes: [
      'Usar una sola fuerza aplicada en F = ma en lugar de la fuerza resultante.',
      'Dividir entre una sola masa en lugar de la masa total en partículas conectadas.',
      'Olvidar el peso de una viga uniforme, que actúa en su punto medio.',
    ],
    examTip: 'Dibuja un diagrama de fuerzas para cada cuerpo antes de escribir ecuaciones. Marca la dirección del movimiento para que cada fuerza tenga el signo correcto.',
    faqs: [
      {
        q: '¿Cómo encuentro la aceleración de dos partículas sobre una polea?',
        a: 'Escribe F = ma para cada partícula, tomando la dirección del movimiento como positiva. La tensión es la misma en ambas ecuaciones, así que al sumarlas desaparece. Despeja a y luego sustituye de vuelta si también necesitas la tensión.',
      },
      {
        q: '¿Dónde debo tomar momentos en un problema de vigas?',
        a: 'Toma momentos respecto a un punto donde actúa una fuerza desconocida, a menudo un apoyo. Esa fuerza entonces no tiene momento y desaparece. Después resuelve en vertical para encontrar la otra incógnita.',
      },
      {
        q: '¿Qué valor de g debo usar?',
        a: 'Usa el valor que da la pregunta. Muchos exámenes de A-Level indican g = 9.8 m s⁻². Si usas un valor redondeado como 10, es posible que tus respuestas no coincidan con el criterios de calificación.',
      },
    ],
  },
  'topic:al-vectors': {
    why: 'Los vectores forman parte del contenido de matemática pura de A-Level Maths y sustentan la mecánica, donde las fuerzas y las velocidades son vectores. Las preguntas evalúan magnitud, dirección, vectores de posición y vectores paralelos, a menudo como partes iniciales breves.',
    key: 'Para a = xi + yj + zk, |a| = √(x² + y² + z²), y AB→ = b − a. Un vector unitario en la dirección de a es a ÷ |a|, y los vectores paralelos son múltiplos escalares uno del otro.',
    mistakes: [
      'Calcular AB→ como a − b en lugar de b − a.',
      'Sumar las componentes en lugar de elevarlas al cuadrado al hallar una magnitud.',
      'Usar tan⁻¹ para una dirección y dar el ángulo agudo cuando una componente es negativa.',
    ],
    examTip: 'Haz un esbozo aproximado del vector antes de hallar un ángulo. El esbozo muestra en qué cuadrante se encuentra, así que puedes comprobar que tu ángulo es razonable.',
    faqs: [
      {
        q: '¿Cómo encuentro el vector de A a B?',
        a: 'Resta los vectores de posición: AB→ = b − a, que es "final menos inicial". El vector BA→ es entonces −AB→.',
      },
      {
        q: '¿Cómo muestro que dos vectores son paralelos?',
        a: 'Muestra que uno es un múltiplo escalar del otro, de modo que b = λa para algún número λ. Encuentra λ con un par de componentes y comprueba que funciona para las demás.',
      },
      {
        q: '¿Cómo encuentro el ángulo que forma un vector con i?',
        a: 'Usa cos θ = (componente en i) ÷ magnitud. Esto da un ángulo entre 0° y 180° y maneja correctamente las componentes negativas. Asegúrate de que tu calculadora esté en modo de grados.',
      },
    ],
  },
  'topic:al-statistics': {
    why: 'La estadística es una parte grande del contenido aplicado de A-Level Maths. Las distribuciones binomial y normal y las pruebas de hipótesis son temas habituales, y sus puntos de método son muy alcanzables.',
    key: 'Para X ~ B(n, p), P(X = r) = C(n, r) × pʳ × (1 − p)ⁿ⁻ʳ, E(X) = np y Var(X) = np(1 − p). Para X ~ N(μ, σ²), estandariza con z = (x − μ)/σ.',
    mistakes: [
      'Omitir C(n, r) al hallar una probabilidad binomial.',
      'Usar la varianza en lugar de la desviación estándar en N(μ, σ²).',
      'Usar P(X = x) en lugar de la probabilidad de la cola en una prueba de hipótesis.',
    ],
    examTip: 'En una prueba de hipótesis, enuncia H₀ y H₁ en términos de p, da la probabilidad o la región crítica y escribe la conclusión en el contexto de la pregunta.',
    faqs: [
      {
        q: '¿Cuándo puedo usar una distribución binomial?',
        a: 'Cuando hay un número fijo de ensayos independientes, cada uno con dos resultados y la misma probabilidad de éxito. Si una pregunta te pide criticar o justificar un modelo, refiérete a estas condiciones en contexto.',
      },
      {
        q: '¿Cuál es la diferencia entre σ y σ² en N(μ, σ²)?',
        a: 'El segundo número de N(μ, σ²) es la varianza. Saca su raíz cuadrada para obtener σ antes de estandarizar. Por ejemplo, N(50, 16) tiene desviación estándar 4.',
      },
      {
        q: '¿Cómo decido si rechazar H₀ en una prueba binomial?',
        a: 'Encuentra la probabilidad de un resultado al menos tan extremo como el observado, suponiendo que H₀ es verdadera. Si es menor o igual que el nivel de significancia, rechaza H₀. De lo contrario, no hay evidencia suficiente para rechazarla.',
      },
    ],
  },
  'topic:al-proof': {
    why: 'La demostración es una parte señalada del programa de A-Level Maths y puede aparecer en cualquier examen de matemática pura. Las preguntas piden demostrar por deducción o por agotamiento (revisión de todos los casos), o refutar un enunciado con un contraejemplo.',
    key: 'Escribe un número par como 2n y uno impar como 2n + 1, donde n es un entero. Para mostrar que un resultado es múltiplo de k, reordénalo en la forma k × (un entero).',
    mistakes: [
      'Revisar unos pocos ejemplos y llamarlo demostración.',
      'Usar la misma letra para dos números impares distintos, lo que solo demuestra el resultado cuando son iguales.',
      'Olvidar el término central al expandir un paréntesis como (3k + 2)².',
    ],
    examTip: 'Termina cada demostración con una oración clara que vuelva al enunciado, por ejemplo "por lo tanto, la suma es un múltiplo de 3".',
    faqs: [
      {
        q: '¿Qué es un contraejemplo?',
        a: 'Un solo caso en el que el enunciado es falso. Un contraejemplo basta para refutar un enunciado que afirma ser verdadero para todos los valores. Muestra el desarrollo que prueba que falla.',
      },
      {
        q: '¿Cuándo debo usar la demostración por agotamiento (revisión de todos los casos)?',
        a: 'Úsala cuando todos los casos caen en un número pequeño de tipos, como n = 3k, 3k + 1 y 3k + 2. Debes revisar todos los casos y luego concluir que el enunciado se cumple en todos ellos.',
      },
      {
        q: '¿Cómo escribo números impares y pares en una demostración?',
        a: 'Usa 2m para un número par y 2m + 1 para un número impar, donde m es un entero. Usa letras distintas, como m y n, cuando los dos números no tienen por qué ser iguales.',
      },
    ],
  },
  'topic:al-exponential-modelling': {
    why: 'Los modelos exponenciales conectan las exponenciales y los logaritmos con datos reales como el crecimiento de la población, la depreciación y el enfriamiento. Las preguntas de A-Level piden usar un modelo, hallar sus constantes con logaritmos y comentar si es razonable.',
    key: 'En P = P₀e^(kt), P₀ es el valor cuando t = 0, y k es positiva para el crecimiento y negativa para el decaimiento. Para hallar k o t, aísla el término exponencial y aplica logaritmos naturales.',
    mistakes: [
      'Aplicar logaritmos antes de que el término exponencial esté solo.',
      'Olvidar restar la constante en un modelo como θ = 20 + 60e^(−kt) antes de aplicar logaritmos.',
      'Perder el signo menos de k en un modelo de decaimiento.',
    ],
    examTip: 'Después de hallar t o k, sustitúyelo de vuelta en el modelo para comprobar que da el valor de la pregunta.',
    faqs: [
      {
        q: '¿Cómo encuentro k a partir de dos valores?',
        a: 'Sustituye los valores conocidos, divide para aislar e^(kt) y luego aplica logaritmos naturales. Por ejemplo, 800 = 500e^(4k) da e^(4k) = 1.6, así que k = (ln 1.6) ÷ 4.',
      },
      {
        q: '¿Qué significa P₀ en un modelo exponencial?',
        a: 'Es el valor cuando t = 0, porque e⁰ = 1. Las preguntas suelen llamarlo valor inicial, y puedes hallarlo dividiendo un valor posterior entre e^(kt).',
      },
      {
        q: '¿Cómo encuentro una vida media o un tiempo de duplicación?',
        a: 'Iguala el modelo a la mitad o al doble del valor inicial, y el valor inicial se cancela. Obtienes e^(kt) = 1/2 o 2, así que el tiempo es (ln 2) ÷ |k|.',
      },
    ],
  },
};
