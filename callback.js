const request = require("request");

const forecast = (lat, long, callback) => {
  const url =
    "https://api.weatherstack.com/current?access_key=YOUR_API_KEY&query=" +
    lat + "," + long;

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      console.log("REQUEST ERROR:", error);
      return;
    }

    console.log("STATUS:", response.statusCode);
    console.log("BODY:", response.body);

    callback(response.body);
  });
};

forecast(24.5247, 39.5692, (data) => {
  console.log("DATA:", data);
});