function calcularDistancia() {
    const x1 = parseFloat(document.getElementById('x1').value);
    const y1 = parseFloat(document.getElementById('y1').value);
    const x2 = parseFloat(document.getElementById('x2').value);
    const y2 = parseFloat(document.getElementById('y2').value);

    const diffX = x2 - x1;
    const diffX_squared = diffX * diffX; 

    const diffY = y2 - y1;
    const diffY_squared = diffY * diffY; 

    const somaDosQuadrados = diffX_squared + diffY_squared;

    const distancia = Math.sqrt(somaDosQuadrados);

    const distanciaFormatada = distancia.toFixed(2);
    
    const resultadoTexto = `A distância entre P1(${x1}, ${y1}) e P2(${x2}, ${y2}) é igual a <b>${distanciaFormatada}</b>.`;

    document.getElementById('resultadoDistancia').innerHTML = resultadoTexto;
}