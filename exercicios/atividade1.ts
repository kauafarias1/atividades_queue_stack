import { Queue } from "./Queue";
import readlineSync = require("readline-sync");

const fila = new Queue<string>();
let clienteBanco: number;

do{
    console.log("********************************")
    console.log("1- Adicionar Cliente na Fila")
    console.log("2- Listar todos os Clientes")
    console.log("3- Retirar clientes da fila")
    console.log("0- Sair")
    console.log("********************************")

    clienteBanco = readlineSync.questionInt("Entre com a opcao desejada: ")

    switch(clienteBanco){
        case 1:
            let adicionarCliente = readlineSync.question("Digite o nome: ")
            fila.enqueue(adicionarCliente);
            console.log("Cliente adicionado a fila!")
            console.log("Fila: ")
            fila.printQueue();
            break;
        case 2:
            console.log("Lista de clientes na fila: ")
            fila.printQueue();
            break;
        case 3:
            if(fila.isEmpty()){
                console.log("A fila esta vazia")
            } else {
                const clienteChamado = fila.dequeue();
                console.log("O Cliente foi chamado!")
                console.log("Fila: ")
                fila.printQueue()
            }
            break;
        case 0:
            console.log("Programa finalizado!")
            break;
        default:
            console.log("Digite um numero de 1 a 3!")
            break;
    }
}while(clienteBanco !== 0)