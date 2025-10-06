let degree = document.querySelector(".info h1");
let locationElement = document.getElementById("location");
let time = document.getElementById("time");
let weatherimg = document.querySelector(".body img");
let searchbtn = document.querySelector(".search");
let inputbox = document.querySelector(".header input");
let inputvalue;
const BASE_URL =
  "https://api.weatherapi.com/v1/current.json?key=6ea59831d479433bb3e111556253107&q=";

searchbtn.addEventListener("click", async () => {
  inputvalue = inputbox.value.toLowerCase();
  let URL = `${BASE_URL}${inputvalue}`;
  let response = await fetch(URL);
  let data = await response.json();

  if (response.status === 200) {
    let cloudcode = data.current.condition["code"];

    let feelslike = data.current["feelslike_c"];
    document.querySelector(
      ".feelslike p"
    ).textContent = `Feelslike: ${feelslike}°`;

    let windspeed = data.current["wind_kph"];
    document.querySelector(".windspeed p").textContent = `${windspeed} kmph`;

    weatherimg.src = data.current.condition["icon"];

    let humidity = data.current["humidity"];
    document.querySelector(".humidity p").textContent = `${humidity}%`;

    document.querySelector(".condition p").textContent =
      data.current.condition["text"];
    let city = data.location["name"];
    let region = data.location["region"];
    let localtime = data.location["localtime"];
    let temp = data.current["temp_c"];

    degree.textContent = `${temp}°`;
    locationElement.textContent = `${city} , ${region}`;
    time.textContent = localtime;
  } else {
    inputbox.value = `${response.status}: Invalid Location`;
  }
});
