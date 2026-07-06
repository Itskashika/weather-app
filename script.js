const apiKey="a236c9fc0d40ac197124017bf1d8ec1a"
const searchInput=document.querySelector(".search-box input");
const searchBtn=document.querySelector(".search-box .search-btn")
const locationBtn = document.querySelector(".search-box .location-btn");
const temperature= document.querySelector(".temperature")
const city= document.querySelector(".city")
const humidity=document.querySelector(".details .col h3")
const wind = document.querySelectorAll(".details .col h3")[1];
const feels = document.querySelectorAll(".details .col h3")[2];
const card=document.querySelector(".weather-card")

const body= document.body;
const weatherImage= document.querySelector(".weather-image");
locationBtn.addEventListener("click", getLocation);
function getLocation(){

    if(navigator.geolocation){

       
        navigator.geolocation.getCurrentPosition(showPosition);

    }
    else{

        alert("Your browser doesn't support Geolocation.");

    }

}
async function showPosition(position){
const lat = position.coords.latitude;

    const lon = position.coords.longitude;
    
    const url=`http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
    console.log(url);
    const response = await fetch(url);
if (!response.ok) {
    alert("loc not detected");
    return;
}
const data = await response.json();
console.log(data)
const cityName = data[0].name;
check(cityName)
}
async function check(cityName) {

      temperature.innerHTML = "Loading...";
    city.innerHTML = "";
    humidity.innerHTML = "--";
    wind.innerHTML = "--";
     feels.innerHTML = "--";
    weatherImage.innerHTML = "⏳"

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;
const response = await fetch(url);
if (!response.ok) {
    alert("City not found!");
    return;
}
const data = await response.json();
console.log(data);
    temperature.innerHTML=Math.round(data.main.temp)+"°C";
    city.innerHTML=data.name
    humidity.innerHTML=data.main.humidity
    wind.innerHTML=data.wind.speed+"km/h";
    feels.innerHTML=Math.round(data.main.feels_like);
  const weatherCondition = data.weather[0].main;
  const iconCode = data.weather[0].icon;
  const isNight = iconCode.endsWith("n");
  console.log(weatherCondition);


if (weatherCondition === "Clouds") {
    weatherImage.innerHTML = "☁️";
    body.style.background =
    "linear-gradient(135deg,#757F9A,#D7DDE8)";
    body.style.color="#313131"
}
else if (weatherCondition === "Rain") {
    weatherImage.innerHTML = "🌧️";
    body.style.background =
    "linear-gradient(135deg,#373B44,#4286f4)";
}
else if (weatherCondition === "Clear") {
    // weatherImage.innerHTML = "☀️";
    // body.style.background =
    // "linear-gradient(135deg,#56CCF2,#2F80ED)";
     weatherImage.innerHTML = isNight ? "🌙" : "☀️";

    body.style.background = isNight
        ? "linear-gradient(135deg,#0F2027,#203A43,#2C5364)"
        : "linear-gradient(135deg,#56CCF2,#2F80ED)";
}
else if (weatherCondition === "Snow") {
    weatherImage.innerHTML = "❄️";
     body.style.background =
    "linear-gradient(135deg,#E6DADA,#274046)";
}
else if (weatherCondition === "Thunderstorm") {
    weatherImage.innerHTML = "⛈️";
    
    body.style.background =
    "linear-gradient(135deg,#232526,#414345)";
}
else {
    weatherImage.innerHTML = "🌤️";
    body.style.background =
    "linear-gradient(135deg,#00c6ff,#0072ff)";
}
if (isNight) {
    card.style.background = "rgba(30, 30, 50, 0.9)";
    card.style.color = 	"rgba(255, 243, 243,1)";
    temperature.style.color = "white";
    city.style.color = "white";
    humidity.style.color = "white";
    wind.style.color = "white";
    feels.style.color = "white";
} else {
    card.style.background = "rgba(255, 255, 255, 0.2)";
    card.style.color = 	"rgba(255, 243, 243,1)";

    temperature.style.color = "#313131";
    city.style.color = "#313131";
    humidity.style.color = "#313131";
    wind.style.color = "#313131";
    feels.style.color = "#313131";

}
}
searchInput.addEventListener("keypress",function(e){
    if(e.key==="Enter"){
        searchBtn.click();
    }
})
searchBtn.addEventListener('click',function(){
    const cityName=searchInput.value

    if (cityName === "") {
        alert("Please enter a city name.");
        return;
    }
    check(cityName)
})