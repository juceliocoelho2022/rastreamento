// Selecionando todos os cartões de serviço
const cards = document.querySelectorAll('.card');

// Função para abrir a descrição do serviço ao clicar no cartão
cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
  });
});
