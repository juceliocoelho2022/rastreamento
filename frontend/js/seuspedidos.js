document.addEventListener("DOMContentLoaded", () => {
    const pedidos = [
        {
            id: "D01-9946880-8544254",
            data: "2025-01-26",
            total: "R$ 0,00",
            produto: "XCTV PLAYER",
            tipo: "Android",
            status: "Enviado"
        },
        {
            id: "D02-1234567-1234567",
            data: "2025-02-10",
            total: "R$ 199,99",
            produto: "Smart Watch X9",
            tipo: "Wearable",
            status: "Cancelado"
        },
        {
            id: "D03-8888888-1111111",
            data: "2025-03-05",
            total: "R$ 349,90",
            produto: "Echo Dot",
            tipo: "Casa Inteligente",
            status: "Pendente"
        }
    ];

    const container = document.querySelector(".pedidos");
    const inputBusca = document.getElementById("buscaPedidos");

    function renderPedidos(lista) {
        // Remove todos os elementos de pedidos existentes, exceto os filtros e título
        document.querySelectorAll(".pedido-dinamico").forEach(el => el.remove());

        lista.forEach(pedido => {
            const div = document.createElement("div");
            div.className = "pedido pedido-dinamico";
            div.innerHTML = `
                <h2>Pedido: ${pedido.id}</h2>
                <p><strong>Data:</strong> ${pedido.data}</p>
                <p><strong>Total:</strong> ${pedido.total}</p>
                <p><strong>Produto:</strong> ${pedido.produto} (${pedido.tipo})</p>
                <p><strong>Status:</strong> ${pedido.status}</p>
                <div class="buttons">
                    <button class="btn" onclick="alert('Detalhes de ${pedido.id}')">Exibir detalhes</button>
                    <button class="btn" onclick="alert('Recibo de ${pedido.id}')">Exibir recibo</button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Exibir todos os pedidos
    document.querySelector(".pesquisa-pedidos button:first-of-type").addEventListener("click", () => {
        renderPedidos(pedidos);
    });

    // Buscar pedidos
    document.querySelector(".pesquisa-pedidos button:last-of-type").addEventListener("click", () => {
        const termo = inputBusca.value.trim().toLowerCase();
        const filtrados = pedidos.filter(p => 
            p.produto.toLowerCase().includes(termo) || 
            p.id.toLowerCase().includes(termo)
        );
        renderPedidos(filtrados);
    });

    // Filtros
    document.querySelectorAll(".filtro-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            let criterio = btn.textContent.trim();
            let status = "";
            if (criterio === "Compre Novamente") {
                alert("Funcionalidade de recompra futura.");
                return;
            }
            if (criterio === "Ainda não enviado") status = "Pendente";
            if (criterio === "Pedidos cancelados") status = "Cancelado";
            const filtrados = pedidos.filter(p => p.status === status);
            renderPedidos(filtrados);
        });
    });

    // Voltar para página inicial
    document.getElementById("voltarBtn").addEventListener("click", () => {
        window.location.href = "index.html";
    });

    // Inicialização
    renderPedidos(pedidos); // Carrega todos ao abrir
});
// Selecionando os elementos do DOM
const buscarBtn = document.querySelector('.pesquisa-pedidos .btn:nth-child(2)');
const buscaPedidosInput = document.getElementById('buscaPedidos');
const filtroBtns = document.querySelectorAll('.filtro-btn');
const detalhesBtns = document.querySelectorAll('.pedido .btn');
const voltarBtn = document.getElementById('voltarBtn');
const produtoAvaliarBtn = document.querySelector('.produto .btn:nth-child(1)');
const produtoArquivarBtn = document.querySelector('.produto .btn:nth-child(2)');

// Função para simular a busca de pedidos
buscarBtn.addEventListener('click', () => {
    const query = buscaPedidosInput.value.trim();
    if (query) {
        alert(`Buscando por pedidos com o termo: ${query}`);
    } else {
        alert('Por favor, insira um termo de busca.');
    }
});

// Função para alternar os filtros
filtroBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const filtro = btn.textContent;
        alert(`Aplicando filtro: ${filtro}`);
        // Aqui você pode adicionar a lógica de filtragem real
    });
});

// Funções para exibir detalhes e recibo do pedido
detalhesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const action = btn.textContent.toLowerCase();
        alert(`Exibindo ${action} do pedido.`);
        // Aqui você pode implementar a lógica de exibição dos detalhes ou recibo real
    });
});

// Função para voltar à página inicial
voltarBtn.addEventListener('click', () => {
    window.location.href = 'index.html'; // Altere para o URL da sua página inicial
});

// Funções para avaliar e arquivar o pedido do produto
produtoAvaliarBtn.addEventListener('click', () => {
    alert('Abrindo formulário de avaliação do produto...');
    // Aqui você pode abrir um modal ou redirecionar para a página de avaliação
});

produtoArquivarBtn.addEventListener('click', () => {
    alert('Pedido arquivado com sucesso!');
    // Aqui você pode adicionar a lógica para arquivar o pedido
});
