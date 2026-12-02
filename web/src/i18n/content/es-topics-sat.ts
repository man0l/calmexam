// es-419 (neutral Latin American Spanish) SAT topic overrides (`topic:<topicId>`); each value is a full TopicCopy.
export const ES_TOPICS_SAT: Record<string, unknown> = {
  'topic:sat-linear-equations': {
    why: 'Las ecuaciones lineales están en la base de la mayor parte del dominio de Álgebra del SAT. Si las resuelves con rapidez y claridad, ganas tiempo para las preguntas más difíciles al final de cada módulo.',
    key: 'Haz la misma operación en ambos lados hasta dejar x sola: aplica la propiedad distributiva, junta los términos con x en un lado y divide entre el coeficiente. Si los términos con x se cancelan, la ecuación no tiene solución o tiene infinitas soluciones.',
    mistakes: [
      'Distribuir un número solo al primer término del paréntesis y no al segundo.',
      'Cambiar el signo de un término al pasarlo al otro lado del signo igual y luego cambiarlo otra vez sin darte cuenta.',
      'Resolver para x cuando la pregunta pide una expresión como 3x + 2.',
    ],
    examTip: 'Antes de resolver, vuelve a leer lo que pide la pregunta. Si quiere una expresión como 2x − 5, busca la forma de llegar a ella directamente, sin encontrar x primero.',
    faqs: [
      {
        q: '¿Cómo sé si una ecuación lineal no tiene solución o tiene infinitas soluciones?',
        a: 'Simplifica ambos lados por completo. Si los coeficientes de x son distintos, hay exactamente una solución. Si son iguales y las constantes también son iguales, cualquier x sirve; si son iguales pero las constantes difieren, no hay solución.',
      },
      {
        q: '¿Cuál es la forma más rápida de resolver una ecuación con fracciones?',
        a: 'Multiplica todos los términos de ambos lados por el mínimo común denominador. Así se eliminan las fracciones de una sola vez, y el resto es una ecuación lineal común.',
      },
      {
        q: '¿Qué significa resolver para una expresión en lugar de para x?',
        a: 'Algunas preguntas piden el valor de algo como 4x + 6. Muchas veces la ecuación es un múltiplo de esa expresión, así que una división basta para obtener la respuesta. También puedes hallar x y sustituir, pero toma más tiempo.',
      },
    ],
  },
  'topic:sat-linear-functions': {
    why: 'Las rectas y las funciones lineales aparecen en todo el SAT, tanto en álgebra pura como en problemas de enunciado sobre tasas y costos. Muchas preguntas ponen a prueba si puedes pasar entre dos puntos, una ecuación y una descripción en palabras.',
    key: 'La pendiente es el cambio en y dividido entre el cambio en x, y en y = mx + b la pendiente es m y la intersección con el eje y es (0, b). Las rectas paralelas tienen la misma pendiente, y las pendientes perpendiculares son recíprocos negativos.',
    mistakes: [
      'Dividir el cambio en x entre el cambio en y, lo que deja la pendiente al revés.',
      'Tomar la pendiente de ax + by = c como a/b en lugar de −a/b.',
      'Hallar f(k) cuando la pregunta da f(x) = k y pide x.',
    ],
    examTip: 'Cuando una recta viene dada como ax + by = c, reescríbela primero como y = mx + b. Toma unos segundos y hace que la pendiente y la intersección sean fáciles de leer.',
    faqs: [
      {
        q: '¿Cómo encuentro la intersección con el eje y a partir de dos puntos?',
        a: 'Primero calcula la pendiente con los dos puntos. Luego sustituye uno de los puntos en y = mx + b y despeja b. La intersección con el eje y es el punto (0, b).',
      },
      {
        q: '¿Cuál es la pendiente de una recta perpendicular a una recta dada?',
        a: 'Toma el recíproco negativo de la pendiente original. Para una pendiente de 2/3, la pendiente perpendicular es −3/2. Las dos pendientes se multiplican y dan −1.',
      },
      {
        q: '¿Qué significa la pendiente en un problema de enunciado?',
        a: 'La pendiente es el cambio en la salida por cada aumento de una unidad en la entrada. En un modelo de costos, suele ser el precio por artículo o por hora, y la intersección con el eje y es la tarifa inicial.',
      },
    ],
  },
  'topic:sat-systems': {
    why: 'Los sistemas de dos ecuaciones lineales son una parte habitual del álgebra del SAT. Aparecen como ecuaciones simples, como problemas de enunciado sobre boletos, monedas o precios, y como preguntas sobre cuándo un sistema no tiene solución.',
    key: 'Usa sustitución cuando una ecuación ya da y o x, y eliminación cuando los coeficientes se alinean. Un sistema no tiene solución cuando las rectas tienen la misma pendiente pero distinta intersección.',
    mistakes: [
      'Hallar x y darlo como respuesta cuando la pregunta pide y o x + y.',
      'Cometer un error de signo al restar una ecuación de otra.',
      'Plantear un problema de enunciado con los precios asignados a las incógnitas equivocadas.',
    ],
    examTip: 'Si la pregunta pide x + y o x − y, prueba a sumar o restar las dos ecuaciones antes de despejar cada variable. Muchas veces da la respuesta en un solo paso.',
    faqs: [
      {
        q: '¿Debo usar sustitución o eliminación en el SAT?',
        a: 'Usa sustitución cuando una ecuación ya está despejada para una variable, como y = 3x − 2. Usa eliminación cuando los coeficientes coinciden o es fácil hacerlos coincidir. Ambos métodos dan la misma respuesta, así que elige el que tenga menos aritmética.',
      },
      {
        q: '¿Cómo encuentro k para que un sistema no tenga solución?',
        a: 'Haz que los coeficientes de x y de y sean proporcionales para que las rectas sean paralelas. Después verifica que las constantes no estén en la misma razón; de lo contrario, las rectas son la misma y hay infinitas soluciones.',
      },
      {
        q: '¿Cómo planteo un problema de enunciado de boletos o monedas?',
        a: 'Escribe una ecuación para el número de artículos y otra para el valor total. Por ejemplo, a + s = 120 cuenta los boletos y 12a + 5s = 1090 suma el dinero. Luego resuelve el sistema.',
      },
    ],
  },
  'topic:sat-quadratics': {
    why: 'Las ecuaciones cuadráticas son uno de los principales temas no lineales de la matemática del SAT. Las preguntas piden soluciones, el vértice, el número de soluciones reales y la suma o el producto de las raíces, así que rara vez basta con un solo método.',
    key: 'Para ax² + bx + c = 0, las soluciones suman −b/a y su producto es c/a, y el discriminante b² − 4ac te dice cuántas soluciones reales hay. En la forma vértice y = a(x − h)² + k, el vértice es (h, k).',
    mistakes: [
      'Leer el vértice de y = (x − 3)² + 5 como (−3, 5) en lugar de (3, 5).',
      'Usar −b como la suma de las raíces sin dividir entre a.',
      'Tratar un discriminante igual a cero como dos soluciones en lugar de exactamente una.',
    ],
    examTip: 'Elige la forma que coincida con la pregunta. La forma factorizada da las raíces, la forma vértice da el vértice, y la forma estándar da la intersección con el eje y y la suma y el producto de las raíces.',
    faqs: [
      {
        q: '¿Cómo encuentro la suma de las soluciones sin resolver la ecuación cuadrática?',
        a: 'Escribe la ecuación como ax² + bx + c = 0. La suma de las soluciones es −b/a y el producto es c/a. Esto funciona incluso cuando las soluciones no son números enteros.',
      },
      {
        q: '¿Cómo puedo saber cuántas soluciones reales tiene una ecuación cuadrática?',
        a: 'Calcula el discriminante b² − 4ac. Si es positivo hay dos soluciones reales, si es cero hay una, y si es negativo no hay ninguna.',
      },
      {
        q: '¿Cómo leo el vértice a partir de la forma vértice?',
        a: 'En y = a(x − h)² + k, el vértice es (h, k). La coordenada x tiene el signo opuesto al del número que aparece dentro del paréntesis, así que y = (x + 4)² − 1 tiene su vértice en (−4, −1).',
      },
    ],
  },
  'topic:sat-percentages': {
    why: 'Las preguntas de porcentajes aparecen en el dominio de Resolución de problemas y análisis de datos, a menudo dentro de situaciones reales como precios, impuestos y encuestas. Premian pensar con cuidado sobre de qué se toma el porcentaje.',
    key: 'Un cambio porcentual multiplica por (1 + r) si es un aumento o por (1 − r) si es una disminución. El cambio porcentual es (nuevo − antiguo) ÷ antiguo, y para deshacer un cambio se divide entre el multiplicador.',
    mistakes: [
      'Hallar el precio original sumando el porcentaje de descuento al precio de oferta.',
      'Dividir entre el valor nuevo en lugar del valor original al calcular un cambio porcentual.',
      'Sumar dos cambios porcentuales sucesivos en lugar de multiplicar sus factores.',
    ],
    examTip: 'Convierte cada cambio porcentual en un multiplicador, como 0.85 para un 15% de descuento o 1.06 para un 6% de impuesto. Así el problema se reduce a una multiplicación o una división.',
    faqs: [
      {
        q: '¿Cómo encuentro el precio original después de un descuento?',
        a: 'Divide el precio de oferta entre el multiplicador. Después de un descuento del 20%, el precio de oferta es 0.8 veces el original, así que el original es el precio de oferta dividido entre 0.8.',
      },
      {
        q: '¿Cómo calculo el aumento porcentual entre dos números?',
        a: 'Resta el valor antiguo del valor nuevo y divide entre el valor antiguo. Multiplica por 100 para escribirlo como porcentaje.',
      },
      {
        q: '¿Qué significa "un porcentaje de un porcentaje"?',
        a: 'Significa que aplicas un porcentaje a un grupo más pequeño. Por ejemplo, el 25% del 40% de 600 es 0.25 × 0.4 × 600 = 60. Toma el segundo porcentaje del grupo, no del total original.',
      },
    ],
  },
  'topic:sat-exponentials': {
    why: 'Los modelos exponenciales aparecen en el SAT en situaciones de crecimiento y decaimiento, como poblaciones, inversiones y niveles de un medicamento. Necesitas leer el modelo y también distinguir el cambio exponencial del cambio lineal.',
    key: 'En f(t) = a·bᵗ, a es el valor inicial y b es el factor por cada período de tiempo. Si b = 1 + r, la cantidad crece r en cada período, y si b = 1 − r, disminuye r.',
    mistakes: [
      'Leer un factor de crecimiento de 1.06 como un crecimiento del 106% en lugar de un 6%.',
      'Multiplicar por 2 veces el número de duplicaciones en lugar de elevar 2 a esa potencia.',
      'Usar el tiempo total como exponente en lugar del número de períodos de duplicación o de reducción a la mitad.',
    ],
    examTip: 'Primero encuentra el número de períodos, por ejemplo el tiempo total dividido entre la vida media. Luego escribe la respuesta como el valor inicial por el factor elevado a esa potencia.',
    faqs: [
      {
        q: '¿Cómo encuentro la tasa de crecimiento a partir de una función exponencial?',
        a: 'Mira la base b en a·bᵗ. Réstale 1 a b y escribe el resultado como porcentaje, así que una base de 1.08 significa un crecimiento del 8% por período. Una base de 0.92 significa una disminución del 8% por período.',
      },
      {
        q: '¿Cómo resuelvo un problema de vida media?',
        a: 'Divide el tiempo total entre la vida media para obtener el número de reducciones a la mitad. Luego multiplica la cantidad inicial por 1/2 esa cantidad de veces.',
      },
      {
        q: '¿En qué se diferencia el interés compuesto del interés simple?',
        a: 'El interés simple suma la misma cantidad cada año, calculada sobre el depósito original. El interés compuesto multiplica el saldo por el mismo factor cada año, de modo que los intereses también generan intereses.',
      },
    ],
  },
  'topic:sat-circles': {
    why: 'Las preguntas de círculos en el SAT abarcan longitud de arco, área de un sector, circunferencia y la ecuación de un círculo en el plano xy. Muchas se reducen a una proporción o a un cuadrado completado.',
    key: 'La longitud de la circunferencia es 2πr y el área es πr². Un arco o un sector es la fracción (ángulo ÷ 360°) del círculo completo, y (x − h)² + (y − k)² = r² es un círculo con centro (h, k) y radio r.',
    mistakes: [
      'Usar el diámetro como radio en la fórmula del área.',
      'Dar r² como el radio al leer la ecuación de un círculo.',
      'Leer el centro de (x + 3)² + (y − 2)² = 25 como (3, −2) en lugar de (−3, 2).',
    ],
    examTip: 'Para arcos y sectores, escribe primero la fracción del círculo. Multiplica esa fracción por la circunferencia para un arco, o por el área para un sector.',
    faqs: [
      {
        q: '¿Cómo encuentro el radio a partir de una ecuación de círculo que no está en forma estándar?',
        a: 'Agrupa los términos en x y los términos en y, y luego completa el cuadrado en cada grupo. Pasa las constantes al lado derecho, y ese lado derecho es r². Saca la raíz cuadrada para obtener el radio.',
      },
      {
        q: '¿Cuál es la fórmula de la longitud de arco?',
        a: 'La longitud de arco es (ángulo central ÷ 360°) × 2πr. Si el ángulo está en radianes, la longitud de arco es simplemente el radio por el ángulo.',
      },
      {
        q: '¿Cómo verifico si un punto está sobre un círculo?',
        a: 'Sustituye el punto en la ecuación del círculo. Si el lado izquierdo es igual a r², el punto está sobre el círculo. Si es menor, el punto está dentro, y si es mayor, el punto está fuera.',
      },
    ],
  },
  'topic:sat-geometry': {
    why: 'Los triángulos rectángulos aparecen en toda la geometría y la trigonometría del SAT. Conocer el teorema de Pitágoras, las ternas comunes y los dos triángulos rectángulos especiales ahorra muchos cálculos.',
    key: 'En un triángulo rectángulo, a² + b² = c². Un triángulo de 45°, 45°, 90° tiene lados en la razón 1 : 1 : √2, y un triángulo de 30°, 60°, 90° tiene lados en la razón 1 : √3 : 2.',
    mistakes: [
      'Sumar las longitudes de los lados en lugar de sus cuadrados.',
      'Intercambiar los catetos en un triángulo de 30°, 60°, 90°, de modo que √3 queda en el lado opuesto a 30°.',
      'Dividir entre 2 la hipotenusa de un triángulo de 45°, 45°, 90° en lugar de dividir entre √2.',
    ],
    examTip: 'Aprende las ternas 3-4-5, 5-12-13, 8-15-17 y 7-24-25, y sus múltiplos. Cuando dos lados coinciden con una de ellas, puedes escribir el tercer lado de inmediato.',
    faqs: [
      {
        q: '¿Cuáles son las razones entre los lados de los triángulos rectángulos especiales?',
        a: 'Un triángulo de 45°, 45°, 90° tiene catetos de igual longitud y una hipotenusa que es un cateto por √2. Un triángulo de 30°, 60°, 90° tiene una hipotenusa del doble del cateto corto, y el cateto largo es el cateto corto por √3.',
      },
      {
        q: '¿Cómo encuentro la distancia entre dos puntos?',
        a: 'Encuentra el cambio horizontal y el cambio vertical entre los puntos. Úsalos como los catetos de un triángulo rectángulo y aplica el teorema de Pitágoras.',
      },
      {
        q: '¿Cómo se usan los triángulos semejantes en las preguntas de triángulos rectángulos?',
        a: 'Los triángulos semejantes tienen ángulos iguales, así que sus lados correspondientes comparten un mismo factor de escala. Encuentra el factor de escala con un par de lados y luego multiplica para obtener el lado que falta.',
      },
    ],
  },
  'topic:sat-statistics': {
    why: 'Las preguntas sobre la media en el SAT suelen ir más allá de sumar y dividir. Preguntan qué pasa cuando se quita o se agrega un valor, cómo se combinan dos grupos, o cómo cambia la media si cambias todos los valores.',
    key: 'La media es igual al total dividido entre la cantidad, así que el total es igual a la media por la cantidad. La mayoría de las preguntas sobre la media se vuelven más fáciles cuando trabajas con totales en lugar de medias.',
    mistakes: [
      'Promediar las medias de dos grupos de distinto tamaño en lugar de usar una media ponderada.',
      'Mantener la cantidad anterior después de quitar un valor de un conjunto de datos.',
      'Pensar que sumar una constante a cada valor deja la media sin cambios.',
    ],
    examTip: 'Convierte primero cada media de la pregunta en un total. Suma o resta los totales y divide entre la nueva cantidad al final.',
    faqs: [
      {
        q: '¿Cómo encuentro la media combinada de dos grupos?',
        a: 'Multiplica la media de cada grupo por su tamaño para obtener los totales. Suma los totales y divide entre el número total de miembros. La media combinada queda más cerca de la media del grupo más grande.',
      },
      {
        q: '¿Qué pasa con la media si sumo el mismo número a cada valor?',
        a: 'La media aumenta en ese mismo número. Si multiplicas cada valor por un número, la media también se multiplica por ese número.',
      },
      {
        q: '¿Cómo encuentro rápidamente la media de enteros consecutivos?',
        a: 'Para números igualmente espaciados, la media es igual al valor central, que también es el promedio del primer y el último valor. Con una cantidad impar, es el número que queda exactamente en el medio.',
      },
    ],
  },
  'topic:sat-ratios': {
    why: 'Las razones y las tasas aparecen en muchos problemas de enunciado del SAT, desde recetas y mapas hasta velocidad y conversiones de unidades. Plantearlas con claridad ahorra tiempo en preguntas que parecen largas pero solo necesitan una proporción.',
    key: 'Escribe las dos cantidades como una fracción, mantén las unidades en el mismo orden en ambos lados, y escala o multiplica en cruz. La velocidad promedio es la distancia total dividida entre el tiempo total.',
    mistakes: [
      'Invertir un lado de una proporción de modo que las unidades ya no coincidan.',
      'Promediar dos velocidades en lugar de dividir la distancia total entre el tiempo total.',
      'Convertir solo una parte de una tasa, como horas a minutos pero no minutos a segundos.',
    ],
    examTip: 'Escribe las unidades junto a cada número en una conversión y verifica que las unidades no deseadas se cancelen antes de calcular.',
    faqs: [
      {
        q: '¿Cómo planteo una proporción en el SAT?',
        a: 'Pon las cantidades equivalentes en la misma posición en ambos lados, por ejemplo tazas sobre panecillos igual a tazas sobre panecillos. Luego multiplica en cruz y resuelve. Si las unidades están en distinto orden en cada lado, la respuesta será incorrecta.',
      },
      {
        q: '¿Por qué la velocidad promedio no es el promedio de las dos velocidades?',
        a: 'Un viaje suele pasar tiempos distintos a cada velocidad, así que las velocidades no pesan igual. Encuentra la distancia total y el tiempo total, y luego divide. El promedio simple solo funciona cuando los tiempos son iguales.',
      },
      {
        q: '¿Cómo manejo una razón como 3 a 5 cuando conozco el total?',
        a: 'Suma las partes para obtener el número de partes iguales, aquí 8. Divide el total entre 8 para hallar una parte, y luego multiplica por 3 o por 5. Así obtienes cada grupo y cualquier diferencia entre ellos.',
      },
    ],
  },
  'topic:sat-probability': {
    why: 'Las preguntas de probabilidad del SAT suelen tratar de contar con cuidado, a menudo a partir de una tabla de doble entrada. Lo difícil es elegir el denominador correcto, no la aritmética.',
    key: 'La probabilidad es el número de resultados favorables dividido entre el número de resultados posibles. En una probabilidad condicional, la condición decide el denominador, y para eventos independientes se multiplica.',
    mistakes: [
      'Dividir entre el total general de una tabla cuando la pregunta te limita a una fila o una columna.',
      'Sumar probabilidades de eventos independientes cuando deberías multiplicarlas.',
      'Olvidar que la probabilidad de que ocurra al menos un evento es 1 menos la probabilidad de que no ocurra ninguno.',
    ],
    examTip: 'Subraya las palabras que siguen a "dado que" o "de los" en la pregunta, porque ese grupo es tu denominador.',
    faqs: [
      {
        q: '¿Cómo encuentro una probabilidad condicional a partir de una tabla de doble entrada?',
        a: 'Encuentra la fila o la columna que nombra la condición y usa su total como denominador. El numerador es la celda donde esa fila o columna se cruza con el resultado que buscas. Ignora el resto de la tabla.',
      },
      {
        q: '¿Cuándo multiplico probabilidades?',
        a: 'Multiplica cuando quieres que dos eventos independientes ocurran ambos, como dos extracciones con reemplazo. Si el primer elemento no se devuelve, la segunda probabilidad cambia, así que ajusta los conteos antes de multiplicar.',
      },
      {
        q: '¿Cuál es la forma más rápida de hallar la probabilidad de que algo no ocurra?',
        a: 'Resta de 1 la probabilidad de que sí ocurra. Con conteos, también puedes sumar los resultados que no son el indicado y dividir entre el total. Ambos métodos dan la misma fracción.',
      },
    ],
  },
  'topic:sat-inequalities': {
    why: 'Las desigualdades aparecen como álgebra simple y como problemas de enunciado de presupuesto o de horas mínimas en el SAT. Muchas preguntas también piden el mayor o el menor número entero, lo que agrega un paso de redondeo.',
    key: 'Resuelve una desigualdad como una ecuación, pero invierte el signo siempre que multipliques o dividas entre un número negativo. En los problemas de enunciado, redondea en la dirección que permita la situación.',
    mistakes: [
      'Dividir entre un número negativo y dejar el signo de la desigualdad igual.',
      'Redondear hacia arriba la respuesta de un presupuesto, lo que gasta más dinero del disponible.',
      'Probar un punto en una sola desigualdad de un sistema.',
    ],
    examTip: 'Después de resolver, sustituye un número fácil del rango de tu respuesta para confirmar que el signo apunta en la dirección correcta.',
    faqs: [
      {
        q: '¿Cuándo invierto el signo de la desigualdad?',
        a: 'Inviértelo cuando multipliques o dividas ambos lados entre un número negativo. Sumar o restar nunca cambia la dirección. En una desigualdad compuesta, invierte ambos signos a la vez.',
      },
      {
        q: '¿Cómo encuentro el mayor entero que cumple una desigualdad?',
        a: 'Despeja x primero y luego observa el valor del límite. Si x debe ser menor que un número no entero, redondea hacia abajo. Si el límite es un entero y la desigualdad es estricta, el límite mismo no cuenta.',
      },
      {
        q: '¿Cómo verifico qué punto cumple un sistema de desigualdades?',
        a: 'Sustituye los valores de x y y de cada punto en todas las desigualdades. Un punto es solución solo si todas las desigualdades son verdaderas. Una sola que falle lo descarta.',
      },
    ],
  },
  'topic:sat-area-volume': {
    why: 'La hoja de referencia del SAT enumera las principales fórmulas de área y volumen, pero las preguntas ponen a prueba si las aplicas correctamente a figuras compuestas, diámetros y figuras a escala. Las respuestas suelen dejarse en términos de π.',
    key: 'Divide una figura compuesta en piezas simples y suma o resta sus áreas. Si cada longitud se multiplica por k, el área se multiplica por k² y el volumen por k³.',
    mistakes: [
      'Usar el diámetro en lugar del radio en πr² o πr²h.',
      'Olvidar el 1/3 en el volumen de un cono o el 4/3 en el volumen de una esfera.',
      'Multiplicar un área o un volumen por el factor de escala k en lugar de k² o k³.',
    ],
    examTip: 'Escribe el radio antes de usar cualquier fórmula de círculo, cilindro, cono o esfera, sobre todo cuando la pregunta da un diámetro.',
    faqs: [
      {
        q: '¿Necesito memorizar las fórmulas de área y volumen para el SAT?',
        a: 'El examen ofrece una hoja de referencia con las fórmulas comunes, incluido el volumen del cilindro, el cono y la esfera. Conocerlas de antemano ahorra tiempo. La habilidad principal es elegir la fórmula correcta y el radio o la altura correctos.',
      },
      {
        q: '¿Cómo cambia el área y el volumen al escalar una figura?',
        a: 'Si cada longitud se multiplica por k, el área se multiplica por k al cuadrado y el volumen por k al cubo. Por ejemplo, duplicar las longitudes hace que el área sea 4 veces mayor y el volumen 8 veces mayor.',
      },
      {
        q: '¿Cómo encuentro el área de una figura compuesta?',
        a: 'Divídela en rectángulos, triángulos y partes de círculos. Calcula cada área y luego súmalas, o resta una pieza que haya sido recortada. Mantén los términos con π por separado para que la respuesta siga siendo exacta.',
      },
    ],
  },
  'topic:sat-trigonometry': {
    why: 'La trigonometría del SAT es sobre todo trabajo con triángulos rectángulos: seno, coseno y tangente como razones entre lados, la relación entre ángulos complementarios y la medida en radianes. Los números suelen ser ternas pitagóricas, por lo que se esperan fracciones exactas.',
    key: 'Para el ángulo A, sin A es el cateto opuesto sobre la hipotenusa, cos A es el cateto adyacente sobre la hipotenusa, y tan A es el opuesto sobre el adyacente. sin x° = cos(90° − x°), y 180° equivale a π radianes.',
    mistakes: [
      'Leer el cateto opuesto y el adyacente desde el ángulo equivocado.',
      'Igualar entre sí los ángulos complementarios en lugar de sumarlos para que den 90°.',
      'Usar 360° en lugar de 180° para π al convertir entre grados y radianes.',
    ],
    examTip: 'Rotula los lados como opuesto, adyacente e hipotenusa a partir del ángulo de la pregunta antes de escribir cualquier razón.',
    faqs: [
      {
        q: '¿Qué significa sin x = cos(90° − x) en el SAT?',
        a: 'Los dos ángulos agudos de un triángulo rectángulo suman 90°, y el lado opuesto a un ángulo es adyacente al otro. Por eso el seno de un ángulo agudo es igual al coseno del otro. Si sin a° = cos b° para ángulos agudos, entonces a + b = 90.',
      },
      {
        q: '¿Cómo convierto grados a radianes?',
        a: 'Multiplica la medida en grados por π/180. Para pasar de radianes a grados, multiplica por 180/π. Por ejemplo, 60° es π/3 radianes.',
      },
      {
        q: '¿Cómo encuentro un lado que falta cuando conozco una razón trigonométrica?',
        a: 'La razón te dice la forma del triángulo, por ejemplo sin A = 5/13. Usa el lado dado para hallar el factor de escala y luego encuentra el tercer lado con el teorema de Pitágoras o una terna conocida. Multiplica cada lado básico por el mismo factor de escala.',
      },
    ],
  },
  'topic:sat-nonlinear-functions': {
    why: 'Las preguntas de funciones no lineales en el SAT abarcan composición, valor absoluto, ceros de polinomios, transformaciones y modelos exponenciales. Premian leer con cuidado la notación de funciones.',
    key: 'Evalúa las composiciones de adentro hacia afuera. Los ceros salen de igualar a 0 cada factor, y f(x + a) + b mueve la gráfica a unidades a la izquierda y b unidades hacia arriba.',
    mistakes: [
      'Calcular g(f(x)) cuando la pregunta pide f(g(x)).',
      'Leer un factor x + 3 como un cero en 3 en lugar de −3.',
      'Desplazar una gráfica a la derecha para f(x + a) cuando en realidad se mueve a la izquierda.',
    ],
    examTip: 'Para una composición, escribe primero el valor interno en su propia línea y luego sustitúyelo en la función externa.',
    faqs: [
      {
        q: '¿Cómo evalúo f(g(x)) en el SAT?',
        a: 'Empieza con la función interna. Encuentra g del número dado y luego usa ese resultado como entrada de f. Hacerlo en el otro orden normalmente da una respuesta distinta.',
      },
      {
        q: '¿Cómo resuelvo una ecuación de valor absoluto?',
        a: 'Primero aísla el valor absoluto en un lado. Luego sepárala en dos ecuaciones, una igual al valor positivo y otra igual al valor negativo. Un valor absoluto igual a un número negativo no tiene solución.',
      },
      {
        q: '¿Cómo cambian los desplazamientos el vértice de una parábola?',
        a: 'Si f tiene vértice (h, k), entonces f(x + a) + b tiene vértice (h − a, k + b). Un cambio dentro del paréntesis mueve la gráfica en sentido opuesto en horizontal. Un cambio fuera la mueve en el mismo sentido en vertical.',
      },
    ],
  },
  'topic:sat-data': {
    why: 'Las preguntas de datos en el SAT te piden leer listas, tablas de frecuencias y tablas de doble entrada, y comparar medidas como la media, la mediana y el rango. Ponen a prueba la lectura atenta más que los cálculos largos.',
    key: 'Ordena los datos antes de hallar una mediana, y usa las frecuencias para contar los valores repetidos. Un valor atípico afecta mucho más a la media que a la mediana.',
    mistakes: [
      'Hallar el punto medio de una lista sin ordenar.',
      'Tomar la mediana de las frecuencias en lugar de los valores de los datos.',
      'Usar el total general de una tabla cuando la pregunta es sobre un solo grupo.',
    ],
    examTip: 'Con una tabla de frecuencias, escribe totales acumulados junto a las frecuencias para ver qué valor ocupa la posición central.',
    faqs: [
      {
        q: '¿Cómo encuentro la mediana a partir de una tabla de frecuencias?',
        a: 'Suma las frecuencias para obtener el número de datos. Encuentra la posición central y luego usa los totales acumulados para ver qué valor alcanza esa posición. Si la cantidad es par, promedia los dos valores centrales.',
      },
      {
        q: '¿Cómo afecta un valor atípico a la media y a la mediana?',
        a: 'Un valor muy grande o muy pequeño cambia mucho la media porque forma parte de la suma. La mediana depende solo de la posición central, así que cambia poco o nada. Por eso la mediana suele ser un mejor resumen para datos sesgados.',
      },
      {
        q: '¿Cómo encuentro un porcentaje a partir de una tabla de doble entrada?',
        a: 'Decide de qué grupo trata la pregunta y usa su total como el todo. Divide la celda correspondiente entre ese total y multiplica por 100. Usar el total de la fila o columna equivocada es el error más común.',
      },
    ],
  },
};
