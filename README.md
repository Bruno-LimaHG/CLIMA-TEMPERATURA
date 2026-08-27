# Clima Temperatura - Consulta de Clima

Este projeto é uma aplicação web simples para consultar a temperatura e dados climáticos de qualquer cidade do mundo, utilizando a API do OpenWeatherMap. O projeto foi desenvolvido como parte de uma atividade prática para exercitar o consumo de APIs REST no front-end.

## Funcionalidades
- Pesquisa de clima pelo nome da cidade.
- Exibição de informações detalhadas:
  - Temperatura atual
  - Sensação térmica
  - Descrição do clima
  - Umidade, Pressão e Vento
- Opção para realizar a requisição usando a API nativa `Fetch` ou a biblioteca `Axios`.
- Tratamento de erros para cidades não encontradas ou falha de conexão.

## Como Executar
1. Clone este repositório.
2. É necessário ter uma API Key válida do [OpenWeatherMap](https://openweathermap.org/).
3. Abra o arquivo `app.js` e certifique-se de que a variável `apiKey` está preenchida com a sua chave.
4. Abra o arquivo `index.html` em qualquer navegador web.

## Tecnologias Utilizadas
- HTML, CSS e JavaScript (Vanilla)
- Axios (via CDN)
- Fetch API
