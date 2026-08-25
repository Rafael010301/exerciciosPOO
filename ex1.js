class Pessoa{
    constructor(nome,idade,profissao){
        this.nome = nome;
        this.idade = idade;
        this.profissao = profissao;
    }

    apresentar(){
        console.log(`Olá, me chamo ${this.nome} tenho ${this.idade} e sou ${this.profissao}`);
    }
    
}
let Pessoa1 = new Pessoa("Adalberto",45,"Pedreiro");
let Pessoa2 = new Pessoa("Creudoberto",97,"Engenheiro");
let Pessoa3 = new Pessoa("Cleberson",57,"Maquinista");

Pessoa1.apresentar();
Pessoa2.apresentar();
Pessoa3.apresentar();

