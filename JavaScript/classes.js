/* Classes */ 
class Pessoa{
    //Construtor da classe
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }
    // Método (funcao) da classe
    apresentar(){
        console.log(`Olá, Meu nome é ${this.nome} e tenho ${this.idade} anos.`)
    }
}
const pessoa1 = new Pessoa("Ana",30);
const pessoa2 = new Pessoa("Bruno",25);
//
console.log("Pessoa 1:");
console.log(pessoa1.nome);
console.log(pessoa1.idade);
console.log("Apresentação da Ana:")
pessoa1.apresentar()



