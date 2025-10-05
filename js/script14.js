/*Ler o ano atual e o ano de nascimento de uma pessoa. Escrever uma mensagem que diga se ela
poderá ou não votar este ano (não é necessário considerar o mês em que a pessoa nasceu). */

let anoAtual = parseInt(prompt("digite o ano atual"))
let anoNasc = parseInt(prompt("digite seu ano de nascimento"))

let idade = anoAtual - anoNasc

if(idade < 16){
    alert(idade + " anos. Não pode votar.")
}
else{
    alert(idade + " anos. Pode votar.")
}