import { resultBoxRender } from "./resultBox";



export const startScreenRender = function() {


    const main = document.querySelector('.container');

    // Header component 

    const headText = document.createElement('h1');

    const headTextSpanOne = document.createElement('span');
    const headTextSpanTwo = document.createElement('span')

    headTextSpanOne.textContent = "Forcast";
    headTextSpanTwo.textContent = " with Us";

    headText.appendChild(headTextSpanOne);
    headText.appendChild(headTextSpanTwo);


    const headParagraph = document.createElement('p');
    headParagraph.textContent = "Find out the weather. Wherever you are";

    main.appendChild(headText);
    main.appendChild(headParagraph);

    // Form component 

    const form = document.createElement('form');

    const searchBox = document.createElement('div');
    searchBox.classList.add('search-field');

    const input = document.createElement('input');
    input.type = "search";
    input.placeholder = "Search Location";

    const button = document.createElement('button');
    button.type = "submit";
    const icon = document.createElement('i');
    icon.classList.add('fa-solid', 'fa-magnifying-glass');

    button.appendChild(icon);

    searchBox.appendChild(input);
    searchBox.appendChild(button);

    form.appendChild(searchBox);


    form.addEventListener('submit', async (event) => {

        event.preventDefault();
        const resultBox = document.querySelector('.result-box');
        resultBox.innerHTML = "";
        await resultBoxRender()
    

    })



    main.appendChild(form);

    const resultBox = document.createElement('div');
    resultBox.classList.add('result-box');

    main.appendChild(resultBox);






}
















