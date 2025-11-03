let min = 10;
let max = 60;

function numeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log("El numero aleatorio es: "+numeroAleatorio(min, max));