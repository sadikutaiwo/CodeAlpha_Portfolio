const apiKey = '9ee266143e6e033e83dd6ca606dc212c';
        const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

        const locationInput = document.getElementById('locationInput');
        const searchButton = document.getElementById('searchButton');
        const locationElement = document.getElementById('location');
        const temperatureElement = document.getElementById('temperature');
        const descriptionElement = document.getElementById('description');

        searchButton.addEventListener('click', () => {
            const location = locationInput.value;
            if (location) {
                fetchWeather(location);
            }
        });

        locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const location = locationInput.value;
                if (location) {
                    fetchWeather(location);
                }
            }
        });

        function fetchWeather(location) {
            const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

            fetch(url)
                .then(response => response.json())
                .then(data => {
                    if (data.cod === 200) {
                        locationElement.textContent = data.name;
                        temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
                        descriptionElement.textContent = data.weather[0].description;
                    } else {
                        locationElement.textContent = 'City not found';
                        temperatureElement.textContent = '';
                        descriptionElement.textContent = '';
                    }
                })
                .catch(error => {
                    console.error('Error fetching weather data:', error);
                    locationElement.textContent = 'Error fetching data';
                    temperatureElement.textContent = '';
                    descriptionElement.textContent = '';
                });
        }