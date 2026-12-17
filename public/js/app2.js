const form = document.querySelector("form");
const result = document.querySelector(".result");

const input = document.querySelector("input");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.toLowerCase();
  fetch(`http://127.0.0.1:3000/weather?address=${city}`)
    .then((response) => response.json())
    .then((data) => {
      result.textContent = JSON.stringify(data);
    })
    .catch((error) => {
      result.textContent = error.message;
    });
});
