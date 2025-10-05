/*Escreva um algoritmo para ler uma temperatura em graus Fahrenheit, calcular e escrever o valor
correspondente em graus Celsius (baseado na fórmula abaixo):
    C          F - 32
---------- = -----------
    5            9*/

let fahrenheit = parseFloat(prompt("Digite uma temperatura em fahrenheit"))

let celsius = ((fahrenheit - 32) /9) * 5

alert("isso equivale a " + celsius.toFixed(2) + "c°")