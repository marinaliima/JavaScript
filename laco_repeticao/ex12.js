const idades = [-2, -1, 18];
let indice = 0;
let idade = idades[indice];

while (idade < 0) {
    console.log("Idade inválida!");
    indice++;
    idade = idades[indice];
}

console.log("Idade cadastrada com sucesso!");
