function getWeather() {

  var city = document.getElementById("city").value;
  var apiKey = d3feb587065f98967f20ae18f29f0d08;

  var url = https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&q="
            + city + "&appid=" + apiKey + "&units=metric";

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {

      if (data.cod == "404") {
        document.getElementById("result").innerHTML = "City not found";
        return;
      }

      var temp = data.main.temp;
      var weather = data.weather[0].main;

      document.getElementById("result").innerHTML =
        "Temperature: " + temp + "°C <br>" +
        "Weather: " + weather;
    })
    .catch(function(error) {
      document.getElementById("result").innerHTML = "Error fetching data";
      console.log(error);
    });
}