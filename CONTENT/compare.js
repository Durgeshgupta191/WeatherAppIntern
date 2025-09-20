const apiKey = '42d4ece5742c037d65df330c4ae3ab39'; // Replace with your OpenWeatherMap API key

document.getElementById("compareBtn").addEventListener("click", () => {
    const city1 = document.getElementById("city1_input").value;
    const city2 = document.getElementById("city2_input").value;

    if (city1 && city2) {
        document.getElementById("loading").style.display = 'block'; // Show loading
        getWeather(city1, "city1");
        getWeather(city2, "city2");
    } else {
        alert("Please enter both city names.");
    }
});

// Fetch weather data for the given city
function getWeather(city, cityKey) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("loading").style.display = 'none'; // Hide loading
            if (data.cod === "404") {
                alert(`City "${city}" not found. Please try again.`);
                return;
            }
            displayWeather(data, cityKey);
        })
        .catch(error => {
            document.getElementById("loading").style.display = 'none'; // Hide loading
            alert("Failed to fetch weather data.");
            console.error("Error fetching weather data: ", error);
        });
}

// Display weather data
function displayWeather(data, cityKey) {
    const weatherComparison = document.getElementById("weatherComparison");

    const weatherCard = document.createElement("div");
    weatherCard.classList.add("weather-card");
    
    const city = data.name;
    const temp = Math.round(data.main.temp);
    const weatherDescription = data.weather[0].description;
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed);
    const pressure = data.main.pressure;

    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

    weatherCard.innerHTML = `
        <h2>${city}</h2>
        <img src="${icon}" alt="${weatherDescription}">
        <p>Temperature: ${temp}°C</p>
        <p>Description: ${weatherDescription}</p>
        <p>Humidity: ${humidity}%</p>
        <p>Wind Speed: ${windSpeed} m/s</p>
        <p>Pressure: ${pressure} hPa</p>
        <p>Sunrise: ${sunrise}</p>
        <p>Sunset: ${sunset}</p>
    `;

    // Clear existing weather cards for the selected city
    if (cityKey === "city1") {
        weatherComparison.innerHTML = ''; // Clear previous weather
    }

    weatherComparison.appendChild(weatherCard);
}
