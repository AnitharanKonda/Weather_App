 const API_KEY = "c63e18cf74a03c859fd0991a8c2d8176"; 

    async function getWeather() {
      const city = document.getElementById("cityInput").value.trim();
      const error = document.getElementById("error");
      const box = document.getElementById("weatherBox");

      error.textContent = "";
      box.classList.remove("show");

      if (!city) {
        error.textContent = "Please enter a city name.";
        return;
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("City not found");

        const data = await res.json();

        document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
        document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById("desc").textContent = data.weather[0].description;
        document.getElementById("humidity").textContent = `${data.main.humidity}%`;
        document.getElementById("wind").textContent = `${data.wind.speed} km/h`;

        setTimeout(() => box.classList.add("show"), 100);
      } catch (err) {
        error.textContent = "City not found. Try again.";
      }
    }
    document.getElementById("cityInput").addEventListener("keypress", e => {
      if (e.key === "Enter") getWeather();
    });