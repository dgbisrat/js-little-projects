import {quotes} from './quotes.js';

const quoteBody  = document.querySelector('.body');
const quotePerson = document.querySelector('.person');
const nextBtn = document.querySelector('.next')

nextBtn.addEventListener('click', () => {
    let randomNum = Math.floor(Math.random() * quotes.length);
    console.log(randomNum);

    quoteBody.innerText = quotes[randomNum].quote;
    quotePerson.innerText = quotes[randomNum].author;

});

