const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const squareBtn = document.getElementById("squareBtn")

let resultAnswer = 0;

addBtn.addEventListener("click", () => {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);

    resultAnswer = n1 + n2;

    result.textContent = resultAnswer;
});

subtractBtn.addEventListener("click", () => {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);

    resultAnswer = n1 - n2;

    result.textContent = resultAnswer;
});

multiplyBtn.addEventListener("click", () => {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);

    resultAnswer = n1 * n2;

    result.textContent = resultAnswer;
});

divideBtn.addEventListener("click", () => {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);

    if(n2 !== 0){
        resultAnswer = n1 / n2;
    }else{
        resultAnswer = `Cant Divide ${n1} by 0`;
    }  

    result.textContent = resultAnswer;
});

squareBtn.addEventListener('click',()=>{
    const n1 = parseFloat(num1.value);

    resultAnswer = n1 * n1;

    result.textContent = resultAnswer;
});