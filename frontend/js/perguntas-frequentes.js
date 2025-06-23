document.addEventListener('DOMContentLoaded', function() {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach(question => {
    question.addEventListener('click', function() {
      const answer = this.nextElementSibling;

      // Fecha outras respostas abertas
      document.querySelectorAll('.faq-answer').forEach(otherAnswer => {
        if (otherAnswer !== answer) {
          otherAnswer.style.maxHeight = null;
          otherAnswer.parentElement.classList.remove('active');
        }
      });

      // Abre ou fecha a resposta clicada
      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
        this.parentElement.classList.remove('active');
      } else {
        answer.style.maxHeight = "500px"; // Valor fixo que acomoda textos maiores
        this.parentElement.classList.add('active');
      }
    });
  });
});
