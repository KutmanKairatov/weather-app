// 1. HTML элементтерин JavaScript менен табабыз
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const apiStatus = document.getElementById("apiStatus");

// Акыркы изделген шаар ушул ачкыч менен сакталат
const STORAGE_KEY = "weather.lastCity";

// 2. Search же Enter басылганда getWeather функциясы иштейт
searchForm.addEventListener("submit", function (event) {
  event.preventDefault(); // барак кайра жүктөлбөсүн
  const city = cityInput.value.trim();

  // Шаар жазылган-жазылбаганын текшеребиз
  if (city === "") {
    message.textContent = "Please enter a city name.";
    return;
  }

  getWeather(city);
});

// API абалын жогору жакта көрсөтөбүз
function setApiStatus(text, offline) {
  apiStatus.textContent = text;
  apiStatus.classList.toggle("is-offline", offline);
}

// URL боюнча JSON маалымат алабыз жана каталарды текшеребиз
async function fetchJson(url) {
  let response;
  try {
    // 10 секундда жооп келбесе, суроону токтотобуз
    response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  } catch {
    setApiStatus("API unavailable", true);
    throw new Error("No connection. Check your internet.");
  }

  if (!response.ok) {
    setApiStatus("API unavailable", true);
    throw new Error("Weather data is unavailable.");
  }

  setApiStatus("Open-Meteo connected", false);
  return response.json();
}

// 3. API аркылуу аба ырайын алабыз
async function getWeather(city) {
  message.textContent = "Loading...";
  searchBtn.disabled = true; // жооп келгенче кайра басылбасын

  try {
    // Биринчи API шаарды жана анын координаталарын табат
    // Кириллица менен жазылса орусча, болбосо англисче издейбиз
    const language = /[а-яёңөү]/i.test(city) ? "ru" : "en";
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name="
      + encodeURIComponent(city) + "&count=1&language=" + language + "&format=json";
    const geoData = await fetchJson(geoUrl);

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another city.");
    }

    const place = geoData.results[0];

    // Экинчи API координаталар боюнча аба ырайын берет
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude="
      + place.latitude + "&longitude=" + place.longitude
      + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";
    const weatherData = await fetchJson(weatherUrl);

    showWeather(place, weatherData.current);
    saveCity(city);
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
  } finally {
    searchBtn.disabled = false;
  }
}

// 4. Алынган маалыматты сайтка чыгарабыз
function showWeather(place, current) {
  document.getElementById("cityName").textContent =
    [place.name, place.country].filter(Boolean).join(", ");
  document.getElementById("temperature").textContent =
    Math.round(current.temperature_2m) + " °C";
  document.getElementById("humidity").textContent =
    current.relative_humidity_2m + "%";
  document.getElementById("wind").textContent =
    current.wind_speed_10m + " km/h";

  const condition = getCondition(current.weather_code);
  document.getElementById("description").textContent = condition.text;
  document.getElementById("icon").textContent = condition.icon;
}

// 5. Аба ырайынын кодун текстке жана эмодзиге айлантабыз
function getCondition(code) {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code <= 3) return { text: "Partly cloudy", icon: "⛅" };
  if (code <= 48) return { text: "Fog", icon: "🌫️" };
  if (code <= 57) return { text: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { text: "Rain", icon: "🌧️" };
  if (code <= 77) return { text: "Snow", icon: "❄️" };
  if (code <= 82) return { text: "Rain showers", icon: "🌦️" };
  if (code <= 86) return { text: "Snow showers", icon: "🌨️" };
  return { text: "Thunderstorm", icon: "⛈️" };
}

// 6. Акыркы шаарды браузерде сактайбыз (localStorage)
function saveCity(city) {
  try {
    localStorage.setItem(STORAGE_KEY, city);
  } catch {
    // сактоо өчүрүлгөн болсо, сайт баары бир иштей берет
  }
}

function loadCity() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Сайт ачылганда акыркы шаарды, болбосо Бишкекти көрсөтөбүз
getWeather(loadCity() || "Bishkek");
