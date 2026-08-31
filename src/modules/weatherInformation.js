
export const getTodayWeatherInformation = function (address,description, data) {


        const condition = data.conditions;
        const humidity = data.humidity;
        const temp = data.temp;
        


        return {condition, humidity, address, temp, description}




}

const getFutureWeatherInformation = function(data, day) {


    const humidity = data[day].humidity;
    const icon = data[day].icon;
    const tempMin = data[day].tempmin;
    const tempMax = data[day].tempmax;
    const description = data[day].description;


    return {humidity, icon, tempMin, tempMax, description}


}

export const getWeekWeatherInformation = function(data) {

    let weekForcast = [];
    for (let i = 1 ; i <=6; i++) {

        weekForcast.push(getFutureWeatherInformation(data, i));

    }

    return weekForcast;
}