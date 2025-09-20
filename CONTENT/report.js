const apiKey = '42d4ece5742c037d65df330c4ae3ab39'; // Replace with your OpenWeatherMap API key

document.getElementById("generateBtn").addEventListener("click", () => {
    const city = document.getElementById("city_input").value;

    if (city) {
        document.getElementById("loading").style.display = 'block'; // Show loading
        getWeather(city);
    } else {
        alert("Please enter a city name.");
    }
});

document.getElementById("printBtn").addEventListener("click", () => {
    window.print(); // Print the weather report
});

// Fetch weather data for the given city
function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("loading").style.display = 'none'; // Hide loading
            if (data.cod === "404") {
                alert(`City "${city}" not found. Please try again.`);
                return;
            }
            displayWeather(data);
        })
        .catch(error => {
            document.getElementById("loading").style.display = 'none'; // Hide loading
            alert("Failed to fetch weather data. Please check your internet connection.");
            console.error("Error fetching weather data: ", error);
        });
}

// Display weather data
function displayWeather(data) {
    const weatherReport = document.getElementById("weatherReport");

    const weatherCard = document.createElement("div");
    weatherCard.classList.add("weather-card");
    
    const city = data.name;
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const weatherDescription = data.weather[0].description;
    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed);
    const pressure = data.main.pressure;
    const visibility = (data.visibility / 1000).toFixed(1); // Convert meters to kilometers

    weatherCard.innerHTML = `
        <h2>Weather Report for ${city}</h2>
        <img src="${icon}" alt="${weatherDescription}">
        <p>Temperature: ${temp}°C</p>
        <p>Feels Like: ${feelsLike}°C</p>
        <p>Description: ${weatherDescription}</p>
        <p>Humidity: ${humidity}%</p>
        <p>Wind Speed: ${windSpeed} m/s</p>
        <p>Pressure: ${pressure} hPa</p>
        <p>Visibility: ${visibility} km</p>
    `;

    weatherReport.innerHTML = ''; // Clear previous report
    weatherReport.appendChild(weatherCard);

    // Show the print button
    document.getElementById("printBtn").style.display = 'inline-block';
}
