const apiKey = '42d4ece5742c037d65df330c4ae3ab39'; 

const forecastContainer = document.getElementById("forecast");

document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("city_input").value;
    if (city) {
        getWeatherForecastByCity(city);
    } else {
        alert("Please enter a city name.");
    }
});

document.getElementById("locationBtn").addEventListener("click", () => {
    getCurrentLocation();
});

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            getWeatherForecastByCoords(latitude, longitude);
        }, () => {
            alert("Unable to retrieve your location.");
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

function getWeatherForecastByCity(city) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                alert("City not found. Please try again.");
                return;
            }
            displayForecast(data);
        })
        .catch(error => {
            alert("Failed to fetch weather data.");
            console.error("Error fetching weather data: ", error);
        });
}

function getWeatherForecastByCoords(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            displayForecast(data);
        })
        .catch(error => {
            alert("Failed to fetch weather data.");
            console.error("Error fetching weather data: ", error);
        });
}

function displayForecast(data) {
    forecastContainer.innerHTML = ''; 

    // Filter to get one forecast per day (e.g., the forecast around 12:00 PM)
    const dailyForecasts = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyForecasts.forEach(day => {
        const date = new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: 'long', month: 'short', day: 'numeric' });
        const temp = Math.round(day.main.temp);
        const weatherDescription = day.weather[0].description;
        const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;

        const forecastCard = document.createElement("div");
        forecastCard.classList.add("forecast-card");

        forecastCard.innerHTML = `
            <h4>${date}</h4>
            <img src="${icon}" alt="${weatherDescription}">
            <p>Temperature: ${temp}°C</p>
            <p>${weatherDescription}</p>
        `;

        forecastContainer.appendChild(forecastCard);
    });
}
