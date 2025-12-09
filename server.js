const express = require('express');
const axios = require('axios');
const cors = require('cors');
var app = express();

const apiKey = '1cc31c01c0bdcf7ea7c54c51296ead65';
const api_baseUrl = 'https://v3.football.api-sports.io/';

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');  
})

app.get('/api/teams', async (req, res) => {
  try {
    const { league = 39, season = 2023 } = req.query;

    var config = {
      method: 'get',
      url: `${api_baseUrl}teams?league=${league}&season=${season}`,
      headers: {
        'x-apisports-key': apiKey,
      }
    }

    res.json(response.data);

  } catch (error) {
    res.status(500).send('Error fetching teams');
  }
});

app.get('/api/fixtures', async (req, res) => {
  try {
    const { league = 39, season = 2023, date } = req.query;

    var config = {
      method: 'get',
      url: `${api_baseUrl}fixtures?league=${league}&season=${season}`,
      headers: {
        'x-apisports-key': apiKey,
      }
    }

    res.json(response.data);

  } catch (error) {
    res.status(500).send('Error fetching teams');
  }
});

app.get('/api/statistics', async (req, res) => {
  try {
    const { fixture } = req.query;

    var config = {
      method: 'get',
      url: `${api_baseUrl}fixtures/statistics?fixture="${fixture}"`,
      headers: {
        'x-apisports-key': apiKey,
      }
    }

    res.json(response.data);

  } catch (error) {
    res.status(500).send('Error fetching teams');
  }
});

app.get('/api/player_statistics', async (req, res) => {
  try {
    const { fixture, team} = req.query;

    var config = {
      method: 'get',
      url: `${api_baseUrl}fixtures/players?fixture=${fixture}`,
      headers: {
        'x-apisports-key': apiKey,
      }
    }

    res.json(response.data);

  } catch (error) {
    res.status(500).send('Error fetching teams');
  }
});


async function initializeApp(endpoint) {
  try {
    var config = {
      method: 'get',
      url: `https://v3.football.api-sports.io/${endpoint}`,
      headers: {
        'x-apisports-key': '1cc31c01c0bdcf7ea7c54c51296ead65',
      }
    }

    var response = await axios(config);
    console.log('API Response:', response.data.response[0]);

  } catch (error) {
    console.error('Error initializing app:', error);
  }
}

initializeApp('fixtures/statistics?fixture=1035129');
