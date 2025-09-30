const apiKey = import.meta.env.VITE_API_KEY;

async function fetchWeather() {
  const searchInput = document.getElementById("search").value.trim();
  const weatherDataSection = document.getElementById("weather-data");
  weatherDataSection.style.display = "block";

  if (!searchInput) {
    weatherDataSection.innerHTML = `
      <div>
        <h2>Entrada vacía</h2>
        <p>Intenta nuevamente con un <u>nombre de ciudad</u> válido.</p>
      </div>
    `;
    return;
  }

  try {
    // Geo API
    const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
      searchInput
    )}&limit=1&appid=${apiKey}`;
    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) throw new Error(`Geo request failed: ${geoResponse.status}`);
    const geoData = await geoResponse.json();
    if (!geoData.length) {
      weatherDataSection.innerHTML = `
        <div>
          <h2>Ciudad no encontrada: "${searchInput}"</h2>
          <p>Intenta nuevamente con un <u>nombre de ciudad</u> válido.</p>
        </div>
      `;
      return;
    }

    const { lon, lat } = geoData[0];

    // Weather API
    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) throw new Error(`Weather request failed: ${weatherResponse.status}`);
    const data = await weatherResponse.json();

    weatherDataSection.style.display = "flex";
    weatherDataSection.innerHTML = `
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
           alt="${data.weather[0].description}"
           width="100" />
      <div>
        <h2>${data.name}</h2>
        <p><strong>Temperatura:</strong> ${Math.round(data.main.temp)}°C</p>
        <p><strong>Descripción:</strong> ${data.weather[0].description}</p>
      </div>
    `;

    document.getElementById("search").value = "";
  } catch (err) {
    console.error(err);
    weatherDataSection.innerHTML = `
      <div>
        <h2>Error</h2>
        <p>No se pudo obtener la información del clima. Intenta nuevamente más tarde.</p>
      </div>
    `;
  }
}

// Attach event listener
document.getElementById("submit").addEventListener("click", fetchWeather);
