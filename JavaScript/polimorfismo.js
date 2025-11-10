class Animal{ /** classe pai */
    constructor(nome){
        this.nome = nome;
    }
    fazerBarulho(){   /** metodo base que sera sobrescrito */
        console.log(`${this.nome} faz um som genérico`);
    }
}
/** subclasse */
class Gato extends Animal{
    constructor(nome){
        super(nome);
    }
    fazerBarulho(){
        console.log(`${this.nome} Miau`);
    }
}
/** subclasse */
class Pato extends Animal{
    constructor(nome){
        super(nome);
    }
    // sobrescrito do metodo
    fazerBarulho(){
        console.log(`${this.nome} grasna: Quá quá!`);
    }
}
/** subclasse */
class Cachorro extends Animal{
    constructor(nome){
        super(nome);
    }
    // sobrescrito do metodo
    fazerBarulho(){
        console.log(`${this.nome} late: AuAu!`);
    }
}
// criacao dos objetos
const animalGenerico = new Animal("Bicho");
const cachorro = new Cachorro("Rex", "Pastor Alemão");
const gato =  new Gato("Felix");
const pato = new Pato("Donald");

// uma funcao polimórfica que aceita qualquer objeto
function emitirSom(animal){
    /** a chamada para fazerBarulho() terá um comportamento diferente
     * dependendo do tipo real do objeto passado (Cachorro, Gato, Pato)
     */
    animal.fazerBarulho()
}
/** demonstracao do polimorfismo */
console.log("Demonstração:");
emitirSom(animalGenerico); /** qualquer bicho faz som */
emitirSom(cachorro);    /** Rex pastor alemao */
emitirSom(gato);    /** Felix Mia */
emitirSom(pato);    /** donald grana */