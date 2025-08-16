const App = {
    init: function() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setup();
            });
        } else {
            this.setup();
        }
    },

    /**
     * Setup the application
     */
    setup: function() {
        try {
            // Initialize UI
            UI.init();
            UI.updateAccessibility();

            // Bind additional events
            this.bindEvents();

            // Load default weather or user's location
            this.loadInitialWeather();

            console.log('Weather App initialized successfully');
        } catch (error) {
            console.error('Error initializing app:', error);
            UI.showError('Failed to initialize the application. Please refresh the page.');
        }
    },

    /**
     * Bind additional application events
     */
    bindEvents: function() {
        // Handle window resize for responsive design
        window.addEventListener('resize', Utils.debounce(() => {
            UI.handleResize();
        }, 250));

        // Handle online/offline events
        window.addEventListener('online', () => {
            this.handleOnlineStatus(true);
        });

        window.addEventListener('offline', () => {
            this.handleOnlineStatus(false);
        });

        // Handle visibility change (tab switching)
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    },

    /**
     * Load initial weather data
     */
    loadInitialWeather: function() {
        // Try to get user's location first, fallback to default city
        this.getCurrentLocationWeather()
            .catch(() => {
                // If geolocation fails, load default city
                return this.searchWeather(CONFIG.DEFAULT_CITY);
            })
            .catch(error => {
                console.warn('Failed to load initial weather:', error.message);
                // Don't show error for initial load failure
            });
    },

    /**
     * Get weather for user's current location
     * @returns {Promise} - Promise that resolves with weather data
     */
    getCurrentLocationWeather: function() {
        UI.showLoading();
        
        return WeatherAPI.getWeatherForCurrentLocation()
            .then(weatherData => {
                UI.displayWeather(weatherData);
                return weatherData;
            })
            .catch(error => {
                UI.hideLoading();
                throw error;
            });
    },

    /**
     * Search weather by city name
     * @param {string} cityName - Name of the city to search
     * @returns {Promise} - Promise that resolves with weather data
     */
    searchWeather: function(cityName) {
        return WeatherAPI.getWeatherByCity(cityName)
            .then(weatherData => {
                UI.displayWeather(weatherData);
                this.saveLastSearchedCity(cityName);
                return weatherData;
            })
            .catch(error => {
                UI.showError(error.message);
                throw error;
            });
    },

    /**
     * Handle online/offline status
     * @param {boolean} isOnline - Whether the app is online
     */
    handleOnlineStatus: function(isOnline) {
        if (!isOnline) {
            UI.showError('You are offline. Please check your internet connection.');
        } else {
            UI.hideError();
            // Optionally reload last searched city when back online
            const lastCity = this.getLastSearchedCity();
            if (lastCity && !UI.elements.weatherDisplay.classList.contains('show')) {
                this.searchWeather(lastCity);
            }
        }
    },

    /**
     * Handle visibility change (tab switching)
     */
    handleVisibilityChange: function() {
        if (!document.hidden) {
            // Tab became visible, could refresh data if it's old
            // This is optional and can be implemented based on requirements
        }
    },

    /**
     * Handle keyboard shortcuts
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyboardShortcuts: function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            UI.elements.cityInput.focus();
        }

        // Escape to clear search and reset
        if (e.key === 'Escape') {
            UI.reset();
            UI.elements.cityInput.blur();
        }

        // Ctrl/Cmd + L to get current location weather
        if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
            e.preventDefault();
            this.getCurrentLocationWeather()
                .catch(error => {
                    UI.showError('Unable to get your location. ' + error.message);
                });
        }
    },

    /**
     * Save last searched city to localStorage
     * @param {string} cityName - City name to save
     */
    saveLastSearchedCity: function(cityName) {
        try {
            localStorage.setItem('lastSearchedCity', cityName);
        } catch (error) {
            console.warn('Unable to save to localStorage:', error);
        }
    },

    /**
     * Get last searched city from localStorage
     * @returns {string|null} - Last searched city or null
     */
    getLastSearchedCity: function() {
        try {
            return localStorage.getItem('lastSearchedCity');
        } catch (error) {
            console.warn('Unable to read from localStorage:', error);
            return null;
        }
    },

    /**
     * Clear saved data
     */
    clearSavedData: function() {
        try {
            localStorage.removeItem('lastSearchedCity');
        } catch (error) {
            console.warn('Unable to clear localStorage:', error);
        }
    },

    /**
     * Handle app errors
     * @param {Error} error - Error object
     */
    handleError: function(error) {
        console.error('App error:', error);
        
        // Determine error type and show appropriate message
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            UI.showError('Network error. Please check your internet connection.');
        } else if (error.message.includes('API key')) {
            UI.showError('Weather service configuration error. Please contact support.');
        } else {
            UI.showError(error.message || 'An unexpected error occurred.');
        }
    },

    /**
     * Get app version and info
     * @returns {Object} - App information
     */
    getAppInfo: function() {
        return {
            name: 'Weather Forecast App',
            version: '1.0.0',
            author: 'Your Name',
            lastUpdated: new Date().toISOString()
        };
    },

    /**
     * Cleanup function for app termination
     */
    cleanup: function() {
        // Remove event listeners if needed
        // Clear any intervals or timeouts
        // Save any necessary data
    }
};

// Global error handler
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    App.handleError(e.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    App.handleError(new Error('Unexpected error occurred'));
    e.preventDefault(); // Prevent the default handler
});

// Initialize the app when script loads
App.init();

// Expose App globally for debugging and external access
window.App = App;
