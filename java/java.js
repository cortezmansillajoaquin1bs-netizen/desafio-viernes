
document.getElementById('btn-calcular-calor').addEventListener('click', function() {
    const t0 = parseFloat(document.getElementById('t0').value);
    const ts = parseFloat(document.getElementById('ts').value);
    const k = parseFloat(document.getElementById('k').value);
    const t = parseFloat(document.getElementById('t_time').value);
    if (isNaN(t0) || isNaN(ts) || isNaN(k) || isNaN(t)) {
        alert("Por favor, complete todos los campos con valores numéricos válidos.");
        return;
    }
    const exponente = -k * t;
    const temperaturaFinal = ts + (t0 - ts) * Math.exp(exponente);
    const resultadoRedondeado = Math.round(temperaturaFinal);
    document.getElementById('resultado-calor').innerText = resultadoRedondeado;
});
/**
 * @param {number} num 
 * @returns {number} factorial
 */
function calcularFactorial(num) {
    if (num === 0 || num === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}

function calcularCombinacion(n, r) {
    return calcularFactorial(n) / (calcularFactorial(r) * calcularFactorial(n - r));
}

document.getElementById('btn-calcular-comb').addEventListener('click', function() {
    // Captura estricta por ID
    const n1 = parseInt(document.getElementById('n1').value);
    const r1 = parseInt(document.getElementById('r1').value);
    const n2 = parseInt(document.getElementById('n2').value);
    const r2 = parseInt(document.getElementById('r2').value);


    if (isNaN(n1) || isNaN(r1) || isNaN(n2) || isNaN(r2)) {
        alert("Por favor, ingrese valores válidos en todos los campos.");
        return;
    }
    
    if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
        alert("Los valores no pueden ser negativos.");
        return;
    }

    if (r1 > n1) {
        alert("Error en Grupo 1: El valor de r no puede ser mayor que n.");
        return;
    }

    if (r2 > n2) {
        alert("Error en Grupo 2: El valor de r no puede ser mayor que n.");
        return;
    }


    const combinacionesGrupo1 = calcularCombinacion(n1, r1);
    const combinacionesGrupo2 = calcularCombinacion(n2, r2);
    const combinacionesTotales = combinacionesGrupo1 * combinacionesGrupo2;
    document.getElementById('resultado-combinaciones').innerText = combinacionesTotales.toLocaleString('de-DE');
});