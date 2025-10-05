/*Escreva um algoritmo para ler o número total de eleitores de um município, o número de votos
brancos, nulos e válidos. Calcular e escrever o percentual que cada um representa em relação ao total
de eleitores.*/

let brancos = parseInt(prompt("digite a quantidade de votos brancos"))
let nulos = parseInt(prompt("digite a quantidade de votos nulos"))
let validos = parseInt(prompt("digite os votos válidos"))
let totalEleitores = brancos + nulos + validos
let proporcaoBrancos = (brancos / totalEleitores) * 100
let proporcaoNulos = (nulos / totalEleitores) * 100
let proporcaoValidos = (validos / totalEleitores) * 100

alert("a quantidade total de eleitores é de " + totalEleitores)

alert("os votos brancos representam " + proporcaoBrancos.toFixed(2) + "% do total")
alert("os votos nulos representam " + proporcaoNulos.toFixed(2) + "% do total")
alert("os votos válidos representam " + proporcaoValidos.toFixed(2) + "% do total")