/*Ler as notas da 1a. e 2a. avaliações de um aluno. Calcular a média aritmética simples e escrever
uma mensagem que diga se o aluno foi ou não aprovado (considerar que nota igual ou maior que 6 o
aluno é aprovado). Escrever também a média calculada. */

let nota1 = parseFloat(prompt("digite a primeira nota do aluno"))
let nota2 = parseFloat(prompt("digite a segunda nota do aluno"))

const media = (nota1 + nota2) / 2

if (media >= 6){
    alert("o aluno foi aprovado. média: " + media)
}
else{
    alert("o aluno foi reprovado. média: " + media)
}