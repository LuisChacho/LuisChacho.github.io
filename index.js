const dbPreguntas = [
    // 1-8: Propiedades de Potencias
    { categoria: "Propiedades de Potencias", pregunta: "Simplifica la siguiente expresión matemática: 2³ · 2⁴", opciones: { A: "2⁷", B: "2¹²", C: "4⁷", D: "4¹²" }, correcta: "A", de: "Por ley de exponentes, al multiplicar bases idénticas se conserva la base y se suman los exponentes: 3 + 4 = 7." },
    { categoria: "Propiedades de Potencias", pregunta: "Reduce a su forma más simple: (3²)⁴", opciones: { A: "3⁶", B: "3⁸", C: "9⁴", D: "3²" }, correcta: "B", de: "Propiedad de potencia de otra potencia: se mantiene la base y los exponentes se multiplican directamente (2 · 4 = 8)." },
    { categoria: "Propiedades de Potencias", pregunta: "Encuentra el valor de este cociente: 5⁶ / 5⁴", opciones: { A: "5¹⁰", B: "1²", C: "5²", D: "25²" }, correcta: "C", de: "Para la división de bases idénticas, se conserva la base y se resta el exponente inferior del superior (6 - 4 = 2)." },
    { categoria: "Propiedades de Potencias", pregunta: "¿Cuál es el resultado numérico exacto de: 10⁰?", opciones: { A: "0", B: "1", C: "10", D: "Indefinido" }, correcta: "B", de: "Por definición algebraica universal, cualquier número real diferente de cero elevado a la potencia cero equivale a 1." },
    { categoria: "Propiedades de Potencias", pregunta: "Aplica la propiedad distributiva en: (2 · 3)³", opciones: { A: "2³ · 3³", B: "2 · 3³", C: "6⁶", D: "2³ + 3³" }, correcta: "A", de: "La potencia de un producto distribuye el exponente afectando de manera individual a cada factor interno." },
    { categoria: "Propiedades de Potencias", pregunta: "Simplifica al máximo la división: 2⁸ / 4²", opciones: { A: "2⁴", B: "2⁶", C: "1⁴", D: "2²" }, correcta: "A", de: "Expresando el 4 como base 2 resulta 4² = (2²)² = 2⁴. Luego, al restar exponentes obtenemos 2⁸ / 2⁴ = 2⁴." },
    { categoria: "Propiedades de Potencias", pregunta: "Reduce la siguiente expresión: 3³ · 3⁻¹", opciones: { A: "3", B: "9", C: "27", D: "1" }, correcta: "B", de: "Sumando algebraicamente los exponentes resulta 3 + (-1) = 2. Por lo tanto, 3² equivale a 9." },
    { categoria: "Propiedades de Potencias", pregunta: "Determina el cociente de la expresión: 10⁵ / 10³", opciones: { A: "100", B: "10", C: "1000", D: "2" }, correcta: "A", de: "Se restan los exponentes de manera directa obteniendo 10², cuyo valor desarrollado corresponde a 100." },
    
    // 9-16: Simplificación de Expresiones
    { categoria: "Simplificación de Expresiones", pregunta: "Simplifica la fracción fraccionaria: (4x + 8) / 4", opciones: { A: "x + 8", B: "4x + 2", C: "x + 2", D: "2x + 4" }, correcta: "C", de: "Extrayendo el factor común en el numerador se obtiene 4(x + 2). Al cancelar el divisor común, queda x + 2." },
    { categoria: "Simplificación de Expresiones", pregunta: "Agrupa los términos semejantes: 3x + 5y - 2x + y", opciones: { A: "x + 6y", B: "5x + 6y", C: "x + 4y", D: "5x + 4y" }, correcta: "A", de: "Operando de forma independiente las variables afines: 3x - 2x = x, mientras que 5y + y = 6y." },
    { categoria: "Simplificación de Expresiones", pregunta: "Descompón el siguiente radical: √50", opciones: { A: "2√5", B: "5√2", C: "25√2", D: "10√5" }, correcta: "B", de: "Desglosando el número interno como 25 · 2, la raíz cuadrada perfecta de 25 se extrae como el entero 5 fuera del radical." },
    { categoria: "Simplificación de Expresiones", pregunta: "Desarrolla el siguiente producto notable: (x + 3)(x - 3)", opciones: { A: "x² + 9", B: "x² - 6x - 9", C: "x² - 9", D: "x² - 6" }, correcta: "C", de: "Representa algebraicamente una diferencia de cuadrados perfectos cuya forma estructurada es x² - 3², es decir, x² - 9." },
    { categoria: "Simplificación de Expresiones", pregunta: "Reduce la fracción polinomial: (x² - 1) / (x - 1)", opciones: { A: "x - 1", B: "x", C: "x + 1", D: "1" }, correcta: "C", de: "Factorizando el numerador como binomios conjugados (x-1)(x+1) y simplificando el término idéntico inferior, se obtiene x + 1." },
    { categoria: "Simplificación de Expresiones", pregunta: "Efectúa y reduce los paréntesis: 2(x - 3) - 3(x - 2)", opciones: { A: "-x", B: "-x - 12", C: "x", D: "-x - 6" }, correcta: "A", de: "Distribuyendo: 2x - 6 - 3x + 6. Los términos numéricos se anulan mutuamente y 2x - 3x resulta en -x." },
    { categoria: "Simplificación de Expresiones", pregunta: "Reduce la combinación de exponentes: (a³ · a²) / a⁴", opciones: { A: "a", B: "a²", C: "a⁹", D: "1" }, correcta: "A", de: "El numerador se consolida sumando exponentes como a⁵. Al realizar la división y restar el denominador obtenemos a¹ = a." },
    { categoria: "Simplificación de Expresiones", pregunta: "Simplifica la siguiente expresión: (x² - 4) / (x + 2)", opciones: { A: "x - 2", B: "x + 2", C: "x - 4", D: "2" }, correcta: "A", de: "El numerador equivale al producto (x - 2)(x + 2). Al cancelar el binomio del denominador, nos queda únicamente x - 2." },

    // 17-25: Inserción de Operadores
    { categoria: "Inserción de Operadores", pregunta: "Determina los operadores que satisfacen la igualdad: 4 __ 5 __ 2 = 22", opciones: { A: "+ , *", B: "* , +", C: "- , *", D: "* , -" }, correcta: "B", de: "Siguiendo la jerarquía operacional: 4 · 5 = 20. Posteriormente, sumando las 2 unidades alcanzamos el total de 22." },
    { categoria: "Inserción de Operadores", pregunta: "Elige los signos correctos para validar: 10 __ 2 __ 3 = 8", opciones: { A: "/ , +", B: "- , +", C: "+ , -", D: "/ , -" }, correcta: "A", de: "Resolviendo en orden jerárquico: 10 / 2 nos da 5. Al agregar las 3 unidades aditivas se consolida el 8." },
    { categoria: "Inserción de Operadores", pregunta: "Identifica los operadores ocultos: 20 __ 5 __ 2 = 6", opciones: { A: "/ , +", B: "- , /", C: "/ , *", D: "- , +" }, correcta: "A", de: "Efectuando la primera división se obtiene 20 / 5 = 4. Añadiendo el operador de suma con el 2 obtenemos 6." },
    { categoria: "Inserción de Operadores", pregunta: "Determina los signos lógicos que faltan: 7 __ 2 __ 5 = 9", opciones: { A: "* , -", B: "+ , -", C: "- , +", D: "+ , +" }, correcta: "A", de: "La multiplicación debe anteceder: 7 · 2 = 14. Al restar las 5 unidades finales obtenemos la igualdad de 9." },
    { categoria: "Inserción de Operadores", pregunta: "Completa los espacios con operadores válidos: 12 __ 4 __ 2 = 6", opciones: { A: "/ , *", B: "- , /", C: "+ , /", D: "/ , +" }, correcta: "A", de: "Dividiendo inicialmente: 12 / 4 = 3. Al multiplicar este subtotal por las 2 unidades indicadas resulta 6." },
    { categoria: "Inserción de Operadores", pregunta: "¿Qué operadores dan validez al enunciado matemático? 15 __ 3 __ 2 = 10", opciones: { A: "/ , *", B: "* , /", C: "+ , -", D: "- , +" }, correcta: "A", de: "El orden correcto exige realizar 15 / 3 = 5, y multiplicando este resultado por 2 logramos la meta de 10." },
    { categoria: "Inserción de Operadores", pregunta: "Encuentra los signos aritméticos adecuados: 9 __ 3 __ 3 = 6", opciones: { A: "/ , +", B: "* , -", C: "+ , -", D: "- , +" }, correcta: "A", de: "Realizando la operación de izquierda a derecha: 9 / 3 es igual a 3, y añadiendo 3 se obtiene el 6 requerido." },
    { categoria: "Inserción de Operadores", pregunta: "Selecciona los operadores indicados para la igualdad: 6 __ 2 __ 5 = 17", opciones: { A: "* , +", B: "+ , *", C: "- , *", D: "* , -" }, correcta: "A", de: "Respetando prioridades aritméticas: 6 · 2 = 12. Sumándole el término independiente 5 totaliza 17." },
    { categoria: "Inserción de Operadores", pregunta: "Establece los signos operativos faltantes: 30 __ 10 __ 5 = 8", opciones: { A: "/ , +", B: "- , +", C: "+ , /", D: "/ , -" }, correcta: "A", de: "Dividiendo los dos primeros términos resulta 30 / 10 = 3. Añadiendo la suma con el 5 da el total exacto de 8." },

    // 26-34: Planteamiento de Ecuaciones
    { categoria: "Planteamiento de Ecuaciones", pregunta: "El doble de un número aumentado en 7 unidades da como resultado 25. ¿Cuál es dicho número?", opciones: { A: "9", B: "11", C: "14", D: "18" }, correcta: "A", de: "Se modela algebraicamente como 2x + 7 = 25 -> 2x = 18. Al despejar la incógnita nos da x = 9." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "Tres números enteros de valor consecutivo suman 24 en total. Determina el número más alto.", opciones: { A: "7", B: "8", C: "9", D: "10" }, correcta: "C", de: "Definiendo x + (x+1) + (x+2) = 24 -> 3x + 3 = 24 -> x = 7. El mayor de ellos corresponde a 7 + 2 = 9." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "La tercera parte de un número es 4 unidades menor que la mitad del mismo. Halla el número.", opciones: { A: "12", B: "24", C: "36", D: "48" }, correcta: "B", de: "Estructurando: x/3 = x/2 - 4. Multiplicando todo por 6 obtenemos 2x = 3x - 24, despejando la incógnita resulta x = 24." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "Un bolígrafo y un borrador cuestan un total de $1.10. Si el bolígrafo cuesta $1.00 más que el borrador, ¿cuánto cuesta el borrador?", opciones: { A: "$0.10", B: "$0.05", C: "$0.55", D: "$0.15" }, correcta: "B", de: "Planteamos b + (b + 1.00) = 1.10 -> 2b = 0.10. De esta manera determinamos que el borrador cuesta $0.05." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "Gasté la mitad de mi capital y luego la mitad del remanente, quedándome con un saldo de $15. ¿Cuánto dinero tenía inicialmente?", opciones: { A: "$30", B: "$45", C: "$60", D: "$90" }, correcta: "C", de: "Perder esas fracciones de forma sucesiva implica retener 1/4 del total original. Así, 1/4 · x = 15 -> x = 60." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "Si restamos 8 del triple de una cantidad desconocida, obtenemos como resultado 16. Halla dicha cantidad.", opciones: { A: "6", B: "8", C: "5", D: "7" }, correcta: "B", de: "La ecuación lineal correspondiente es 3x - 8 = 16 -> 3x = 24. Al realizar la división obtenemos x = 8." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "La suma de dos valores numéricos es 15 y su diferencia es igual a 3. Identifica el valor mayor.", opciones: { A: "9", B: "6", C: "8", D: "7" }, correcta: "A", de: "Resolviendo mediante reducción directa: (x + y) + (x - y) = 15 + 3 -> 2x = 18. Por lo tanto, el mayor es x = 9." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "Un número multiplicado por 4 y disminuido en 5 da como producto final 15. ¿Cuál es el número?", opciones: { A: "5", B: "4", C: "6", D: "3" }, correcta: "A", de: "Traduciendo el enunciado: 4x - 5 = 15 -> 4x = 20. Al resolver la división resulta x = 5." },
    { categoria: "Planteamiento de Ecuaciones", pregunta: "El perímetro de un terreno rectangular es de 20 metros. Si la base mide 2 metros más que la altura, ¿cuánto mide su altura?", opciones: { A: "4 m", B: "6 m", C: "5 m", D: "3 m" }, correcta: "A", de: "El perímetro es 2(base + altura) -> 2((h + 2) + h) = 20 -> 4h + 4 = 20 -> h = 4 metros." },

    // 35-43: Sistemas de Ecuaciones
    { categoria: "Sistemas de Ecuaciones", pregunta: "Resuelve el siguiente sistema lineal: x + y = 10 ; x - y = 4. Determina el valor exacto de x.", opciones: { A: "5", B: "6", C: "7", D: "3" }, correcta: "C", de: "Sumando ambas ecuaciones de forma directa las 'y' se cancelan: 2x = 14, lo cual nos da como respuesta x = 7." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "En una granja hay gallinas y conejos. Contamos 15 cabezas y un total de 50 patas. ¿Cuántos conejos habitan en la granja?", opciones: { A: "5", B: "10", C: "8", D: "7" }, correcta: "B", de: "Planteando x + y = 15 (cabezas) y 2x + 4y = 50 (patas). Resolviendo el sistema algebraico determinamos que hay 10 conejos." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Si se conoce que 2x + y = 8 y que además x - y = 1, calcula el producto de las variables (x · y).", opciones: { A: "6", B: "4", C: "3", D: "2" }, correcta: "A", de: "Sumando las expresiones obtenemos 3x = 9 -> x = 3. Consecuentemente y = 2. Su producto es 3 · 2 = 6." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Halla el valor numérico de la variable 'y' en el sistema: 3x + 2y = 12 ; x = y - 1", opciones: { A: "2", B: "3", C: "1", D: "4" }, correcta: "B", de: "Sustituyendo la segunda ecuación en la primera: 3(y - 1) + 2y = 12 -> 5y - 3 = 12 -> 5y = 15 -> y = 3." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Dos números suman 40 unidades y uno de ellos es el triple del otro. ¿Cuánto vale el menor de ellos?", opciones: { A: "10", B: "20", C: "30", D: "5" }, correcta: "A", de: "Modelando el enunciado: x + 3x = 40 -> 4x = 40 -> x = 10. Los valores numéricos son 10 y 30." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Determina el valor de la incógnita x en el sistema: 2x + 2y = 20 ; y = 3", opciones: { A: "5", B: "7", C: "6", D: "4" }, correcta: "B", de: "Sustitución directa de la constante: 2x + 2(3) = 20 -> 2x + 6 = 20 -> 2x = 14 -> x = 7." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Si se define que x + 2y = 8 y conocemos de antemano que x = 2, ¿cuánto vale la variable 'y'?", opciones: { A: "3", B: "2", C: "4", D: "1" }, correcta: "A", de: "Reemplazando el valor asignado en la expresión lineal: 2 + 2y = 8 -> 2y = 6, deduciendo que la variable y = 3." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Resuelve para la incógnita x el sistema simultáneo: x - y = 2 ; x + y = 12", opciones: { A: "7", B: "5", C: "6", D: "8" }, correcta: "A", de: "Mediante adición lineal de las ecuaciones eliminamos 'y' resultando 2x = 14, por lo tanto x = 7." },
    { categoria: "Sistemas de Ecuaciones", pregunta: "Si x + y = 20 y se cumple que x = 4y, determina cuál es el valor numérico de la variable y.", opciones: { A: "4", B: "5", C: "16", D: "2" }, correcta: "A", de: "Sustituyendo el equivalente de x obtenemos: 4y + y = 20 -> 5y = 20. Al despejar el multiplicador resulta y = 4." },

    // 44-50: Problemas de Edades
    { categoria: "Problemas de Edades", pregunta: "La edad de Juan equivale al doble de la edad de Pedro. Si ambas edades suman 36 años, ¿cuántos años tiene Pedro?", opciones: { A: "12 años", B: "18 años", C: "24 años", D: "10 años" }, correcta: "A", de: "Estructurando el problema: 2x + x = 36 -> 3x = 36. Dividiendo de manera directa obtenemos que Pedro tiene 12 años." },
    { categoria: "Problemas de Edades", pregunta: "Hace 5 años la edad de María era el triple de la de su hijo. Si hoy el hijo tiene 15 años, ¿qué edad tiene María actualmente?", opciones: { A: "30 años", B: "35 años", C: "40 años", D: "45 años" }, correcta: "B", de: "Hace 5 años el hijo tenía 10 años, por tanto María tenía 30 años en ese entonces. Hoy tiene 30 + 5 = 35 años." },
    { categoria: "Problemas de Edades", pregunta: "Un padre tiene 40 años y su hijo tiene 10. ¿Dentro de cuántos años la edad del padre triplicará la de su hijo?", opciones: { A: "5 años", B: "10 años", C: "15 años", D: "20 años" }, correcta: "A", de: "Estableciendo la ecuación a futuro: 40 + x = 3(10 + x) -> 40 + x = 30 + 3x -> 10 = 2x -> x = 5 años." },
    { categoria: "Problemas de Edades", pregunta: "La suma de las edades de dos hermanos es de 22 años. Si el mayor supera al menor por 4 años, ¿cuál es la edad del menor?", opciones: { A: "7 años", B: "9 años", C: "13 años", D: "11 años" }, correcta: "B", de: "Formulamos la relación como x + (x + 4) = 22 -> 2x = 18, lo cual demuestra que el hermano menor tiene 9 años." },
    { categoria: "Problemas de Edades", pregunta: "Dentro de 12 años la edad de Carlos será exactamente el triple de su edad actual. ¿Cuántos años tiene Carlos el día de hoy?", opciones: { A: "4 años", B: "6 años", C: "8 años", D: "9 años" }, correcta: "B", de: "Planteando la variable temporal: x + 12 = 3x -> 12 = 2x. Despejando determinamos que Carlos tiene hoy 6 años." },
    { categoria: "Problemas de Edades", pregunta: "La suma de las edades de Luis y Ana es de 30 años. Si Luis es mayor que Ana por 6 años, ¿cuál es la edad de Ana?", opciones: { A: "12 años", B: "18 años", C: "15 años", D: "10 años" }, correcta: "A", de: "Estructurando el sistema básico: (x + 6) + x = 30 -> 2x = 24. Despejando se obtiene que Ana tiene 12 años." },
    { categoria: "Problemas de Edades", pregunta: "Un padre tiene hoy 40 años de edad y su hijo tiene 20. ¿Hace cuántos años la edad del padre equivalía al triple de la de su hijo?", opciones: { A: "5 años", B: "10 años", C: "15 años", D: "20 años" }, correcta: "B", de: "Hace 10 años el padre tenía 30 y su hijo tenía 10. En ese momento exacto, 30 representaba el triple de 10." }
];

let indexPreguntaActual = 0;
let puntajeAcumulado = 0;
let comodinesUsados = { fiftyFifty: false, minusOne: false, phone: false, public: false };

document.addEventListener('DOMContentLoaded', () => {
    // Inicialización de elementos DOM
    const elStartScreen = document.getElementById('screen-start');
    const elGameScreen = document.getElementById('screen-game');
    const elEndScreen = document.getElementById('screen-end');
    const elBtnPlay = document.getElementById('btn-play');
    const elBtnNext = document.getElementById('btn-next');
    const elBtnRestart = document.getElementById('btn-restart');
    const elQuestionCounter = document.getElementById('question-counter');
    const elScoreDisplay = document.getElementById('score-display');
    const elProgressBar = document.getElementById('progress-bar');
    const elCategoryTag = document.getElementById('question-category');
    const elQuestionText = document.getElementById('question-text');
    const elOptionsGrid = document.getElementById('options-grid');
    const elFeedbackBox = document.getElementById('feedback-box');
    const elFeedbackTitle = document.getElementById('feedback-title');
    const elFeedbackText = document.getElementById('feedback-text');
    const elLifelineOutput = document.getElementById('lifeline-output');

    // Escuchadores principales
    if (elBtnPlay) elBtnPlay.addEventListener('click', empezarJuego);
    if (elBtnNext) elBtnNext.addEventListener('click', cargarSiguientePregunta);
    if (elBtnRestart) elBtnRestart.addEventListener('click', reiniciarJuego);

    // Escuchadores de Comodines
    const btn50 = document.getElementById('ll-5050');
    if (btn50) btn50.addEventListener('click', usar5050);
    const btnMinus = document.getElementById('ll-minus-one');
    if (btnMinus) btnMinus.addEventListener('click', usarEliminarUna);
    const btnPhone = document.getElementById('ll-phone');
    if (btnPhone) btnPhone.addEventListener('click', usarLlamada);
    const btnPublic = document.getElementById('ll-public');
    if (btnPublic) btnPublic.addEventListener('click', usarPublico);

    function empezarJuego() {
        elStartScreen.classList.add('hidden');
        elGameScreen.classList.remove('hidden');
        indexPreguntaActual = 0;
        puntajeAcumulado = 0;
        comodinesUsados = { fiftyFifty: false, minusOne: false, phone: false, public: false };
        document.querySelectorAll('.lifeline-btn').forEach(btn => btn.disabled = false);
        mostrarPregunta();
    }

    function mostrarPregunta() {
        elFeedbackBox.classList.add('hidden');
        elLifelineOutput.classList.add('hidden');
        elBtnNext.classList.add('hidden');
        
        const item = dbPreguntas[indexPreguntaActual];
        elCategoryTag.textContent = item.categoria;
        elQuestionText.textContent = item.pregunta;
        elOptionsGrid.innerHTML = '';

        Object.entries(item.opciones).forEach(([clave, valor]) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<strong>${clave})</strong> ${valor}`;
            btn.setAttribute('data-option', clave);
            btn.addEventListener('click', () => verificarRespuesta(clave));
            elOptionsGrid.appendChild(btn);
        });
        actualizarMarcador();
    }

    function verificarRespuesta(letraSeleccionada) {
        const item = dbPreguntas[indexPreguntaActual];
        const botones = elOptionsGrid.querySelectorAll('.option-btn');
        botones.forEach(btn => btn.disabled = true);

        if (letraSeleccionada === item.correcta) {
            puntajeAcumulado++;
            elFeedbackTitle.textContent = "¡CORRECTO! 🎉";
            elFeedbackTitle.className = "feedback-title correct";
            elOptionsGrid.querySelector(`[data-option="${letraSeleccionada}"]`).classList.add('correct');
        } else {
            elFeedbackTitle.textContent = "INCORRECTO ❌";
            elFeedbackTitle.className = "feedback-title incorrect";
            elOptionsGrid.querySelector(`[data-option="${letraSeleccionada}"]`).classList.add('incorrect');
            elOptionsGrid.querySelector(`[data-option="${item.correcta}"]`).classList.add('correct');
        }

        elFeedbackText.textContent = item.de;
        elFeedbackBox.classList.remove('hidden');
        elBtnNext.classList.remove('hidden');
        elBtnNext.focus();
    }

    function actualizarMarcador() {
        elScoreDisplay.textContent = `Premios: ${puntajeAcumulado} PTS`;
        elQuestionCounter.textContent = `Pregunta: ${indexPreguntaActual + 1}/${dbPreguntas.length}`;
        elProgressBar.style.width = `${((indexPreguntaActual) / dbPreguntas.length) * 100}%`;
    }

    function cargarSiguientePregunta() {
        indexPreguntaActual++;
        if (indexPreguntaActual < dbPreguntas.length) {
            mostrarPregunta();
        } else {
            terminarJuego();
        }
    }

    function terminarJuego() {
        elGameScreen.classList.add('hidden');
        elEndScreen.classList.remove('hidden');
        document.getElementById('final-results-text').textContent = `Puntaje Final: ${puntajeAcumulado} / ${dbPreguntas.length} Puntos`;
        
        if (puntajeAcumulado >= 45) {
            document.getElementById('final-motivational').textContent = "¡Nivel leyenda! Tienes un cupo universitario asegurado.";
        } else if (puntajeAcumulado >= 35) {
            document.getElementById('final-motivational').textContent = "¡Gran desempeño! Vas por muy buen camino para el examen.";
        } else {
            document.getElementById('final-motivational').textContent = "¡Sigue practicando! El razonamiento se pule con constancia.";
        }
    }

    function reiniciarJuego() {
        elEndScreen.classList.add('hidden');
        empezarJuego();
    }

    function marcarComodinUsado(idBoton, keyEstado) {
        comodinesUsados[keyEstado] = true;
        document.getElementById(idBoton).disabled = true;
    }

    // Funcionalidades de los Comodines
    function usar5050() {
        if (comodinesUsados.fiftyFifty) return;
        const item = dbPreguntas[indexPreguntaActual];
        const botones = Array.from(elOptionsGrid.querySelectorAll('.option-btn'));
        let eliminados = 0;

        botones.sort(() => Math.random() - 0.5);
        for (let btn of botones) {
            if (btn.getAttribute('data-option') !== item.correcta && eliminados < 2) {
                btn.style.visibility = 'hidden';
                eliminados++;
            }
        }
        marcarComodinUsado('ll-5050', 'fiftyFifty');
    }

    function usarEliminarUna() {
        if (comodinesUsados.minusOne) return;
        const item = dbPreguntas[indexPreguntaActual];
        const botones = Array.from(elOptionsGrid.querySelectorAll('.option-btn'));

        for (let btn of botones) {
            if (btn.getAttribute('data-option') !== item.correcta && btn.style.visibility !== 'hidden') {
                btn.style.visibility = 'hidden';
                break;
            }
        }
        marcarComodinUsado('ll-minus-one', 'minusOne');
    }

    function usarLlamada() {
        if (comodinesUsados.phone) return;
        const item = dbPreguntas[indexPreguntaActual];
        elLifelineOutput.innerHTML = `<strong>📞 Llamada con tu profesor:</strong> "Hola, analicé el reactivo de agilidad mental y estoy seguro en un 90% de que la respuesta correcta es la opción <strong>${item.correcta}</strong>."`;
        elLifelineOutput.classList.remove('hidden');
        marcarComodinUsado('ll-phone', 'phone');
    }

    function usarPublico() {
        if (comodinesUsados.public) return;
        const item = dbPreguntas[indexPreguntaActual];
        elLifelineOutput.innerHTML = `<strong>📊 Votación en Vivo del Público:</strong><div class="poll-container"></div>`;
        const container = elLifelineOutput.querySelector('.poll-container');

        ['A', 'B', 'C', 'D'].forEach(letra => {
            let porcentaje = letra === item.correcta ? 68 : 10 + Math.floor(Math.random() * 3);
            const row = document.createElement('div');
            row.className = 'poll-bar-wrapper';
            row.innerHTML = `
                <span class="poll-label">${letra}</span>
                <div class="poll-bar-outer"><div class="poll-bar-inner" style="width: ${porcentaje}%"></div></div>
                <span style="font-weight: 700;">${porcentaje}%</span>
            `;
            container.appendChild(row);
        });

        elLifelineOutput.classList.remove('hidden');
        marcarComodinUsado('ll-public', 'public');
    }
});