<?php
session_start();

// Definindo credenciais fictícias (em um sistema real, você usaria um banco de dados)
$usuarioCorreto = "admin";
$senhaCorreta = "123456";

// Verificando se o formulário foi enviado
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $usuario = $_POST['usuario'];
  $senha = $_POST['senha'];

  // Se as credenciais estiverem corretas
  if ($usuario === $usuarioCorreto && $senha === $senhaCorreta) {
    // Inicia uma sessão para o usuário logado
    $_SESSION['usuario'] = $usuario;
    header('Location: dashboard.php'); // Redireciona para a página de sucesso
    exit();
  } else {
    $erro = "Usuário ou senha incorretos.";
  }
}
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Login</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="login-container">
    <h2>Login do Administrador</h2>
    <form action="login.php" method="POST">
      <label for="usuario">Usuário</label>
      <input type="text" name="usuario" id="usuario" required>

      <label for="senha">Senha</label>
      <input type="password" name="senha" id="senha" required>

      <button type="submit">Entrar</button>
    </form>

    <?php if (isset($erro)) { echo "<p style='color:red;'>$erro</p>"; } ?>

    <!-- Botão de voltar -->
    <button onclick="window.location.href='index.html'" class="btn-voltar">← Voltar para a Página Inicial</button>
  </div>
</body>
</html>
