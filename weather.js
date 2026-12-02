// Weather app: type a city, see its current weather, and keep every city
// you've looked up in the carousel.
//
// The assignment's weather API (goweather.herokuapp.com) has shut down, so
// this uses Open-Meteo instead (free, no key needed). It takes two
// requests: one to turn the city name into a latitude and longitude, and
// one to get the current weather there.

const cityInput = document.querySelector('#city-input');
const weatherForm = document.querySelector('#weather-form');
const temp = document.querySelector('#temp');
const wind = document.querySelector('#wind');
const desc = document.querySelector('#desc');
const message = document.querySelector('#weather-message');
const buttonClear = document.querySelector('#clear');
const carousel = document.querySelector('.carousel-inner');

// Every city looked up so far, newest last
const weatherResults = [];

// Open-Meteo describes the weather with a number (a WMO weather code).
// These are the words for each code.
const WEATHER_CODES = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 48: 'Freezing fog',
    51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
    56: 'Freezing drizzle', 57: 'Freezing drizzle',
    61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
    66: 'Freezing rain', 67: 'Freezing rain',
    71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains',
    80: 'Rain showers', 81: 'Rain showers', 82: 'Heavy rain showers',
    85: 'Snow showers', 86: 'Heavy snow showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail',
};

// Pick a background photo for the carousel from the description
function pictureFor(description) {
    const text = description.toLowerCase();
    if (text.includes('snow')) {
        return 'images/snow.jpg';
    }
    if (text.includes('rain') || text.includes('drizzle') || text.includes('shower') || text.includes('thunder')) {
        return 'images/rain.jpg';
    }
    if (text.includes('cloud') || text.includes('overcast') || text.includes('fog')) {
        return 'images/cloudy.jpg';
    }
    return 'images/sunny.jpg';
}

function showMessage(text) {
    message.innerText = text;
}

// The form's submit event fires for the button and for Enter in the box.
// preventDefault stops the browser from reloading the page.
function getWeather(event) {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (city === '') {
        showMessage('Type a city first.');
        return;
    }
    showMessage('Looking it up...');

    const placeURL = `https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`;

    fetch(placeURL)
        .then((res) => res.json())
        .then((places) => {
            if (!places.results || places.results.length === 0) {
                throw new Error(`Couldn't find a city called "${city}". Try another spelling?`);
            }
            const place = places.results[0];
            const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
            return fetch(weatherURL)
                .then((res) => res.json())
                .then((weather) => ({ place, weather }));
        })
        .then(({ place, weather }) => {
            const now = weather.current;
            const result = {
                city: place.country ? `${place.name}, ${place.country}` : place.name,
                temperature: `${Math.round(now.temperature_2m)} °C`,
                wind: `${Math.round(now.wind_speed_10m)} km/h`,
                description: WEATHER_CODES[now.weather_code] || 'Unknown',
            };
            temp.innerText = result.temperature;
            wind.innerText = result.wind;
            desc.innerText = result.description;
            showMessage(result.city);
            weatherResults.push(result);
            addSlide(result);
        })
        .catch((error) => {
            // A city that wasn't found, or no connection
            showMessage(error.message.startsWith("Couldn't") ? error.message : 'The weather service didn\'t answer. Please try again.');
        });
}

// Add one slide for a result and make it the one showing
function addSlide(result) {
    const previous = carousel.querySelector('.carousel-item.active');
    if (previous) {
        previous.classList.remove('active');
    }

    const slide = document.createElement('div');
    slide.className = 'carousel-item active';

    const img = document.createElement('img');
    img.className = 'd-block w-100';
    img.src = pictureFor(result.description);
    img.alt = '';  // decorative: the caption says what the weather is

    const caption = document.createElement('div');
    caption.className = 'carousel-caption';
    const heading = document.createElement('h2');
    heading.innerText = result.city;
    const details = document.createElement('ul');
    for (const line of [`Temperature: ${result.temperature}`, `Wind: ${result.wind}`, `Description: ${result.description}`]) {
        const li = document.createElement('li');
        li.innerText = line;
        details.append(li);
    }
    caption.append(heading, details);

    slide.append(img, caption);
    carousel.append(slide);
}

function clearFields() {
    temp.innerText = '';
    wind.innerText = '';
    desc.innerText = '';
    cityInput.value = '';
    showMessage('');
    cityInput.focus();
}

weatherForm.addEventListener('submit', getWeather);
buttonClear.addEventListener('click', clearFields);
