/*Faça um algoritmo para ler as 3 notas obtidas por um aluno nas 3 verificações e a média dos 
exercícios que fazem parte da avaliação. Calcular a média de aproveitamento, usando a fórmula abaixo 
e escrever o conceito do aluno de acordo com a tabela de conceitos mais abaixo: 
Média_de_Aproveitamento =    N1 + N2 * 2 + N3 * 3 + Média_dos_Exercícios
                            -----------------------------------------
                                          7 
A atribuição de conceitos obedece a tabela abaixo: 
Média de Aproveitamento Conceito 
> = 9,0 A 
> = 7,5 e < 9,0 B 
> = 6,0 e < 7,5 C 
< 6,0 D */

let nota1 = parseFloat(prompt("digite a primeira nota do aluno"))
let nota2 = parseFloat(prompt("digite a segunda nota do aluno"))
let nota3 = parseFloat(prompt("digite a terceira nota do aluno"))
let mediaEx = parseFloat(prompt("digite a média dos exercícios da avaliação"))

let mediaApv = (nota1 + nota2 *2 + nota3*3 + mediaEx) / 7

if(mediaApv >= 9){
    alert("nota A")
}else if(mediaApv>=7.5 && mediaApv  < 9){
    alert("nota B")
}
else if(mediaApv >= 6 && mediaApv < 7.5){
    alert("nota C")
}
else{
    alert("nota D")
}