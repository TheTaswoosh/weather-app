//add any fetch functions here
module.exports = {getCurrentWeather, getForecast};

async function getCurrentWeather(city, state) {
    if (!city || city.trim() === "") {
        throw new Error("City is required");
    }
    if (!state || state.trim() === "") {
        throw new Error("State is required");
    }

    const apiKey = process.env.WEATHER_API_KEY;
    const params = new URLSearchParams({
        city: city.trim(),
        state: state.trim(),
        country: "US",
        units: "I",
        key: apiKey
    });
    const url = `https://api.weatherbit.io/v2.0/current?${params.toString()}`;

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to retrieve weather data');
            }
            return response.json();
        })
        .then(data => {
            if (!data.data || data.data.length === 0) {
                throw new Error("No weather data found");
            }
            const weather = data.data[0];
            return {
                city: weather.city_name,
                state: weather.state_code,
                country: weather.country_code,
                temperature: weather.temp,
                feelsLike: weather.app_temp,
                humidity: weather.rh,
                windSpeed: weather.wind_spd,
                description: weather.weather.description,
                icon: weather.weather.icon,
                latitude: weather.lat,
                longitude: weather.lon
            };
        });
}

async function getForecast(city, state) {
    if (!city || city.trim() === "") {
        throw new Error("City is required");
    }
    if (!state || state.trim() === "") {
        throw new Error("State is required");
    }

    const apiKey = process.env.WEATHER_API_KEY;
    const params = new URLSearchParams({
        city: city.trim(),
        state: state.trim(),
        days: "5",
        country: "US",
        units: "I",
        key: apiKey
    });
    const url = `https://api.weatherbit.io/v2.0/forecast/daily?${params.toString()}`;
    
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to retrieve weather data');
            }
            return response.json();
        })
        .then(data => {
            if (!data.data || data.data.length === 0) {
                throw new Error("No weather data found");
            }
            
            return data.data.map(day => {
                return {
                    date: day.valid_date,
                    highTemp: day.high_temp,
                    lowTemp: day.low_temp,
                    description: day.weather.description,
                    icon: day.weather.icon,
                    precipitationChance: day.pop
                };
            });
        });
}
