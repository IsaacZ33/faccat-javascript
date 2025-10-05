/*Ler o nome de 2 times e o número de gols marcados na partida (para cada time). Escrever o nome
do vencedor. Caso não haja vencedor deverá ser impressa a palavra EMPATE. */

let nome1 = prompt("qual o nome do primeiro time?")
let nome2 = prompt("qual o nome do segundo time?")

let golsTime1 = parseInt(prompt("quantos gols o primeiro time fez?"))
let golsTime2 = parseInt(prompt("quantos gols o segundo time fez?"))

if(golsTime1 > golsTime2){
    alert("o time " + nome1 + " venceu!")
}
else if (golsTime2 > golsTime1){
    alert("o time " + nome2 + " venceu!")
}
else{
    alert("empate!")
}
