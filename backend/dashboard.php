<?php
session_start();

// Verificando se o usuário está logado
if (!isset($_SESSION['usuario'])) {
  header('Location: login.php'); // Redireciona para o login se não estiver logado
  exit();
}

// Obtendo o nome do usuário logado
$usuarioLogado = $_SESSION['usuario'];
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Painel de Administração</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="dashboard-container">
    <h2>Painel de Administração</h2>
    <p>Bem-vindo, <strong><?php echo htmlspecialchars($usuarioLogado); ?></strong>!</p>
    <p>Você está logado e pode acessar o painel de administração.</p>

    <!-- Botão para logout -->
    <a href="logout.php" class="btn-logout">Sair</a>
  </div>
</body>
</html>
