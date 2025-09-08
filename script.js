document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Previne o envio padrão do formulário
    event.preventDefault();

    // Obtém os valores dos campos de usuário e senha
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageElement = document.getElementById('message');

    // Define um usuário e senha de exemplo para validação
    const correctUsername = 'aluno123';
    const correctPassword = 'senha123';

    // Lógica de validação
    if (username === correctUsername && password === correctPassword) {
        messageElement.textContent = 'Login realizado com sucesso! Redirecionando...';
        messageElement.style.color = 'green';
       window.location.href='notas.html';
        
        // Simula um redirecionamento após 2 segundos
        setTimeout(() => {
            alert('Bem-vindo ao portal do aluno!');
            window.location.href = 'dashboard.html'; // Descomente para redirecionar para outra página
        }, 2000);
    } else {
        messageElement.textContent = 'Usuário ou senha incorretos.';
        messageElement.style.color = 'red';
    }
});

