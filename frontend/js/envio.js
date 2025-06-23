// Função para gerar o código de rastreamento (TBE + 10 números)
function gerarCodigoRastreio() {
  let numeros = '';
  for (let i = 0; i < 10; i++) {
    numeros += Math.floor(Math.random() * 10);
  }
  return 'TBE' + numeros;
}

// Função para exibir o código de rastreio na tela
function exibirCodigoRastreio(codigoRastreio) {
  document.getElementById('codigoRastreioDisplay').textContent = codigoRastreio;
  document.getElementById('codigoRastreio').value = codigoRastreio;
  document.getElementById('codigoRastreioContainer').style.display = 'block';
}

// Função para copiar o código
function copiarCodigo() {
  const codigo = document.getElementById('codigoRastreio').value;
  navigator.clipboard.writeText(codigo)
    .then(() => {
      alert('✅ Código copiado para a área de transferência!');
    })
    .catch(err => {
      console.error('Erro ao copiar:', err);
    });
}

// Função para enviar mensagem pelo WhatsApp
function enviarPeloWhatsApp(telefone, codigoRastreio) {
  const telefoneLimpo = telefone.replace(/\D/g, ''); // Remove caracteres não numéricos
  const mensagem = `Olá! Seu código de rastreio da Track Brasil Express é: ${codigoRastreio}.`;
  const urlWhatsApp = `https://wa.me/${telefoneLimpo}?text=${encodeURIComponent(mensagem)}`;

  // Tente abrir a URL em uma nova janela
  window.open(urlWhatsApp, '_blank'); // Pode tentar _self, mas _blank geralmente funciona melhor
}


// Função para simular envio de e-mail
function enviarEmail(email, codigoRastreio) {
  if (!email) {
    console.error("Nenhum e-mail fornecido para envio.");
    return;
  }

  const assunto = "Seu Código de Rastreamento - Track Brasil Express";
  const corpo = `Olá,\n\nSeu pedido foi processado!\n\nAqui está seu código de rastreio: ${codigoRastreio}\n\nVocê pode acompanhar seu envio pelo nosso site.\n\nObrigado por utilizar a Track Brasil Express!`;

  console.log(`Simulando envio de e-mail para ${email}:\n\nAssunto: ${assunto}\n\nMensagem:\n${corpo}`);
  alert(`📧 Um e-mail com seu código de rastreio foi enviado para: ${email}`);
}

// Função principal chamada ao confirmar envio
function confirmarEnvio() {
  const destinatario = document.getElementById('destinatario').value.trim();
  const cliente = document.getElementById('cliente').value.trim();
  const endereco = document.getElementById('endereco').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const email = document.getElementById('email').value.trim();

  // Verifica se os campos obrigatórios estão preenchidos
  if (!destinatario || !cliente || !endereco || (!telefone && !email)) {
    alert('⚠️ Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  // Gera o código
  const codigoRastreio = gerarCodigoRastreio();

  // Exibe o código na tela
  exibirCodigoRastreio(codigoRastreio);

  // Envia WhatsApp se telefone foi preenchido
  if (telefone) {
    enviarPeloWhatsApp(telefone, codigoRastreio);
  }

  // Envia e-mail se e-mail foi preenchido
  if (email) {
    enviarEmail(email, codigoRastreio);
  }

  // Redireciona para a página de pagamento com o código como parâmetro
  setTimeout(() => {
    window.location.href = `pagamento.html?codigo=${encodeURIComponent(codigoRastreio)}`;
  }, 3000);
}
