

export const  getWeatherData =  async function (location) {


    try {

        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=uk&iconSet=icons2&key=KEJWJQLTRAUXRMMV88VM79PWC&contentType=json`);
        const result = await response.json();
        
        return result;
        

    } catch (err) {

        console.error(err)
    }
  

}



