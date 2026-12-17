const express = require("express");
const app = express();

app.use(express.static("public"));

app.use(express.static("public"));

const geocode = require("./geocode");
const forecast = require("./forecast");

//const address = process.argv[2];
console.log("from ACODE");
const getWeather = (address, callback) => {
  if (!address) {
    callback("No address given!");
  } else {
    geocode(address, (error, response) => {
      if (error) {
        console.log(error);
      }

      console.log(response);
      forecast(response.latitude, response.longitude, (error, weather) => {
        if (error) {
          return callback(error);
          console.log(error);
        }

        callback(undefined, weather);
        console.log(weather);
      });
    });
    /* geocode(address, (error, { latitude, longitude }) => {
      if (error) {
        callback(error);
        return;
      }

      // console.log(response);

     
    });*/
  }
};

module.exports = getWeather;
