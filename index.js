const apiKey = "1234"; 
const city = "São Paulo"; 

async function getWeather() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    const response = await fetch(url);
    const data = await response.json();

   
    document.getElementById("temperatura").innerText =
      `Temperatura: ${data.main.temp.toFixed(1)} °C`;
    document.getElementById("clima").innerText =
      `Clima: ${data.weather[0].description}`;
    document.getElementById("umidade").innerText =
      `Umidade: ${data.main.humidity}%`;

    
    const iconCode = data.weather[0].icon;
    document.getElementById("icone").innerHTML =
      `<img src="https://openweathermap.org/img/wn/${iconCode}@4x.png" alt="Clima">`;
  } catch (error) {
    alert("❌ Erro ao buscar dados do clima!");
  }
}


getWeather();

