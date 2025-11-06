import readlineSync = require("readline-sync");
import { Stack } from './Stack'

const pilha = new Stack<string>();
let livro;

do{
    console.log("********************************")
    console.log("1- Adicionar livro na pilha")
    console.log("2- Listar todos os livros")
    console.log("3- Retirar Livro da pilha")
    console.log("0- Sair")
    console.log("********************************")

    livro = readlineSync.questionInt("Entre com a opcao desejada: ")

    switch(livro){
        case 1:
            let adicionarLivro = readlineSync.question("Digite o nome do livro: ")
            pilha.push(adicionarLivro);
            console.log("Livro adicionado!")
            console.log("Pilha: ")
            pilha.printStack();
            break;
        case 2:
            console.log("Lista de livros na pilha: ")
            pilha.printStack();
            break;
        case 3:
            if(pilha.isEmpty()){
                console.log("A pilha esta vazia!")
            } else {
                const removerLivro = pilha.pop();
                console.log("Um livro foi retirado da pilha!")
                console.log("pilha: ")
                pilha.printStack();
            }
            break;
        case 0:
            console.log("Programa finalizado!")
            break;
        default:
            console.log("Digite um numero de 1 a 3!")
            break;
    }
}while(livro !== 0)