const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");
const btn7 = document.getElementById("btn7");
const btn8 = document.getElementById("btn8");
const btn9 = document.getElementById("btn9");
const btn0 = document.getElementById("btn0");
const btnPlus = document.getElementById("btnPlus");
const btnMinus = document.getElementById("btnMinus");
const btnMultiply = document.getElementById("btnMultiply");
const btnDivide = document.getElementById("btnDivide");
const btnEquals = document.getElementById("btnEquals");
const btnClear = document.getElementById("btnClear");

const answerElement = document.getElementById("myAnswer");

let num1 = 0;
let num2 = 0;

btn1.addEventListener("click", () => {
    answerElement.textContent = "1";
    num1 = 1;
});

btn2.addEventListener("click", () => {
    answerElement.textContent = "2";
    num1 = 2;
});