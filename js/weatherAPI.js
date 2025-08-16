// Weather API module
const WeatherAPI = {
    
    getWeatherByCity: function(cityName) {
        const sanitizedCity = Utils.sanitizeCityName(cityName);
        
        if (!Utils.isValidCityName(sanitizedCity)) {
            return Promise.reject(new Error('Please enter a valid city name.'));
        }

        const url = `${CONFIG.API_URL}?q=${encodeURIComponent(sanitizedCity)}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}`;
        
        return this.fetchWeatherData(url);
    },

    /**
     * Fetch weather data by coordinates
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @returns {Promise} - Promise that resolves with weather data
     */
    getWeatherByCoordinates: function(lat, lon) {
        const url = `${CONFIG.API_URL}?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}`;
        
        return this.fetchWeatherData(url);
    },

    /**
     * Generic function to fetch weather data from API
     * @param {string} url - API URL
     * @returns {Promise} - Promise that resolves with weather data
     */
    fetchWeatherData: function(url) {
        return fetch(url)
            .then(response => {
                if (!response.ok) {
                    return response.json().then(errorData => {
                        throw new Error(this.getErrorMessage(response.status, errorData));
                    });
                }
                return response.json();
            })
            .then(data => {
                return this.processWeatherData(data);
            })
            .catch(error => {
                if (error.name === 'TypeError' && error.message.includes('fetch')) {
                    throw new Error('Network error. Please check your internet connection.');
                }
                throw error;
            });
    },

    /**
     * Process raw weather data from API
     * @param {Object} data - Raw weather data from API
     * @returns {Object} - Processed weather data
     */
    processWeatherData: function(data) {
        return {
            city: data.name,
            country: data.sys.country,
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: data.wind ? data.wind.speed : 0,
            windDirection: data.wind ? data.wind.deg : 0,
            visibility: data.visibility || 'N/A',
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            main: data.weather[0].main,
            cloudiness: data.clouds ? data.clouds.all : 0,
            sunrise: data.sys.sunrise,
            sunset: data.sys.sunset,
            timezone: data.timezone,
            coordinates: {
                lat: data.coord.lat,
                lon: data.coord.lon
            }
        };
    },

    /**
     * Get appropriate error message based on status code
     * @param {number} status - HTTP status code
     * @param {Object} errorData - Error data from API
     * @returns {string} - User-friendly error message
     */
    getErrorMessage: function(status, errorData) {
        switch (status) {
            case 400:
                return 'Invalid request. Please check the city name.';
            case 401:
                return 'API key is invalid. Please contact support.';
            case 404:
                return 'City not found. Please check the spelling and try again.';
            case 429:
                return 'Too many requests. Please wait a moment and try again.';
            case 500:
            case 502:
            case 503:
                return 'Weather service is temporarily unavailable. Please try again later.';
            default:
                return errorData.message || 'Unable to fetch weather data. Please try again.';
        }
    },

    /**
     * Get weather data for user's current location
     * @returns {Promise} - Promise that resolves with weather data
     */
    getWeatherForCurrentLocation: function() {
        return Utils.getCurrentLocation()
            .then(coords => {
                return this.getWeatherByCoordinates(coords.lat, coords.lon);
            });
    },

    /**
     * Get multiple weather forecasts (if needed for future enhancement)
     * @param {Array} cities - Array of city names
     * @returns {Promise} - Promise that resolves with array of weather data
     */
    getMultipleWeatherData: function(cities) {
        const promises = cities.map(city => 
            this.getWeatherByCity(city).catch(error => ({
                city: city,
                error: error.message
            }))
        );
        
        return Promise.all(promises);
    }
};
