// DOM ELEMENTS

const cityInput = document.getElementById('cityInput');

const searchBtn = document.getElementById('searchBtn');

const cityName = document.getElementById('cityName');

const temperature = document.getElementById('temperature');

const humidity = document.getElementById('humidity');

const wind = document.getElementById('wind');

const description = document.getElementById('description');

const errorMessage = document.getElementById('errorMessage');

// FETCH WEATHER

async function fetchWeather(city) {

  try {

    errorMessage.textContent = '';

    const response = await fetch(
      `https://wttr.in/${city}?format=j1`
    );

    if (!response.ok) {

      throw new Error('City not found');

    }

    const data = await response.json();

    console.log(data);

    cityName.textContent = city;

    temperature.textContent =
      data.current_condition[0].temp_C + ' °C';

    humidity.textContent =
      data.current_condition[0].humidity + '%';

    wind.textContent =
      data.current_condition[0].windspeedKmph + ' km/h';

    description.textContent =
      data.current_condition[0].weatherDesc[0].value;

  }

  catch (error) {

    errorMessage.textContent = error.message;

    cityName.textContent = 'No Data';

    temperature.textContent = '--';

    humidity.textContent = '--';

    wind.textContent = '--';

    description.textContent = '--';

  }

}

// SEARCH BUTTON

searchBtn.addEventListener('click', () => {

  const city = cityInput.value.trim();

  if (city !== '') {

    fetchWeather(city);

  }

});

// ENTER KEY SUPPORT

cityInput.addEventListener('keypress', event => {

  if (event.key === 'Enter') {

    const city = cityInput.value.trim();

    if (city !== '') {

      fetchWeather(city);

    }

  }

});