/*Faça um algoritmo para ler: quantidade atual em estoque, quantidade máxima em estoque e
quantidade mínima em estoque de um produto. Calcular e escrever a quantidade média ((quantidade
média = quantidade máxima + quantidade mínima)/2). Se a quantidade em estoque for maior ou igual
a quantidade média escrever a mensagem 'Não efetuar compra', senão escrever a mensagem 'Efetuar
compra'. */

let quantidadeAtual = parseInt(prompt("digite a quantidade atual em estoque"))
let quantidadeMax = parseInt(prompt("digite a quantidade máxima em estoque"))
let quantidadeMin = parseInt(prompt("digite a quantidade mínima em estoque"))

let quantidadeMedia = (quantidadeMax + quantidadeMin) / 2
alert("quantidade média:" + quantidadeMedia)
if(quantidadeAtual < quantidadeMedia){
    alert("não efetuar compra")
}
else{
    alert("efetuar compra")
}