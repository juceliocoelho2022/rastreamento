document.addEventListener("DOMContentLoaded", () => {
    const voltarBtn = document.querySelector(".btn-voltar");
  
    if (voltarBtn) {
      voltarBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "index.html";
      });
    }
  });
  // Suporte.js

// Exemplo de interação simples (caso necessário)
document.querySelector('.btn-voltar').addEventListener('click', function(event) {
  event.preventDefault();
  window.location.href = 'index.html';  // Redireciona para a página inicial
});
  function fecharContato() {
    const bloco = document.getElementById("contactInfo");
    bloco.style.display = "none";
  }

  function toggleDropdown(event) {
    event.stopPropagation();
    const dropdown = event.currentTarget.querySelector('.dropdown-content');
    dropdown.classList.toggle('show');
  }

  // Fechar dropdown se clicar fora
  document.addEventListener('click', function(e) {
    document.querySelectorAll('.dropdown-content').forEach(function(menu) {
      menu.classList.remove('show');
    });
  });