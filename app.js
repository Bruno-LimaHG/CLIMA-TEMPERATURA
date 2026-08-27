const apiKey = '9da42abf6db92df23f903b78ffce9065'; // O aluno deve substituir pela sua chave

async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Cidade não encontrada ou problema de conexão (Fetch)');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        displayError(error.message);
    }
}

async function axiosWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        let message = 'Erro de conexão (Axios)';
        if (error.response && error.response.status === 404) {
            message = 'Cidade não encontrada (Axios)';
        }
        displayError(message);
    }
}

function getWeather() {
    const city = document.getElementById('city').value.trim();
    const method = document.getElementById('method').value;

    if (!city) {
        displayError('Por favor, digite o nome de uma cidade.');
        return;
    }

    // Limpa resultados anteriores
    document.getElementById('result').style.display = 'none';
    document.getElementById('error').style.display = 'none';

    if (method === 'fetch') {
        fetchWeather(city);
    } else {
        axiosWeather(city);
    }
}

function displayWeather(data) {
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperatura:</strong> ${data.main.temp}°C</p>
        <p><strong>Sensação Térmica:</strong> ${data.main.feels_like}°C</p>
        <p><strong>Clima:</strong> ${data.weather[0].description}</p>
        <p><strong>Umidade:</strong> ${data.main.humidity}%</p>
        <p><strong>Pressão:</strong> ${data.main.pressure} hPa</p>
        <p><strong>Vento:</strong> ${data.wind.speed} m/s</p>
    `;
}

function displayError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.style.display = 'block';
    errorDiv.textContent = message;
}
