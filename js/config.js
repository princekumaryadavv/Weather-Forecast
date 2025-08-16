// Configuration constants
const CONFIG = {
    API_URL: "https://api.openweathermap.org/data/2.5/weather",
    API_KEY: "7f3d723096ac10f9d61869203ec3c7da",
    UNITS: "metric", // metric for Celsius, imperial for Fahrenheit
    DEFAULT_CITY: "Noida",
    ICON_BASE_URL: "https://openweathermap.org/img/wn/"
};

// Weather condition mappings for styling
const WEATHER_CONDITIONS = {
    CLEAR: ['clear sky'],
    SUNNY: ['clear sky'],
    CLOUDY: ['few clouds', 'scattered clouds', 'broken clouds', 'overcast clouds'],
    RAINY: ['light rain', 'moderate rain', 'heavy rain', 'very heavy rain', 'extreme rain', 'freezing rain', 'light intensity shower rain', 'shower rain', 'heavy intensity shower rain', 'ragged shower rain'],
    SNOWY: ['light snow', 'snow', 'heavy snow', 'sleet', 'light shower sleet', 'shower sleet', 'light rain and snow', 'rain and snow', 'light shower snow', 'shower snow', 'heavy shower snow'],
    THUNDERSTORM: ['thunderstorm with light rain', 'thunderstorm with rain', 'thunderstorm with heavy rain', 'light thunderstorm', 'thunderstorm', 'heavy thunderstorm', 'ragged thunderstorm', 'thunderstorm with light drizzle', 'thunderstorm with drizzle', 'thunderstorm with heavy drizzle'],
    DRIZZLE: ['light intensity drizzle', 'drizzle', 'heavy intensity drizzle', 'light intensity drizzle rain', 'drizzle rain', 'heavy intensity drizzle rain', 'shower rain and drizzle', 'heavy shower rain and drizzle', 'shower drizzle'],
    MIST: ['mist', 'smoke', 'haze', 'sand/dust whirls', 'fog', 'sand', 'dust', 'volcanic ash', 'squalls', 'tornado']
};

// Temperature thresholds for color coding (in Celsius)
const TEMP_THRESHOLDS = {
    HOT: 30,
    WARM: 20,
    COOL: 10,
    COLD: 0
};
