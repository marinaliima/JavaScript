let textoMenu = `
╔══════════════════════════════╗
║     MÉTODOS DE PAGAMENTO     ║
╠══════════════════════════════╣
║  [ 1 ] Pix                   ║
║  [ 2 ] Boleto                ║
║  [ 3 ] Cartão                ║
╚══════════════════════════════╝

➡️ Digite o NÚMERO do método de pagamento escolhido:`;

let escolha = prompt(textoMenu);
escolha = Number(escolha);
let valor = prompt("Qual o valor total da compra?");
valor = Number(valor);

switch (escolha) {
  case 1:
    let valorFinal1 = valor > 100 ? valor * 0.85 : valor * 0.95;
    console.log("Você escolheu pagar por Pix e o valor final da compra é R$" + valorFinal1 + ". Transação efetivada com sucesso!");
    alert("Você escolheu pagar por Pix e o valor final da compra é R$" + valorFinal1 + ". Transação efetivada com sucesso!");
    break; 
  case 2:
    let valorFinal2 = valor > 100 ? valor * 0.85 : valor * 0.95;
    console.log("Você escolheu pagar por Boleto e o valor final da compra é R$" + valorFinal2 + ". Pague em até uma semana.");
    alert("Você escolheu pagar por Boleto e o valor final da compra é R$" + valorFinal2 + ". Pague em até uma semana.");
    break;
  case 3:
    let valorFinal3 = valor > 200 ? valor : valor + 8;
    console.log("Você escolheu pagar por Cartão e o valor final da compra é R$" + valorFinal3 + ". Transação efetivada com sucesso!");
    alert("Você escolheu pagar por Cartão e o valor final da compra é R$" + valorFinal3 + ". Transação efetivada com sucesso!");
    break;
  default:
    console.log("Opção inválida.");
    alert("Opção inválida.");
    break;
}