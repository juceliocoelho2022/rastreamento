document.addEventListener('DOMContentLoaded', function () {
  const anoAtual = new Date().getFullYear();
  const filtroAno = document.getElementById('filtroAno');

  // Preencher o filtro de ano com opções dinâmicas
  for (let i = anoAtual; i >= 2010; i--) {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = i;
      filtroAno.appendChild(option);
  }

  let chartInstance;

  // Função para atualizar o gráfico
  function atualizarGrafico(dados) {
      const ctx = document.getElementById('graficoFretes').getContext('2d');

      if (chartInstance) {
          chartInstance.destroy();
      }

      chartInstance = new Chart(ctx, {
          type: 'line',
          data: {
              labels: dados.meses,
              datasets: [{
                  label: 'Valor do Frete',
                  data: dados.valores,
                  borderColor: '#1D4ED8',
                  backgroundColor: 'rgba(29, 78, 216, 0.2)',
                  fill: true,
                  tension: 0.4,
              }],
          },
          options: {
              responsive: true,
              scales: {
                  y: { beginAtZero: true },
              },
          },
      });
  }

  // Função para atualizar a tabela
  function atualizarTabela(dados) {
      const tabela = document.getElementById('tabelaFretes');
      tabela.innerHTML = '';

      dados.forEach(item => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
              <td class="py-3 px-6">${item.codigo}</td>
              <td class="py-3 px-6">${item.origem}</td>
              <td class="py-3 px-6">${item.destino}</td>
              <td class="py-3 px-6">${item.dataSaida}</td>
              <td class="py-3 px-6">${item.dataEntrega}</td>
              <td class="py-3 px-6">${item.valor}</td>
          `;
          tabela.appendChild(tr);
      });
  }

  // Função para buscar dados com filtros
  function buscarDados(mes, ano, origem, destino) {
      // Dados simulados
      const todosDados = [
          { codigo: '001', origem: 'São Paulo', destino: 'Rio de Janeiro', dataSaida: '2023-01-01', dataEntrega: '2023-01-02', valor: 200 },
          { codigo: '002', origem: 'Rio de Janeiro', destino: 'Belo Horizonte', dataSaida: '2023-02-15', dataEntrega: '2023-02-16', valor: 250 },
          { codigo: '003', origem: 'Belo Horizonte', destino: 'São Paulo', dataSaida: '2023-03-10', dataEntrega: '2023-03-12', valor: 300 },
      ];

      const dadosFiltrados = todosDados.filter(item => {
          const data = new Date(item.dataSaida);
          const dataMes = String(data.getMonth() + 1).padStart(2, '0');
          const dataAno = data.getFullYear().toString();
          return (!mes || dataMes === mes) &&
                 (!ano || dataAno === ano) &&
                 (!origem || item.origem === origem) &&
                 (!destino || item.destino === destino);
      });

      const meses = [];
      const valores = [];

      dadosFiltrados.forEach(item => {
          const mesLabel = new Date(item.dataSaida).toLocaleString('pt-BR', { month: 'long' });
          if (!meses.includes(mesLabel)) {
              meses.push(mesLabel);
              valores.push(item.valor);
          } else {
              const index = meses.indexOf(mesLabel);
              valores[index] += item.valor;
          }
      });

      return {
          grafico: { meses, valores },
          tabela: dadosFiltrados.map(item => ({
              ...item,
              valor: `R$ ${item.valor.toFixed(2).replace('.', ',')}`,
          })),
      };
  }

  // Evento de clique do botão pesquisar
  const btnPesquisar = document.getElementById('btnPesquisar');
  btnPesquisar.addEventListener('click', function () {
      const mes = document.getElementById('filtroMes').value;
      const ano = document.getElementById('filtroAno').value;
      const origem = document.getElementById('filtroOrigem').value;
      const destino = document.getElementById('filtroDestino').value;

      if (!mes || !ano) {
          alert('Por favor, selecione o mês e o ano.');
          return;
      }

      const dados = buscarDados(mes, ano, origem, destino);
      atualizarGrafico(dados.grafico);
      atualizarTabela(dados.tabela);
  });

  // Funções para agrupar entregas por mês/ano e desenhar gráfico
  function agruparEntregasPorMesAno(dados) {
      const hoje = new Date();
      const estatisticas = {};

      dados.forEach(frete => {
          const dataSaida = new Date(frete.saida);
          const dataEntrega = new Date(frete.entrega);
          const key = `${dataSaida.getFullYear()}-${String(dataSaida.getMonth() + 1).padStart(2, '0')}`;

          if (!estatisticas[key]) {
              estatisticas[key] = { emDia: 0, atrasadas: 0, emPercurso: 0 };
          }

          if (hoje < dataEntrega) {
              estatisticas[key].emPercurso++;
          } else {
              const tempoReal = new Date(frete.entrega);
              if (tempoReal <= dataEntrega) {
                  estatisticas[key].emDia++;
              } else {
                  estatisticas[key].atrasadas++;
              }
          }
      });

      return estatisticas;
  }

  function desenharGrafico(estatisticas) {
      const ctx = document.getElementById('graficoFretes').getContext('2d');
      const labels = Object.keys(estatisticas);
      const emDia = labels.map(key => estatisticas[key].emDia);
      const atrasadas = labels.map(key => estatisticas[key].atrasadas);
      const emPercurso = labels.map(key => estatisticas[key].emPercurso);

      new Chart(ctx, {
          type: 'bar',
          data: {
              labels,
              datasets: [
                  {
                      label: 'Entregas em Dia',
                      data: emDia,
                      backgroundColor: 'rgb(34,197,94)',
                  },
                  {
                      label: 'Entregas Atrasadas',
                      data: atrasadas,
                      backgroundColor: 'rgb(239,68,68)',
                  },
                  {
                      label: 'Em Percurso',
                      data: emPercurso,
                      backgroundColor: 'rgb(59,130,246)',
                  }
              ]
          },
          options: {
              responsive: true,
              plugins: {
                  legend: { position: 'top' },
                  title: { display: true, text: 'Resumo de Entregas por Mês/Ano' }
              }
          }
      });
  }

  // Carregar e processar os dados
  fetch('js/frete.json')
      .then(res => res.json())
      .then(dados => {
          preencherTabela(dados);  // Preencher a tabela com os dados carregados
          const estatisticas = agruparEntregasPorMesAno(dados);
          desenharGrafico(estatisticas);  // Desenhar gráfico com as estatísticas
      });
});

// Função para preencher a tabela com os dados filtrados
function preencherTabela(dados) {
  const filtroMes = document.getElementById('filtroMes').value;
  const filtroAno = document.getElementById('filtroAno').value;
  const filtroOrigem = document.getElementById('filtroOrigem').value.toLowerCase();
  const filtroDestino = document.getElementById('filtroDestino').value.toLowerCase();

  const dadosFiltrados = dados.filter(frete => {
      const dataSaida = new Date(frete.saida);
      const mes = String(dataSaida.getMonth() + 1).padStart(2, '0');
      const ano = dataSaida.getFullYear();

      const correspondeMes = filtroMes ? mes === filtroMes : true;
      const correspondeAno = filtroAno ? ano === filtroAno : true;
      const correspondeOrigem = filtroOrigem ? frete.origem.toLowerCase().includes(filtroOrigem) : true;
      const correspondeDestino = filtroDestino ? frete.destino.toLowerCase().includes(filtroDestino) : true;

      return correspondeMes && correspondeAno && correspondeOrigem && correspondeDestino;
  });

  const tabelaFretes = document.getElementById('tabelaFretes');
  tabelaFretes.innerHTML = ''; // Limpa a tabela

  dadosFiltrados.forEach(frete => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
          <td class="py-3 px-6">${frete.codigo}</td>
          <td class="py-3 px-6">${frete.origem}</td>
          <td class="py-3 px-6">${frete.destino}</td>
          <td class="py-3 px-6">${frete.saida}</td>
          <td class="py-3 px-6">${frete.entrega}</td>
          <td class="py-3 px-6">${frete.valor}</td>
      `;
      tabelaFretes.appendChild(tr);
  });
}
