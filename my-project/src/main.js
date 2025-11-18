import './style.css'
import { renderHeader } from './components/header.js'
import { renderFooter } from './components/footer.js'

document.getElementById('header').innerHTML = renderHeader('home')
document.getElementById('footer').innerHTML = renderFooter()



// Лічильник
let counter = 0;
const counterValue = document.getElementById('counterValue');

document.getElementById('incrementBtn').addEventListener('click', () => {
    counter++;
    counterValue.textContent = counter;
});

document.getElementById('decrementBtn').addEventListener('click', () => {
    counter--;
    counterValue.textContent = counter;
});

document.getElementById('resetBtn').addEventListener('click', () => {
    counter = 0;
    counterValue.textContent = counter;
});
