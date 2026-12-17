const request = require("request");

const salahTimings = (lat, long, callback) => {
  const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${long}&method=4`;

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      return callback("Error while fetching APIS", undefined);
    }

    if (!response || response.statusCode !== 200) {
      return callback("bad request", undefined);
    }

    const data = response.body;

    if (data.code !== 200 || data.status !== "OK") {
      callback("Unable to fetch API", undefined);
    }

    if (data.code == 200) {
      const time = data.data.timings;
      callback(undefined, {
        fajr: time.Fajr,
      });
    }
  });
};



function getCoords(city, callback) {
  const url =
    "https://nominatim.openstreetmap.org/search?q=" +
    encodeURIComponent(city) +
    "&format=json&limit=1";

  request(
    {
      url: url,
      json: true,
      headers: {
        "User-Agent":
          "SalahTimingsPractice/1.0 (arsheencoder78618888@gmail.com)",
      },
    },
    (error, response) => {
      if (error) {
        callback("Error while fetchimg API", undefined);
      }

      if (!response.body) {
        callback("bad request API", undefined);
      }
      const data = response.body[0];
      callback(undefined, {
        latitude: data.lat,
        longitude: data.lon,
        place: city,
      });
    },
  );
}
getCoords("Madina", (error, response) => {
  if (error) {
    console.log("Error while Fetching");
  }
  console.log(response);

  salahTimings(response.latitude, response.longitude, (error, salahTime) => {
    if (error) {
      console.log("Error");
    }
    console.log(salahTime);
  });
});
