/**
 * Verifica se a resposta selecionada pelo usuário está correta
 * @param {string} selectedAnswer - O nome do país que o usuário clicou
 */
function checkAnswer(selectedAnswer) {
    // Seleciona o elemento de texto onde a mensagem será exibida
    const resultMessage = document.getElementById('result-message');
   
    // Define a resposta correta da nossa pergunta
    const correctAnswer = 'Rússia';

    // Verifica a resposta e atualiza o estilo e o texto dinamicamente
    if (selectedAnswer === correctAnswer) {
        resultMessage.textContent = "✓ Correto! A Rússia é o maior país do mundo, cobrindo mais de 17 milhões de km² e cruzando 11 fusos horários.";
        resultMessage.style.color = "#2e7d32"; // Cor verde para acerto
    } else {
        resultMessage.textContent = `✗ Incorreto. ${selectedAnswer} não é a resposta certa. Dica: Ele se estende por dois continentes (Europa e Ásia). Tente novamente!`;
        resultMessage.style.color = "#c62828"; // Cor vermelha para erro
    }
}