/*Escreva um algoritmo que leia as idades de 2 homens e de 2 mulheres (considere que as idades
dos homens serão sempre diferentes entre si, bem como as das mulheres). Calcule e escreva a soma
das idades do homem mais velho com a mulher mais nova, e o produto das idades do homem mais
novo com a mulher mais velha. */

let homem1 = parseInt(prompt("Digite a idade do primeiro homem"))
let homemVelho = homem1
let homemNovo = homem1
let homem2 = parseInt(prompt("Digite a idade do segundo homem"))
if (homem2>homem1){
    homemVelho = homem2
}
else{
    homemNovo = homem2
}



let mulher1 = parseInt(prompt("Digite a idade da primeira mulher"))
let mulherVelha = mulher1
let mulherNova = mulher1
let mulher2 = parseInt(prompt("Digite a idade da segunda mulher"))
if(mulher2 > mulher1){
    mulherVelha = mulher2
}
else{
    mulherNova = mulher2
}

let somaHvMn = homemVelho + mulherNova
let somaHnMv = homemNovo * mulherVelha

alert("A soma da idade do homem mais velho com a mulher mais nova é " + somaHvMn)
alert("O produto da idade do homem mais novo com a mulher mais velha é " + somaHnMv)