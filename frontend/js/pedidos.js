// Função para processar o formulário de rastreamento
document.getElementById("trackingForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Previne o envio do formulário

    // Obtém o número de rastreamento
    const trackingNumber = document.getElementById("trackingNumber").value;

    // Verifica se o número de rastreamento foi inserido
    if (trackingNumber.trim() === "") {
        alert("Por favor, insira um número de rastreamento válido.");
        return;
    }

    // Simula uma consulta de rastreamento (normalmente você faria uma requisição AJAX aqui)
    setTimeout(function () {
        // Exibe a mensagem de sucesso
        document.getElementById("responseMessage").style.display = "block";

        // Simula atualização da linha do tempo do rastreamento
        const timelineSteps = document.querySelectorAll(".timeline-step");
        timelineSteps.forEach(function (step, index) {
            if (index < 3) {
                step.classList.add("ativo"); // Marca os primeiros passos como ativos
            }
        });
    }, 1000); // Simula um delay de 1 segundo
});
// Função para pegar parâmetros da URL
function getParametroUrl(nome) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nome);
  }
  
  // Quando a página carregar
  document.addEventListener('DOMContentLoaded', () => {
    const codigo = getParametroUrl('codigo');
    const codigoRastreioElemento = document.getElementById('codigoRastreio');
  
    if (codigo) {
      codigoRastreioElemento.textContent = codigo;
    } else {
      codigoRastreioElemento.textContent = 'Código não encontrado!';
    }
  });
  
  function copiarCodigo() {
    const codigo = document.getElementById('codigoRastreio').textContent;
    navigator.clipboard.writeText(codigo)
      .then(() => {
        alert('✅ Código copiado para a área de transferência!');
      })
      .catch(err => {
        console.error('Erro ao copiar:', err);
      });
  }
  // JavaScript para manipulação do formulário e exibição da mensagem
document.getElementById('trackingForm').addEventListener('submit', function (event) {
  event.preventDefault();
  
  const trackingNumber = document.getElementById('trackingNumber').value;
  if (trackingNumber) {
      document.getElementById('responseMessage').style.display = 'block';
  }
});
