const apiKey = '42d4ece5742c037d65df330c4ae3ab39'; 


document.getElementById('searchBtn').addEventListener('click', function() {
    const city = document.getElementById('city_input').value;
    if (city) {
        fetchWeatherData(city);
    } else {
        alert('Please enter a city name');
    }
});

document.getElementById('locationBtn').addEventListener('click', function() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchWeatherDataByCoordinates(lat, lon);
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
});

function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayWeatherData(data);
            updateMap(data.coord.lat, data.coord.lon, city);
        })
       
}

function fetchWeatherDataByCoordinates(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayWeatherData(data);
            updateMap(lat, lon, data.name);
        })
        .catch(error => alert('Unable to fetch weather data for your location. Please try again.'));
}

function displayWeatherData(data) {
    if (data.cod === 200) {
        const temperature = data.main.temp;
        const weatherDescription = data.weather[0].description;
        const weatherIcon = data.weather[0].icon;
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();
        const cityName = data.name;
        const date = new Date().toLocaleDateString();

        document.querySelector('.details h2').innerHTML = `${temperature}&deg;C`;
        document.querySelector('.details p:nth-child(3)').innerHTML = weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1);
        document.querySelector('.weather-icon img').src = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`;

        document.querySelector('.detail-item:nth-child(1) h4').innerHTML = `${humidity}%`;
        document.querySelector('.detail-item:nth-child(2) h4').innerHTML = `${windSpeed} km/h`;
        document.querySelector('.detail-item:nth-child(3) h4').innerHTML = 'Moderate'; // Static for UV, update if needed
        document.querySelector('.detail-item:nth-child(4) h4').innerHTML = sunrise;
        document.querySelector('.detail-item:nth-child(5) h4').innerHTML = sunset;

        document.querySelector('.card-footer p:nth-child(1)').innerHTML = `<i class="fa-solid fa-calendar"></i> ${date}`;
        document.querySelector('.card-footer p:nth-child(2)').innerHTML = `<i class="fa fa-location-dot"></i> ${cityName}`;
    } else {
        alert('City not found. Please enter a valid city name.');
    }
}

// Initialize and Update Map
function updateMap(lat, lon, city) {
    const map = L.map('map').setView([lat, lon], 13); // Initialize map

    // Add OpenStreetMap layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add marker to the map
    L.marker([lat, lon]).addTo(map)
        .bindPopup(`${city}`)
        .openPopup();
}
