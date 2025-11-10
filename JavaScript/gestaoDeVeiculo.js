class Veiculos{
    constructor(marca,modelo,ano,capacidade){
        this.marca = marca;
        this.modelo = modelo;
        this.ano = parseInt(ano);
        this.capacidade = parseInt(4);
    }   
    capacidade_base(){
        console.log(`O veiculo da Marca: ${this.marca}\nmodelo ${this.modelo}\nano ${this.ano}\ntem a capacidade de carregar ${this.capacidade} de pessoas`)
    }
}

//Sub Classe
class carro extends Veiculos{
    constructor(marca,modelo,ano,capacidade){
        this.marca = marca;
        this.modelo = modelo;
        this.ano = parseInt(ano);
        this.capacidade = capacidade;
    }
    capacidade_base(){
        console.log(`O veiculo da Marca: ${this.marca}\nmodelo ${this.modelo}\nano ${this.ano}\ntem a capacidade de carregar ${this.capacidade} de pessoas`)
    }
}
const meuCarro = new Veiculos("Fiat","uno",2001,10)
meuCarro.capacidade_base()