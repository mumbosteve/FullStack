const incrementButton = document.getElementById('incrementBtn');
const decrementButton = document.getElementById('decrementBtn');
const resetButton = document.getElementById('resetBtn');
const myParagraph = document.getElementById('myParagraph');

let count = 0;

incrementButton.addEventListener('click', () => {
    count++;
    myParagraph.textContent = count;
});

decrementButton.addEventListener('click',()=>{
    count--;
    myParagraph.textContent = count;
});

resetButton.addEventListener('click',()=>{
    count = 0;
    myParagraph.textContent = count;
});          