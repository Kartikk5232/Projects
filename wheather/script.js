async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("weatherResult");

  if (!city) {
    result.innerHTML = "⚠️ Please enter a city name.";
    return;
  }

  // wttr.in provides free weather info in JSON format
  const url = `https://wttr.in/${city}?format=j1`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Unable to fetch weather data");
    }

    const data = await response.json();

    const current = data.current_condition[0];
    result.innerHTML = `
      <p><strong>${city}</strong></p>
      <p>🌡️ Temp: ${current.temp_C} °C</p>
      <p>☁️ Weather: ${current.weatherDesc[0].value}</p>
      <p>💧 Humidity: ${current.humidity}%</p>
      <p>🌬️ Wind Speed: ${current.windspeedKmph} km/h</p>
    `;
  } catch (error) {
    result.innerHTML = "❌ " + error.message;
  }
}
