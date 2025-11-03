let minimo = 1;
let maximo = 6;

function numAleatorio(minimo, maximo){
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

let dado1 = numAleatorio(minimo, maximo);
let dado2 = numAleatorio(minimo, maximo);

console.log("dado 1: " + dado1 + " | dado 2: " + dado2);
console.log("La suma es: " + (dado1+dado2));