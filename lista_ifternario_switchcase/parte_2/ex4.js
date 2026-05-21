let textoMenu = `
╔══════════════════════════════╗
║     MENU DA HAMBURGUERIA     ║
╠══════════════════════════════╣
║  [ 1 ] 🍔 X-Burger           ║
║  [ 2 ] 🥗 X-Salada           ║
║  [ 3 ] 🌭 Hot Dog            ║
║  [ 4 ] 🍟 Batata Frita       ║
╚══════════════════════════════╝

➡️ Digite o NÚMERO do lanche escolhido:`;

let escolha = prompt(textoMenu);
escolha = Number(escolha);

switch (escolha) {
  case 1:
    console.log("Você escolheu o X-Burger!");
    alert("Você escolheu o X-Burger!");
    break; 
  case 2:
    console.log("Você escolheu o X-Salada!");
    alert("Você escolheu o X-Salada!");
    break;
  case 3:
    console.log("Você escolheu o Hot Dog!");
    alert("Você escolheu o Hot Dog!");
    break;
  case 4:
    console.log("Você escolheu a Batata Frita");
    alert("Você escolheu a Batata Frita");
    break;
  default:
    console.log("Código inválido. Pedido não encontrado.");
    alert("Código inválido. Pedido não encontrado.");
    break;
}