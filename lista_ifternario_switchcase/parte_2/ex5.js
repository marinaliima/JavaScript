let textoMenu = `
╔════════════════════════════════╗
║         CÓDIGOS DE ERRO        ║
╠════════════════════════════════╣
║  100 / 201 / 301 / 404 / 500   ║
╚════════════════════════════════╝

➡️ Digite o NÚMERO do erro:`;

let escolha = prompt(textoMenu);
escolha = Number(escolha);

switch (escolha) {
  case 100:
    console.log("Conexão Estabelecida");
    alert("Conexão Estabelecida");
    break; 
  case 201:
    console.log("Falha no Login");
    alert("Falha no Login");
    break;
  case 301:
    console.log("Servidor Lotado");
    alert("Servidor Lotado");
    break;
  case 404:
    console.log("Sala Não Encontrada");
    alert("Sala Não Encontrada");
    break;
  case 500:
    console.log("Erro Fatal do Sistema");
    alert("Erro Fatal do Sistema");
  default:
    console.log("Código Desconhecido.");
    alert("Código Desconhecido.");
    break;
}