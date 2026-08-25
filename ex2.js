class produto{
    constructor(nome,preco,descricao){
        this.nome = nome;
        this.preco = preco;
        this.descricao = descricao;
    }
    mostrarProduto(){
        console.log(`${this.nome} custa ${this.preco},${this.descricao}`);
    }
}
let arroz = new produto("Arroz",17.99,"Grãos de cor branca para serem cozidas de preferência no almoço \n");
let feijao = new produto("Feijão",4.99,"Grãos de cor marrom feitos em uma panela de pressão \n");
let batata = new produto("Batata",4.60, "Raízes que podem ser feitas de diversas maneiras, cozidas fritas e etc")

arroz.mostrarProduto();
feijao.mostrarProduto();
batata.mostrarProduto();