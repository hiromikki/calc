function repetirFrase() {
    const frase = document.getElementById('frase').value;
    const quantidadeTexto = document.getElementById('quantidade').value;

    const quantidade = parseInt(quantidadeTexto);

    const resultadoDiv = document.getElementById('resultado');
    
    resultadoDiv.innerHTML = '';

    if (isNaN(quantidade) || quantidade <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira uma quantidade válida.";
        return;
    }

    let textoRepetido = '';
    for (let i = 0; i < quantidade; i++) {
        textoRepetido += frase + "<br>";
    }

    resultadoDiv.innerHTML = textoRepetido;
}