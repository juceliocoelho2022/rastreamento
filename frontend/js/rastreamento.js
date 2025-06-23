function rastrear() {
  const codigo = document.getElementById("codigo").value.trim();
  const status = document.getElementById("status-entrega");
  const endereco = document.getElementById("endereco");
  
  if (!codigo) {
    alert("Digite um código de rastreamento.");
    return;
  }

  document.getElementById("loading").style.display = "block";
  document.getElementById("resultado").style.display = "none";
  
    // Simulação do rastreamento (substitua por lógica real de API ou consulta)
    setTimeout(() => {
      document.getElementById("loading").style.display = "none";
      document.getElementById("resultado").style.display = "block";
      
      status.textContent = "Status: Em trânsito - previsão de entrega em 2 dias úteis.";
      endereco.textContent = "Endereço: Rua da Transportadora, 123, Bairro Fictício, Cidade Exemplo - SP, Brasil.";
    }, 2000); // Simulação de 2 segundos
  }
  function rastrear() {
    const codigo = document.getElementById("codigo").value.trim();
    const status = document.getElementById("status-entrega");
    status.textContent = "";

    if (!codigo) {
      status.textContent = "Por favor, digite o código da encomenda.";
      status.style.color = "red";
      return;
    }

    status.textContent = "Status: Encomenda em trânsito - previsão de entrega em 2 dias úteis.";
    status.style.color = "green";

    document.getElementById("codigo").value = "";

    // Limpa a mensagem após 5 segundos
    setTimeout(() => {
      limparStatus();
    }, 5000);
  }

  function limparStatus() {
    document.getElementById("status-entrega").textContent = "";
  }
  function gerarCodigoRastreio() {
    let numeros = '';
    for (let i = 0; i < 10; i++) {
      numeros += Math.floor(Math.random() * 10);
    }
    return 'TBE' + numeros;
  }
  // Captura o código de rastreamento da URL
const urlParams = new URLSearchParams(window.location.search);
const codigoRastreio = urlParams.get('codigo');

// Exibe o código de rastreamento na página
const codigoRastreioDisplay = document.getElementById("codigoRastreioDisplay");
codigoRastreioDisplay.textContent = `Código de Rastreamento: ${codigoRastreio}`;
// Função para gerar o código de rastreamento
function gerarCodigoRastreio() {
    const codigoRastreio = 'TBE' + Math.floor(Math.random() * 1000000000); // Geração simples do código
    document.getElementById("codigoDisplay").textContent = `Código de Rastreio Gerado: ${codigoRastreio}`;
    document.getElementById("codigoRastreio").value = codigoRastreio; // Preenche o campo de input com o código gerado
}

// Função para copiar o código de rastreamento para o campo de input
function copiarCodigo() {
    const codigo = document.getElementById("codigoRastreio");
    codigo.select();
    codigo.setSelectionRange(0, 99999); // Para dispositivos móveis
    document.execCommand("copy"); // Copia o texto para a área de transferência

    alert("Código de Rastreamento copiado para o campo!");
}
// Função para rastrear a encomenda
function rastrear() {
  const codigo = document.getElementById("codigo").value;

  // Exibir o loading enquanto busca os dados
  document.getElementById("loading").style.display = "block";
  document.getElementById("resultado").style.display = "none";

  // Simulando o processo de rastreamento
  setTimeout(() => {
    // Exemplo de resultado de rastreamento
    const resultado = {
      status: "Em trânsito",
      endereco: "Rua ABC, 123, São Paulo, SP",
      coordenadas: [-23.5505, -46.6333], // Coordenadas de São Paulo
      notificacoes: [
        "Encomenda registrada no centro de distribuição.",
        "Encomenda saiu para entrega."
      ]
    };

    // Exibindo o mapa interativo com Leaflet
    const map = L.map('map').setView(resultado.coordenadas, 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker(resultado.coordenadas).addTo(map)
      .bindPopup("Encomenda: " + codigo)
      .openPopup();

    // Exibindo o status da entrega
    document.getElementById("status-entrega").innerText = resultado.status;
    document.getElementById("endereco").innerText = "Endereço: " + resultado.endereco;

    // Exibindo as notificações de status
    const notificacoesDiv = document.getElementById("notificacoes");
    notificacoesDiv.innerHTML = "<h3>Notificações:</h3>";
    resultado.notificacoes.forEach((notificacao) => {
      const p = document.createElement("p");
      p.innerText = notificacao;
      notificacoesDiv.appendChild(p);
    });

    // Ocultar loading e mostrar o resultado
    document.getElementById("loading").style.display = "none";
    document.getElementById("resultado").style.display = "block";
  }, 2000); // Simulação de 2 segundos para simular o rastreamento
}
// Quando clicar em "Rastrear"
function rastrear() {
  const codigo = document.getElementById('codigo').value.trim();
  
  if (!codigo) {
    alert('Digite um código de rastreamento.');
    return;
  }

  document.getElementById('loading').style.display = 'block';
  document.getElementById('resultado').style.display = 'none';

  // Aqui você associaria o código de rastreio a um endereço
  // (Pode ser buscar em um banco de dados ou aqui simulado)
  const enderecoSimulado = "Avenida Paulista, São Paulo, SP"; // Exemplo fixo para teste

  buscarCoordenadas(enderecoSimulado);
}

// Função para buscar a latitude e longitude a partir de um endereço
function buscarCoordenadas(endereco) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(endereco)}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        const latitude = data[0].lat;
        const longitude = data[0].lon;

        mostrarMapa(latitude, longitude, endereco);
      } else {
        alert('Endereço não encontrado.');
      }
    })
    .catch(error => {
      console.error('Erro ao buscar coordenadas:', error);
      alert('Erro ao localizar o endereço.');
    });
}

// Função para mostrar o mapa com o marcador
function mostrarMapa(lat, lon, endereco) {
  document.getElementById('loading').style.display = 'none';
  document.getElementById('resultado').style.display = 'block';

  const mapa = L.map('map').setView([lat, lon], 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(mapa);

  L.marker([lat, lon]).addTo(mapa)
    .bindPopup(`<b>Endereço Atual:</b><br>${endereco}`)
    .openPopup();

  document.getElementById('endereco').textContent = `Endereço: ${endereco}`;
}
// Inicializar o mapa
let map = L.map('map').setView([-23.5505, -46.6333], 13); // São Paulo - SP como exemplo inicial

// Usar camada de mapa padrão (pode mudar para estilo futurista depois!)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Ícone do caminhãozinho
const caminhãoIcon = L.icon({
  iconUrl: 'img/caminhao.png', // você precisa colocar uma imagem tipo um caminhãozinho
  iconSize: [50, 50],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50],
});

// Adiciona o caminhão no mapa
let marker = L.marker([-23.5505, -46.6333], { icon: caminhãoIcon }).addTo(map);

// Simulação de pontos de rota
const rota = [
  [-23.5505, -46.6333],
  [-23.5510, -46.6400],
  [-23.5520, -46.6450],
  [-23.5530, -46.6500],
  [-23.5540, -46.6550]
];

let passo = 0;

// Função para atualizar posição do caminhão
function moverCaminhao() {
  if (passo < rota.length) {
    marker.setLatLng(rota[passo]);
    passo++;

    atualizarStatus(passo);
  } else {
    clearInterval(movimento);
  }
}

// Atualizar status de entrega
function atualizarStatus(passo) {
  const statusEntrega = document.getElementById('status-entrega');
  const endereco = document.getElementById('endereco');
  const notificacoes = document.getElementById('notificacoes');

  if (passo === 1) {
    statusEntrega.textContent = "🚚 Em Transporte para o destino...";
    notificacoes.innerHTML += "<p>📦 Pedido saiu do centro de distribuição.</p>";
  } else if (passo === rota.length) {
    statusEntrega.textContent = "✅ Entrega Realizada com Sucesso!";
    notificacoes.innerHTML += "<p>🎉 Entregue ao destinatário.</p>";
  }

  endereco.textContent = "Endereço Atual: Aproximadamente posição " + passo;
}

// Começar movimento automático
const movimento = setInterval(moverCaminhao, 3000);

// Função para gerar PDF
function gerarPDF() {
  const element = document.getElementById('resultado');
  
  // Adicionar mensagem sobre a transportadora e rua fictícia
  const mensagemAdicional = `
    <br><br>
    <b>Informações sobre a Transportadora:</b><br>
    A Track Brasil Express é uma transportadora confiável, especializada em entregas rápidas e seguras para todo o Brasil. Garantimos que seu pacote chegue no prazo e com a qualidade que você merece.<br><br>
    
    <b>Rua Fictícia para Exemplo:</b><br>
    Rua da Transportadora, 123, Bairro Fictício, Cidade Exemplo - SP, Brasil.
  `;

  // Adicionar a mensagem ao conteúdo do elemento antes de gerar o PDF
  const resultadoHTML = element.innerHTML + mensagemAdicional;

  // Gerar o PDF
  html2pdf().from(resultadoHTML).set({
    margin: 1,
    filename: 'rastreamento_track_brasil_express.pdf',
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait' }
  }).save();
}
