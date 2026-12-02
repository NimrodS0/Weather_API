let input = document.getElementById("cityInput");
let cityName = document.getElementById("city");

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        let city = input.value;

        getWeather(city);

    }

});


async function getWeather(city) {

    // Find the city's location
    let locationResponse = await fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        city +
        "&count=1"
    );

    let locationData = await locationResponse.json();

    let latitude = locationData.results[0].latitude;
    let longitude = locationData.results[0].longitude;
    let name = locationData.results[0].name;


    // Get the weather
    let weatherResponse = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code" +
        "&daily=sunrise,sunset" +
        "&timezone=auto"
    );

    let weatherData = await weatherResponse.json();


    // Display the information
    cityName.textContent = name;

    document.getElementById("temperature").textContent =
        Math.round(weatherData.current.temperature_2m) + " C";

    document.getElementById("humidity").textContent =
        weatherData.current.relative_humidity_2m + "%";

    document.getElementById("feelsLike").textContent =
        Math.round(weatherData.current.apparent_temperature) + " C";

    document.getElementById("sunrise").textContent =
        weatherData.daily.sunrise[0].split("T")[1];

    document.getElementById("sunset").textContent =
        weatherData.daily.sunset[0].split("T")[1];

}