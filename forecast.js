const request = require("request");

const forecast = (lat, long, callback) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

  request({ url, json: true }, (error, response, body) => {
    if (error) {
      return callback("Unable to connect to weather API");
    }

    if (response.statusCode !== 200) {
      return callback("Unable to fetch weather data");
    }

    if (!body.current) {
      return callback("Weather data unavailable");
    }

    callback(undefined, {
      temperature: body.current.temperature_2m,
      feelsLike: body.current.apparent_temperature,
      humidity: body.current.relative_humidity_2m,
      windSpeed: body.current.wind_speed_10m,
      descriptions: body.current.weather_code,
    });
  });
};

module.exports = forecast;
