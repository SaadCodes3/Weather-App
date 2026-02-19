const weatherIcon = document.querySelector(".weather-icon");
const tempElement = document.querySelector(".temp");
const cityElement = document.querySelector(".city");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");

const searchBtn = document.querySelector(".search button");
const inputElement = document.querySelector(".search input");

searchBtn.addEventListener("click", () => {
  const apiKey = "74de1f054b8894684bf02c2251220051";

  const city = inputElement.value.trim();
  if (city === "") return;
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
  )
    .then((response) => {
      if (!response.ok) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return; // 👉 توقف تنفيذ الباقي داخل الفنكشن.
      }
      return response.json();
    })

    .then((data) => {
      if (!data) return; // لو مفيش بيانات جاية (undefined أو null)  متكملش تنفيذ الكود.

      document.querySelector(".error").style.display = "none";
      document.querySelector(".weather").style.display = "block";

      tempElement.innerHTML = Math.round(data.main.temp) + "°C";

      cityElement.innerHTML = data.name;

      humidityElement.innerHTML = data.main.humidity + "%";

      windElement.innerHTML = data.wind.speed + " km/h";

      const condition = data.weather[0].main;

      // if (condition === "Clear") {
      //   weatherIcon.src = "images/clear.png";
      // } else if (condition === "Snow") {
      //   weatherIcon.src = "images/snow.png";
      // } else if (condition === "Clouds") {
      //   weatherIcon.src = "images/clouds.png";
      // } else if (condition === "Rain") {
      //   weatherIcon.src = "images/rain.png";
      // } else if (condition === "Mist") {
      //   weatherIcon.src = "images/mist.png";
      // } else if (condition === "Drizzle") {
      //   weatherIcon.src = "images/drizzle.png";
      // }else if (condition === "Haze") {
      //   weatherIcon.src = "images/haze.png";
      // }else if (condition === "Fog") {
      //   weatherIcon.src = "images/fog.png";
      // }

      const weatherImages = {
        Clear: "images/clear.png",
        Snow: "images/snow.png",
        Clouds: "images/clouds.png",
        Rain: "images/rain.png",
        Mist: "images/mist.png",
        Drizzle: "images/drizzle.png",
        Haze: "images/haze.png",
        Fog: "images/fog.png",
      };

      weatherIcon.src = weatherImages[condition] || "images/clouds.png";
    });
});

inputElement.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
