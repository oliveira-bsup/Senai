class conta{
    constructor(nome,cpf,valor){
        this,nome = nome;
        this.cpf = cpf;
        this.valor = valor;
    }

    sacar(valor){
        let saldo = this.valor - this.valor;
        console.log("saque Realizado com sucesso")
    }
    deposito(valor){
        let saldo = this.valor + this.valor;
        console.log("Deposito feito com sucesso")

    }
    verSaldo(valor){
        let saldo = this.valor;
        console.log(`Seu saudo é ${saldo}`)
    }    
}
