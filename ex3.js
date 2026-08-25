class ContaBancaria{
    constructor(titular,saldo,agencia){
        this.titular = titular;
        this.saldo = saldo;
        this.agencia = agencia;
    }
    MostrarSaldo(){
        console.log(`${this.titular}, seu saldo é de ${this.saldo}, sua conta está localizada na agência ${this.agencia}`)
    }
}

let minhaConta = new ContaBancaria("Rafael", 300,"Inter");
minhaConta.MostrarSaldo();
