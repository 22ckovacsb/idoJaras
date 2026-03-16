const url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,sunrise,sunset&hourly=temperature_2m,rain&timezone=Europe%2FBerlin&forecast_days=1"

fetch(url)
    .then(response =>{
        if(!response.ok){
            throw new Error("HIBA");
        }
        return response.json();
    })
    .then(json =>{
        console.log(json)

        document.getElementById("maiDatum").innerHTML = "Mai dátum: " + json.daily.time[0];
        document.getElementById("napkelte").innerHTML = "Napkelte: " + json.daily.sunrise[0].replace(json.daily.time[0] + "T", "");
        document.getElementById("napnyugta").innerHTML = "Napnyugta: " + json.daily.sunset[0].replace(json.daily.time[0] + "T", "");
        document.getElementById("maxHo").innerHTML = "Max hőmérséklet: " + json.daily.temperature_2m_max[0] + " °C";


    })