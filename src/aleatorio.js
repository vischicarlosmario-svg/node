const argumentos = process.argv;
console.log(argumentos);

const args = argumentos.slice(2)

let min = 1;
let max = 100;

if (args.length === 2) {
    const minParse = parseInt(args[0]);
    const maxParse = parseInt(args[1]);
    if (!isNaN(minParse && !isNaN(maxParse) && minParse < maxParse)) {
        min = minParse
        max = maxParse
    } else {
        console.log("rango invalido")
    }
}

const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(aleatorio);