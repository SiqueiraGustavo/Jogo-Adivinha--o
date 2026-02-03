// Gerando um número aleatório de 1 a 100
let randomNumber = Math.floor(Math.random() * 100) + 1; 
let tentativas = 5;
// Coletando as variáveis
let numero = document.getElementById('numero');
let enviar = document.getElementById('enviar');
let resultado = document.getElementById('resultado');
enviar.addEventListener('click', function(){
    let nmradv = parseInt(numero.value);

    if (isNaN(nmradv)) {
        resultado.innerHTML = 'Insira um número válido!';
        return;
    }
    // Se o usuário ainda tem tentativas
    if (tentativas > 0) {
        if (nmradv === randomNumber) {
            resultado.innerHTML = ' Parabéns!! Você acertou o número!';
        } else {
            tentativas--; // Diminui uma tentativa
            if (tentativas === 0) {
                resultado.innerHTML = 'Você Perdeu! O número era ' + randomNumber;
                enviar.disabled = true;
            } else {
                // Lógica das Dicas
                let dica = nmradv < randomNumber ? 'MAIOR' : 'MENOR';
                resultado.innerHTML = `Errado! O número é ${dica}. Você ainda tem ${tentativas} tentativas.`;
            }
        }
    }
});
