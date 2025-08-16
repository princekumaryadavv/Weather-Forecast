// Utility functions
const Utils = {
    /**
     * Capitalize the first letter of each word
     * @param {string} str - The string to capitalize
     * @returns {string} - Capitalized string
     */
    capitalizeWords: function(str) {
        return str.replace(/\b\w/g, l => l.toUpperCase());
    },

    /**
     * Format temperature with appropriate color class
     * @param {number} temp - Temperature value
     * @returns {string} - CSS class name for temperature styling
     */
    getTemperatureClass: function(temp) {
        if (temp >= TEMP_THRESHOLDS.HOT) return 'hot';
        if (temp >= TEMP_THRESHOLDS.WARM) return 'warm';
        if (temp >= TEMP_THRESHOLDS.COOL) return 'cool';
        return 'cold';
    },

    /**
     * Get weather condition class for styling
     * @param {string} description - Weather description
     * @returns {string} - CSS class name for weather condition
     */
    getWeatherConditionClass: function(description) {
        const desc = description.toLowerCase();
        
        for (const [condition, descriptions] of Object.entries(WEATHER_CONDITIONS)) {
            if (descriptions.some(d => desc.includes(d))) {
                return condition.toLowerCase();
            }
        }
        return 'default';
    },

    /**
     * Convert wind speed from m/s to km/h
     * @param {number} speed - Wind speed in m/s
     * @returns {number} - Wind speed in km/h
     */
    convertWindSpeed: function(speed) {
        return Math.round(speed * 3.6);
    },

    /**
     * Convert visibility from meters to kilometers
     * @param {number} visibility - Visibility in meters
     * @returns {string} - Formatted visibility string
     */
    formatVisibility: function(visibility) {
        if (visibility >= 1000) {
            return (visibility / 1000).toFixed(1) + ' km';
        }
        return visibility + ' m';
    },

    /**
     * Format pressure value
     * @param {number} pressure - Pressure in hPa
     * @returns {string} - Formatted pressure string
     */
    formatPressure: function(pressure) {
        return pressure + ' hPa';
    },

    /**
     * Get weather icon URL
     * @param {string} iconCode - OpenWeatherMap icon code
     * @returns {string} - Full URL to weather icon
     */
    getWeatherIconUrl: function(iconCode) {
        return `${CONFIG.ICON_BASE_URL}${iconCode}@2x.png`;
    },

    /**
     * Validate city name input
     * @param {string} cityName - City name to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    isValidCityName: function(cityName) {
        if (!cityName || typeof cityName !== 'string') return false;
        const trimmed = cityName.trim();
        return trimmed.length >= 2 && trimmed.length <= 50 && /^[a-zA-Z\s\-']+$/.test(trimmed);
    },

    /**
     * Sanitize city name input
     * @param {string} cityName - City name to sanitize
     * @returns {string} - Sanitized city name
     */
    sanitizeCityName: function(cityName) {
        return cityName.trim().replace(/\s+/g, ' ');
    },

    /**
     * Show element with animation
     * @param {HTMLElement} element - Element to show
     */
    showElement: function(element) {
        element.style.display = 'block';
        setTimeout(() => {
            element.classList.add('show');
        }, 10);
    },

    /**
     * Hide element with animation
     * @param {HTMLElement} element - Element to hide
     */
    hideElement: function(element) {
        element.classList.remove('show');
        setTimeout(() => {
            element.style.display = 'none';
        }, 300);
    },

    /**
     * Debounce function to limit API calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} - Debounced function
     */
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Handle keyboard events for accessibility
     * @param {Event} event - Keyboard event
     * @param {Function} callback - Callback function to execute
     */
    handleKeyboard: function(event, callback) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            callback();
        }
    },

    /**
     * Get user's geolocation
     * @returns {Promise} - Promise that resolves with coordinates
     */
    getCurrentLocation: function() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser.'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                position => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                error => {
                    reject(new Error('Unable to retrieve your location.'));
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000 // 5 minutes
                }
            );
        });
    }
};
