const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

const MAPBOX_TOKEN = 'SUA_CHAVE_MAPBOX_AQUI'; // Substitua pela sua chave real

// Simula localização por placa (você pode integrar com um banco depois)
const dadosCaminhoes = {
  'ABC1234': { lat: -23.55052, lon: -46.633308 }, // São Paulo
  'XYZ5678': { lat: -22.9068, lon: -43.1729 }     // Rio de Janeiro
};

app.get('/rastrear/:placa', async (req, res) => {
  const placa = req.params.placa.toUpperCase();
  const posicao = dadosCaminhoes[placa];

  if (!posicao) return res.status(404).json({ erro: 'Caminhão não encontrado' });

  try {
    const response = await axios.get(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${posicao.lon},${posicao.lat}.json?access_token=${MAPBOX_TOKEN}`
    );

    const endereco = response.data.features[0]?.place_name || 'Endereço não encontrado';

    res.json({
      latitude: posicao.lat,
      longitude: posicao.lon,
      endereco
    });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar endereço' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
