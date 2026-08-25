class Aluno {
    constructor(nome,idade,matricula){
        this.nome = nome;
        this.idade = idade;
        this.matricula = matricula;
    }
    apresentar(){
        console.log(`Meu nome é ${this.nome}, tenho ${this.idade} e meu rm é ${this.matricula}`);
    }
}
const alunos = [
    new Aluno("Pedro" ,29, 4536),
    new Aluno("Miguel" ,45, 8765),
    new Aluno("Rafael" ,15, 4222),
]
for(let aluno of alunos){
    aluno.apresentar();
}