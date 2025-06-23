document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão

    // Aqui você pode depois integrar com um servidor se quiser
    // Por enquanto vamos só mostrar a mensagem de sucesso

    alert('✅ Sua mensagem foi enviada com sucesso! Entraremos em contato em breve.');

    // Limpa os campos do formulário após o envio
    form.reset();
  });
});
