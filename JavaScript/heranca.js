/* * HERANCA
* SUPERCLASS(CLASSE PAI)*/
class Animal{
    constructor(nome){
        this.nome = nome;
    }
    /* Metodos da classe*/
    fazerBarulho(){
        console.log(`${this.nome} faz um barulho`)
    }
}

/* Classe que herda de animal*/ 
class Cachorro extends Animal{
    constructor(nome,raca){
        super(nome);
        this.nome = nome;
        this.raca = raca;
    }    
    /*Metodos Compartilhados*/ 
    fazerBarulho(){
        console.log(`${this.nome}, e sua raça é ${this.raca} e faz um barulho: Au Au`)
    }
    //Novo MEtodo Especifico
    buscar(){
        console.log(`${this.nome} busque a bola`)
    }
    /* Exemplo que como chamar a classe pai*/
    apresentarComBarulhoDoPai(){
        super.fazerBarulho();
    }
}
// Criando um cachorro
const meuCachorro = new Cachorro("Bob","Golden");
meuCachorro.fazerBarulho();
meuCachorro.buscar();
// Classe pai em ação
meuCachorro.apresentarComBarulhoDoPai();
