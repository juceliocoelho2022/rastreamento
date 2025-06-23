document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('freteForm').addEventListener('submit', function(event) {
    event.preventDefault();  // Previne o envio padrão do formulário
    
    const origem = document.getElementById('origem').value.trim();
    const destino = document.getElementById('destino').value.trim();
    
    if (!origem || !destino) {
      alert("Por favor, preencha os campos de origem e destino.");
      return;  // Se os campos estiverem vazios, interrompe a execução
    }

    // Carregando o JSON com as tarifas de frete
    fetch('js/frete.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao carregar o arquivo JSON');
        }
        return response.json();
      })
      .then(data => {
        // Filtrando os dados com base na origem e destino
        const resultado = data.filter(item => 
          item.origem.toLowerCase() === origem.toLowerCase() && 
          item.destino.toLowerCase() === destino.toLowerCase()
        );

        // Exibindo o resultado ou mensagem de erro
        const resultadoDiv = document.getElementById('resultadoFrete');
        if (resultado.length > 0) {
          const tarifa = resultado[0].tarifa;
          resultadoDiv.innerHTML = `<p>Tarifa para o envio de ${origem} para ${destino}: R$ ${tarifa}</p>`;
        } else {
          resultadoDiv.innerHTML = `<p>Não há tarifas disponíveis para esta rota.</p>`;
        }
      })
      .catch(error => {
        console.error('Erro ao carregar o JSON:', error);
      });
  });
});
