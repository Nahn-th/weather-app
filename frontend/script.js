async function suggestCity() {
    const query = document.getElementById("city").value;
    if (!query) return (document.getElementById("suggestions").innerHTML = "");
    const res = await fetch(`/api/suggest/cities?q=${query}`);
    const data = await res.json();
    document.getElementById("suggestions").innerHTML = data
        .map((c) => `<div onclick="selectCity('${c}')">${c}</div>`)
        .join("");
}

function selectCity(city) {
    document.getElementById("city").value = city;
    document.getElementById("suggestions").innerHTML = "";
}

async function getWeather() {
    const city = document.getElementById("city").value;
    const country = document.getElementById("country").value;
    const res = await fetch(`/api/weather?city=${city}&country=${country}`);
    const data = await res.json();

    if (data.main)
        document.getElementById("result").innerHTML =
            `<h3>${data.name}, ${data.sys.country}</h3>
       <p>🌡️ ${data.main.temp} °C</p>
       <p>${data.weather[0].description}</p>`;
    else
        document.getElementById("result").innerHTML =
            `<p>Error: ${data.message}</p>`;
}
