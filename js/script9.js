/*Faça um algoritmo que leia três notas de um aluno, calcule e escreva a média final deste aluno.
Considerar que a média é ponderada e que o peso das notas é 2, 3 e 5. Fórmula para o cálculo da média
final é: */
let nota1 = parseInt(prompt("digite a primeira nota")*2)
let nota2 = parseInt(prompt("digite a segunda nota")*3)
let nota3 = parseInt(prompt("digite a terceira nota")*5)

const mediaFinal = parseFloat((nota1 + nota2 + nota3)/10)
alert("a média final do aluno é " + mediaFinal)

