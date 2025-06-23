// Função para adicionar um cliente
function adicionarCliente(nome, email, celular, cidade) {
    const clientes = obterClientes(); // Obtém a lista de clientes existentes
    const novoCliente = { nome, email, celular, cidade };
    clientes.push(novoCliente); // Adiciona o novo cliente à lista
    localStorage.setItem('clientes', JSON.stringify(clientes)); // Salva no localStorage
    exibirClientes(); // Atualiza a tabela de clientes
}

// Função para obter a lista de clientes do localStorage
function obterClientes() {
    const clientes = localStorage.getItem('clientes');
    return clientes ? JSON.parse(clientes) : []; // Retorna a lista ou um array vazio se não houver dados
}

// Função para exibir a lista de clientes na tabela
function exibirClientes() {
    const clientes = obterClientes();
    const tabelaClientes = document.getElementById('clientesTabela');
    tabelaClientes.innerHTML = ''; // Limpa a tabela

    // Preenche a tabela com os clientes armazenados no localStorage
    clientes.forEach((cliente, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${cliente.nome}</td>
            <td>${cliente.email}</td>
            <td>${cliente.celular}</td>
            <td>${cliente.cidade}</td>
            <td>
                <button type="button" class="button green" onclick="editarCliente(${index})">Editar</button>
                <button type="button" class="button red" onclick="excluirCliente(${index})">Excluir</button>
            </td>
        `;
        tabelaClientes.appendChild(row);
    });
}

// Função para editar um cliente
function editarCliente(index) {
    const clientes = obterClientes();
    const cliente = clientes[index];

    // Preenche os campos do formulário com os dados do cliente
    document.getElementById('nomeCliente').value = cliente.nome;
    document.getElementById('emailCliente').value = cliente.email;
    document.getElementById('celularCliente').value = cliente.celular;
    document.getElementById('cidadeCliente').value = cliente.cidade;

    // Modifica o botão para "Atualizar"
    const formCadastro = document.getElementById('formCadastro');
    formCadastro.onsubmit = function(e) {
        e.preventDefault();
        
        // Atualiza o cliente
        cliente.nome = document.getElementById('nomeCliente').value;
        cliente.email = document.getElementById('emailCliente').value;
        cliente.celular = document.getElementById('celularCliente').value;
        cliente.cidade = document.getElementById('cidadeCliente').value;

        // Salva as mudanças no localStorage
        clientes[index] = cliente;
        localStorage.setItem('clientes', JSON.stringify(clientes));

        // Limpa os campos e exibe a tabela atualizada
        formCadastro.reset();
        exibirClientes();
        document.getElementById('modal').style.display = 'none';
    };

    document.getElementById('modal').style.display = 'block'; // Abre o modal
}

// Função para excluir um cliente
function excluirCliente(index) {
    const clientes = obterClientes();
    clientes.splice(index, 1); // Remove o cliente da lista

    // Atualiza o localStorage
    localStorage.setItem('clientes', JSON.stringify(clientes));

    // Atualiza a tabela de clientes
    exibirClientes();
}

// Exibe os clientes quando a página for carregada
window.onload = exibirClientes;

// Captura o formulário de cadastro
const formCadastro = document.getElementById('formCadastro');
formCadastro.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o envio do formulário

    // Coleta os dados do cliente
    const nome = document.getElementById('nomeCliente').value;
    const email = document.getElementById('emailCliente').value;
    const celular = document.getElementById('celularCliente').value;
    const cidade = document.getElementById('cidadeCliente').value;

    // Adiciona o novo cliente ao localStorage e exibe a tabela atualizada
    adicionarCliente(nome, email, celular, cidade);

    // Limpa os campos do formulário
    formCadastro.reset();
    document.getElementById('modal').style.display = 'none'; // Fecha o modal após salvar
});

// Fecha o modal ao clicar no botão cancelar
document.getElementById('cancelarCadastro').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Abre o modal ao clicar no botão "Cadastrar Cliente"
document.getElementById('cadastrarCliente').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'block';
});

// Fecha o modal ao clicar no 'X' (fechar modal)
document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});
document.getElementById('cadastrarCliente').addEventListener('click', function() {
    document.getElementById('modal').style.display = 'block';
});

document.getElementById('modalClose').addEventListener('click', function() {
    document.getElementById('modal').style.display = 'none';
});

document.getElementById('cancelarCadastro').addEventListener('click', function() {
    document.getElementById('modal').style.display = 'none';
});

document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nomeCliente').value;
    const email = document.getElementById('emailCliente').value;
    const celular = document.getElementById('celularCliente').value;
    const cidade = document.getElementById('cidadeCliente').value;

    const novaLinha = document.createElement('tr');
    novaLinha.innerHTML = `
        <td>${nome}</td>
        <td>${email}</td>
        <td>${celular}</td>
        <td>${cidade}</td>
        <td><button class="button green">Editar</button> <button class="button red">Excluir</button></td>
    `;

    document.getElementById('clientesTabela').appendChild(novaLinha);

    // Limpa os campos do formulário
    document.getElementById('formCadastro').reset();
    document.getElementById('modal').style.display = 'none';
});
