const apiKey = "338e516cf02c4f78bbf165300263107";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherIcon = document.getElementById("weatherIcon");
const temp = document.getElementById("temp");
const city = document.getElementById("city");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

async function getWeather(cityName){

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}&aqi=no`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.error){
            alert(data.error.message);
            return;
        }

        temp.innerHTML = data.current.temp_c + "°C";

        city.innerHTML = data.location.name + ", " + data.location.country;

        condition.innerHTML = data.current.condition.text;

        humidity.innerHTML = data.current.humidity + "%";

        wind.innerHTML = data.current.wind_kph + " km/h";

        pressure.innerHTML = data.current.pressure_mb + " mb";

        visibility.innerHTML = data.current.vis_km + " km";

        weatherIcon.src = "https:" + data.current.condition.icon;

    }

    catch(error){

        alert("Something went wrong!");

        console.log(error);

    }

}

searchBtn.addEventListener("click",()=>{

    if(cityInput.value.trim() !== ""){
        getWeather(cityInput.value);
    }

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        getWeather(cityInput.value);

    }

});

getWeather("anand");