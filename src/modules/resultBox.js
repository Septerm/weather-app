import { getWeatherData } from "./weatherData";
import {  getTodayWeatherInformation } from "./weatherInformation";


    


export const resultBoxRender =  async function() {

    const input = document.querySelector('input');

    const data = await getWeatherData(input.value);


    const todayInformation =  getTodayWeatherInformation(data.address, data.description, data.currentConditions);


    const main = document.querySelector('.container');

    const box = document.querySelector('.result-box')

    const h2 = document.createElement('h2');
    const condition = document.createElement('p');
    const temp = document.createElement('p');
    const humidity = document.createElement('p');

    h2.textContent = todayInformation.address;
    condition.textContent = todayInformation.condition;
    temp.textContent = `Temperature: ${todayInformation.temp} °C`
    humidity.textContent = `Humidity: ${todayInformation.humidity} %`


    box.appendChild(h2);
    box.appendChild(condition);
    box.appendChild(temp);
    box.appendChild(humidity);

    main.appendChild(box);
    
}