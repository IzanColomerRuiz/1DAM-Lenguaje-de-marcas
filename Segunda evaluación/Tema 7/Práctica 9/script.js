// ==========================
//   ESTADO DE LA CALCULADORA
// ==========================
let expression = "";   // lo que el usuario va construyendo, ejemplo: "12+3.5*2"
let result = "0";      // lo que mostramos como resultado

// Referencias al DOM
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");
let history = new Array(5);

document.addEventListener('keydown', (event) => {
    if ((event.key!==" ") && !isNaN(event.key)) {
        appendNumber(event.key);
        updateDisplay();
    }

    if(isOperator(event.key)){
        appendOperator(event.key)
        updateDisplay();
    }

    if (event.key==="Enter"){
        calculate();
    }

    if (event.key==="c"){
        clearAll();
    }

    if (event.key==="Backspace"){
        backspace();
    }
})

// ==========================
//   UTILIDADES
// ==========================
function updateDisplay() {
    expressionEl.textContent = expression;
    resultEl.textContent = result;
}

function isOperator(ch) {
    return ch === "+" || ch === "-" || ch === "*" || ch === "/";
}

function lastChar() {
    return expression.length > 0 ? expression[expression.length - 1] : "";
}

// Devuelve el "trozo" del último número escrito (desde el último operador)
function getCurrentNumberChunk() {
    const listaDeLetras = Array.from(expression);
    const indiceUltimoOperador = listaDeLetras.findLastIndex((letra) => isOperator(letra));
    let rightOperand = expression.substring(expression.length, indiceUltimoOperador+1);
    if (rightOperand==="") rightOperand = expression;
    // Buscamos el último operador y nos quedamos con lo que haya a la derecha

    // si idx=-1 devuelve todo

    return rightOperand;
}

// ==========================
//   ACCIONES
// ==========================
function clearAll() {
    expression = "";
    result = "0";
    updateDisplay();
}

function backspace() {
    expression=expression.substring(0,(expression.length-1));
    if (expression==="") {
        result=0;
    } else {
        result = expression;
    }
    updateDisplay();
}

function appendNumber(n) {
    // Evitar que empiece con múltiples ceros tipo "0002"

    // Mientras escriben, podemos mostrar el mismo contenido como "result"
    if (expression==="0"){
        expression=n;
        result=expression;
        return;
    }

    if (!getCurrentNumberChunk().includes(".") && lastChar()==="0") return;

    expression+=n;
    result=expression;
}

function appendOperator(op) {
    // Si no hay nada, solo permitimos empezar por "-"

    if (expression===""){
        if (op==="-"){
            expression="-";
            console.log(expression);
        }
        return;
    }

    // No permitir dos operadores seguidos

    if (isOperator(lastChar())) return;

    expression+=op;
    result=expression;
}

function appendDecimal() {
    // Si está vacío, empezamos por "0."
    let addDecimal = true;

    if(expression==="") {
        expression="0.";
        addDecimal=false;
    }

    // Si el último es operador, añadimos "0."

    if (isOperator(lastChar())) {
        expression+="0.";
        addDecimal=false;
    }

    // Evitar 2 puntos decimales en el mismo número

    if (lastChar()===".") addDecimal=false;

    if (getCurrentNumberChunk().includes(".")) addDecimal=false;

    if (addDecimal) expression+=".";


    result=expression;
    updateDisplay();
}

function calculate() {

    // No calcular si termina en operador


    // Evaluación segura "básica" porque:
    // - Solo permitimos números, + - * / y puntos controlados.
    // - Aun así, en proyectos reales usarías un parser propio.

    // División por cero (Infinity) o resultado no válido

    // Redondeo suave para evitar números larguísimos por decimales

    const operationExpression = expression;

    let operationResult = eval(expression);

    if (isOperator(lastChar())) return;

    if (isNaN(operationResult) || operationResult===Infinity) {
        alert("El resultado no se puede procesar.");
        return;
    }
    operationResult = Math.trunc(operationResult*10000) / 10000;
    result = String(operationResult);
    expression = result;

    for (let index = 0; index < history.length; index++) {
        console.log(`Entrada ${index} antes: ${history[index]}`)
        if (history[index]===undefined) {
            history[index] = `${operationExpression} = ${result}`;
            console.log(`Entrada ${index} después: ${history[index]}`)
            break;
        }
    }

    updateDisplay();
}

// ==========================
//   EVENTOS
// ==========================
numberButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        appendNumber(btn.dataset.number);
        updateDisplay();
    });
});

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        appendOperator(btn.dataset.operator);
        updateDisplay();
    });
});

actionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const action = btn.dataset.action;

        if (action === "clear") clearAll();
        if (action === "backspace") backspace();
        if (action === "decimal") appendDecimal();
        if (action === "equals") calculate();

        //updateDisplay();
    });
});

// Pantalla inicial
updateDisplay();