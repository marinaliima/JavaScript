let bateria = Number(prompt("Qual é a porcentagem da bateria do drone?"));
let status = bateria >= 50 ? "Pronto para voar." : "Bateria insuficiente.";

console.log("Status do drone: " + status);
alert("Status do drone: " + status);