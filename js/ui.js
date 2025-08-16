// UI module for handling user interface updates
const UI = {
    // DOM elements
    elements: {
        cityInput: null,
        searchBtn: null,
        errorMessage: null,
        loadingSpinner: null,
        weatherDisplay: null,
        weatherCard: null,
        cityName: null,
        countryName: null,
        currentTemp: null,
        weatherDesc: null,
        weatherIcon: null,
        feelsLike: null,
        humidity: null,
        windSpeed: null,
        pressure: null,
        visibility: null,
        uvIndex: null
    },


    init: function() {
        this.elements = {
            cityInput: document.getElementById('cityInput'),
            searchBtn: document.getElementById('searchBtn'),
            errorMessage: document.getElementById('errorMessage'),
            loadingSpinner: document.getElementById('loadingSpinner'),
            weatherDisplay: document.getElementById('weatherDisplay'),
            weatherCard: document.querySelector('.weather-card'),
            cityName: document.getElementById('cityName'),
            countryName: document.getElementById('countryName'),
            currentTemp: document.getElementById('currentTemp'),
            weatherDesc: document.getElementById('weatherDesc'),
            weatherIcon: document.getElementById('weatherIcon'),
            feelsLike: document.getElementById('feelsLike'),
            humidity: document.getElementById('humidity'),
            windSpeed: document.getElementById('windSpeed'),
            pressure: document.getElementById('pressure'),
            visibility: document.getElementById('visibility'),
            uvIndex: document.getElementById('uvIndex')
        };

        this.bindEvents();
    },

   
    bindEvents: function() {
        // Search button click
        this.elements.searchBtn.addEventListener('click', () => {
            this.handleSearch();
        });

        // Enter key press in input field
        this.elements.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Input field focus
        this.elements.cityInput.addEventListener('focus', () => {
            this.hideError();
        });

        // Keyboard accessibility for search button
        this.elements.searchBtn.addEventListener('keydown', (e) => {
            Utils.handleKeyboard(e, () => this.handleSearch());
        });
    },

    /**
     * Handle search action
     */
    handleSearch: function() {
        const cityName = this.elements.cityInput.value.trim();
        
        if (!cityName) {
            this.showError('Please enter a city name.');
            return;
        }

        this.showLoading();
        this.hideError();
        this.hideWeatherDisplay();

        // Trigger weather search through app
        if (window.App && window.App.searchWeather) {
            window.App.searchWeather(cityName);
        }
    },

    /**
     * Display weather data
     * @param {Object} weatherData - Processed weather data
     */
    displayWeather: function(weatherData) {
        this.hideLoading();
        this.hideError();

        // Update basic info
        this.elements.cityName.textContent = weatherData.city;
        this.elements.countryName.textContent = weatherData.country;

        // Update temperature with color coding
        this.elements.currentTemp.textContent = weatherData.temperature;
        this.elements.currentTemp.className = `temperature ${Utils.getTemperatureClass(weatherData.temperature)}`;

        // Update weather description
        this.elements.weatherDesc.textContent = Utils.capitalizeWords(weatherData.description);

        // Update weather icon
        this.elements.weatherIcon.src = Utils.getWeatherIconUrl(weatherData.icon);
        this.elements.weatherIcon.alt = weatherData.description;

        // Update weather details
        this.elements.feelsLike.textContent = `${weatherData.feelsLike}°C`;
        this.elements.humidity.textContent = `${weatherData.humidity}%`;
        this.elements.windSpeed.textContent = `${Utils.convertWindSpeed(weatherData.windSpeed)} km/h`;
        this.elements.pressure.textContent = Utils.formatPressure(weatherData.pressure);
        
        // Handle visibility
        if (weatherData.visibility && weatherData.visibility !== 'N/A') {
            this.elements.visibility.textContent = Utils.formatVisibility(weatherData.visibility);
        } else {
            this.elements.visibility.textContent = 'N/A';
        }

        // UV Index is not available in current weather API, keeping as N/A
        this.elements.uvIndex.textContent = 'N/A';

        // Apply weather condition styling
        const conditionClass = Utils.getWeatherConditionClass(weatherData.description);
        this.elements.weatherCard.className = `weather-card ${conditionClass}`;

        // Show weather display
        this.showWeatherDisplay();

        // Clear input field
        this.elements.cityInput.value = '';

        // Update page title
        document.title = `${weatherData.temperature}°C in ${weatherData.city} - Weather Forecast`;
    },

    /**
     * Show loading spinner
     */
    showLoading: function() {
        this.elements.loadingSpinner.classList.add('show');
        this.elements.searchBtn.disabled = true;
        this.elements.searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    },

    /**
     * Hide loading spinner
     */
    hideLoading: function() {
        this.elements.loadingSpinner.classList.remove('show');
        this.elements.searchBtn.disabled = false;
        this.elements.searchBtn.innerHTML = '<i class="fas fa-search"></i>';
    },

    /**
     * Show weather display
     */
    showWeatherDisplay: function() {
        Utils.showElement(this.elements.weatherDisplay);
    },

    /**
     * Hide weather display
     */
    hideWeatherDisplay: function() {
        Utils.hideElement(this.elements.weatherDisplay);
    },

    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    showError: function(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.classList.add('show');
        this.hideLoading();
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            this.hideError();
        }, 5000);
    },

    /**
     * Hide error message
     */
    hideError: function() {
        this.elements.errorMessage.classList.remove('show');
    },

    /**
     * Add search suggestion functionality
     * @param {Array} suggestions - Array of city suggestions
     */
    showSearchSuggestions: function(suggestions) {
        // This could be implemented for future enhancement
        // Create a dropdown with city suggestions
    },

    /**
     * Update UI for accessibility
     */
    updateAccessibility: function() {
        // Add ARIA labels and descriptions
        this.elements.cityInput.setAttribute('aria-label', 'Enter city name for weather search');
        this.elements.searchBtn.setAttribute('aria-label', 'Search weather for entered city');
        this.elements.weatherDisplay.setAttribute('aria-live', 'polite');
        this.elements.errorMessage.setAttribute('role', 'alert');
    },

    /**
     * Handle responsive design updates
     */
    handleResize: function() {
        // Add any responsive logic if needed
        const width = window.innerWidth;
        
        if (width < 768) {
            // Mobile specific adjustments
            this.elements.weatherCard.classList.add('mobile');
        } else {
            this.elements.weatherCard.classList.remove('mobile');
        }
    },

    /**
     * Reset UI to initial state
     */
    reset: function() {
        this.hideLoading();
        this.hideError();
        this.hideWeatherDisplay();
        this.elements.cityInput.value = '';
        document.title = 'Weather Forecast App';
    }
};
