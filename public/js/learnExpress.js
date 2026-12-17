const express = require("express");
const getGeo = require("../../geocode.js");
const getWeather = require("../../app.js");
const path = require("path");
const hbs = require("hbs");
const app = express();

//app.use(express.static);
console.log(__dirname);
console.log(__filename);

const publicDirectory = path.join(__dirname, "../../public");

const viewPath = path.join(__dirname, "../../templates/views");

const partialsPath = path.join(__dirname, "../../templates/partials");

app.set("view engine", "hbs");

app.set("views", viewPath);

hbs.registerPartials(partialsPath);

app.use(express.static(publicDirectory));

app.get("", (req, res) => {
  res.render("index", {
    page: "Weather App",
    msg: "Created by Zahra",
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    page: "About",
    msg: "This is an aboit page",
  });
});

app.get("/weather", (req, res) => {
  // CHANGE 1: Get address from query string
  const address = req.query.address;

  console.log("Full query:", req.query);
  console.log("Address:", address);
  console.log("Address type:", typeof address);

  if (!address) {
    return res.send({ error: "Plesse Provide an address!!!" });
  }

  getWeather(address, (error, response) => {
    if (error) {
      return res.send(error);
    }
    res.send({
      name: address,
      response,
      /*   name: address,
      latitude: response.latitude,
      longitude: response.longitude,
      weather: response.weather,*/
    });
  });
});

app.get("/help", (req, res) => {
  res.render("help", {
    page: "help",
    msg: "This is a help page",
  });
});

/* Erroe Handling */

app.get("/help/*", (req, res) => {
  res.render("404", {
    page: "404",
    msg: "This help page is not found",
  });
});

app.get("*", (req, res) => {
  res.render("404", {
    page: "404",
    msg: "This page is not found",
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

/* 0p*/

/* 0p*/
