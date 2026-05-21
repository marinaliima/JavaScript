let temperatura = Number(prompt("Qual é a temperatura atual em °C?"));

let alerta = temperatura > 45 ? "PERIGO: Superaquecimento crítico!" : temperatura > 30 ? "Atenção: Aquecimento detectado." :  "Motores Estáveis";

console.log(alerta);
alert(alerta);