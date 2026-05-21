let textoMenu = ` Sua compra deu R$3.000,00

╔═════════════════════════╗
║          FRETE          ║
╠═════════════════════════╣
║ [ 1 ] N - Norte         ║
║ [ 2 ] NE - Nordeste     ║
║ [ 3 ] SE - Sudeste      ║
║ [ 4 ] S - Sul           ║
╚═════════════════════════╝

➡️ Digite o número da sua região:`;

let escolha = prompt(textoMenu);
escolha = Number(escolha);

switch (escolha) {
  case 1:
    console.log("Entregas para a região Norte têm uma taxa de 20%. O valor a ser pago pelo notebook é de " + 3000 * 1.2);
    alert("Entregas para a região Norte têm uma taxa de 20%. O valor a ser pago pelo notebook é de " + 3000 * 1.2);
    break; 
  case 2:
    console.log("Entregas para a região Nordeste têm uma taxa de 15%. O valor a ser pago pelo notebook é de " + 3000 * 1.15);
    alert("Entregas para a região Nordeste têm uma taxa de 15%. O valor a ser pago pelo notebook é de " + 3000 * 1.15);
    break;
  case 3:
    console.log("Entregas para a região Sudeste têm uma taxa de 10%. O valor a ser pago pelo notebook é de " + 3000 * 1.1);
    alert("Entregas para a região Sudeste têm uma taxa de 10%. O valor a ser pago pelo notebook é de " + 3000 * 1.1);
    break;
  case 4:
    console.log("Entregas para a região Sul têm uma taxa de 8%. O valor a ser pago pelo notebook é de " + 3000 * 1.08);
    alert("Entregas para a região Sul têm uma taxa de 8%. O valor a ser pago pelo notebook é de " + 3000 * 1.08);
    break;
  default:
    console.log("Entrega indisponível para esta região.");
    alert("Entrega indisponível para esta região.");
    break;
}