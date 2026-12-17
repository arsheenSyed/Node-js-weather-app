const request = require("request");

const geocode = (city, callback) => {
  if (!city || !city.trim()) {
    return callback("Please provide a valid city name.");
  }

  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`;

  request(
    {
      url,
      json: true,
      headers: {
        "User-Agent": "MyNodeApp/1.0",
      },
    },
    (error, response, body) => {
      if (error) {
        return callback("Unable to connect to location service.");
      }

      if (response.statusCode !== 200) {
        return callback("Unable to fetch location.");
      }

      if (!body || body.length === 0) {
        return callback("City not found. Try another location.");
      }

      callback(undefined, {
        latitude: body[0].lat,
        longitude: body[0].lon,
      });
    },
  );
};

module.exports = geocode;

/*const request = require("request");

const geocode = (city, callback) => {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json`;

  request({ url, json: true }, (error, response) => {
    if (error) {
      return callback("Unable to connect to location services!", undefined);
    } else if (
      !response ||
      !response.body ||
      !response.body.results ||
      response.body.results.length === 0
    ) {
      return callback(
        "Unable to find location. Try another search.",
        undefined,
      );
    } else {
      console.log(response.body.results);
      // callback(undefined, response);
      const result = response.body.results[0];

      return callback(undefined, {
        latitude: result.latitude,
        longitude: result.longitude,
        city: result.name,
      });
    }
  });
};

module.exports = geocode;
*/
