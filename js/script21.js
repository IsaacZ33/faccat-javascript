/*Faça um algoritmo para ler: número da conta do cliente, saldo, débito e crédito. Após, calcular e
escrever o saldo atual (saldo atual = saldo - débito + crédito). Também testar se saldo atual for maior
ou igual a zero escrever a mensagem 'Saldo Positivo', senão escrever a mensagem 'Saldo Negativo' */

let conta = prompt("digite o número da conta")
let saldo = parseFloat(prompt("digite o saldo disponível"))
let credito = parseFloat(prompt("digite o seu crédito"))
let debito = parseFloat(prompt("digite o seu débito"))

let saldoAtual = saldo - debito + credito
alert("seu saldo atual é R$" + saldoAtual)

if(saldoAtual <0){
    alert("seu saldo está negativo")
}
else{
    alert("seu saldo está positivo")
}