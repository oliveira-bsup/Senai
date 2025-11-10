const carro = {
    modelo: "corolla",
    marca: "toyota",
    ano: 2025,
    cor: "preto",
}
console.log(carro)
console.log("\n")

const carroJson = JSON.stringify(carro, null,2);
console.log(carroJson) 

console.log("\n")



const carroObjeto = JSON.parse(carroJson);
console.log(carroObjeto) 












/*
console.log(carro.modelo,carro.ano)

carro.cor = 'prata'
console.log(carro.cor,carro.ano)
*/