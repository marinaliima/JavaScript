let valor = Number(prompt("Qual foi o valor da compra?"));
let clientePremium = prompt("Você é cliente Premium? (Sim/Não)");

let valorFinal = clientePremium === "Sim" ? valor * 0.8 : valor;

console.log("O valor final da compra é: " + valorFinal);
alert("O valor final da compra é: " + valorFinal);