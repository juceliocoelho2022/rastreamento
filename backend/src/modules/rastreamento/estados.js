// Coordenadas aproximadas das capitais de cada UF — usadas para simular a rota
// de um pedido sem depender de nenhuma API externa (Mapbox/Nominatim).
const CAPITAIS_UF = {
  AC: { cidade: 'Rio Branco', lat: -9.97499, lon: -67.8243 },
  AL: { cidade: 'Maceió', lat: -9.66599, lon: -35.735 },
  AP: { cidade: 'Macapá', lat: 0.034934, lon: -51.0694 },
  AM: { cidade: 'Manaus', lat: -3.119, lon: -60.0217 },
  BA: { cidade: 'Salvador', lat: -12.9714, lon: -38.5014 },
  CE: { cidade: 'Fortaleza', lat: -3.71722, lon: -38.5433 },
  DF: { cidade: 'Brasília', lat: -15.7939, lon: -47.8828 },
  ES: { cidade: 'Vitória', lat: -20.3155, lon: -40.3128 },
  GO: { cidade: 'Goiânia', lat: -16.6869, lon: -49.2648 },
  MA: { cidade: 'São Luís', lat: -2.53073, lon: -44.3068 },
  MT: { cidade: 'Cuiabá', lat: -15.601, lon: -56.0974 },
  MS: { cidade: 'Campo Grande', lat: -20.4697, lon: -54.6201 },
  MG: { cidade: 'Belo Horizonte', lat: -19.9167, lon: -43.9345 },
  PA: { cidade: 'Belém', lat: -1.45502, lon: -48.5024 },
  PB: { cidade: 'João Pessoa', lat: -7.11509, lon: -34.8641 },
  PR: { cidade: 'Curitiba', lat: -25.4284, lon: -49.2733 },
  PE: { cidade: 'Recife', lat: -8.04756, lon: -34.877 },
  PI: { cidade: 'Teresina', lat: -5.08921, lon: -42.8016 },
  RJ: { cidade: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 },
  RN: { cidade: 'Natal', lat: -5.79448, lon: -35.211 },
  RS: { cidade: 'Porto Alegre', lat: -30.0346, lon: -51.2177 },
  RO: { cidade: 'Porto Velho', lat: -8.76116, lon: -63.9004 },
  RR: { cidade: 'Boa Vista', lat: 2.82384, lon: -60.6753 },
  SC: { cidade: 'Florianópolis', lat: -27.5954, lon: -48.548 },
  SP: { cidade: 'São Paulo', lat: -23.5505, lon: -46.6333 },
  SE: { cidade: 'Aracaju', lat: -10.9472, lon: -37.0731 },
  TO: { cidade: 'Palmas', lat: -10.1689, lon: -48.3317 },
};

function coordenadasDe(uf) {
  return CAPITAIS_UF[uf] || CAPITAIS_UF.SP;
}

module.exports = { CAPITAIS_UF, coordenadasDe };
