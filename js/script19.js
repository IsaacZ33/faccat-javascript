/*Para o enunciado a seguir foi elaborado um algoritmo em Português Estruturado que contém
erros, identifique os erros no algoritmo apresentado abaixo:
Enunciado: Tendo como dados de entrada o nome, a altura e o sexo (M ou F) de uma pessoa, calcule
e mostre seu peso ideal, utilizando as seguintes fórmulas:
- para sexo masculino: peso ideal = (72.7 * altura) - 58
- para sexo feminino: peso ideal = (62.1 * altura) - 44.7
inicio
ler nome
ler sexo
se sexo = M então
peso_ideal <- (72.7 * altura) - 58
senão
peso_ideal <- (62.1 * altura) – 44.7
fim_se
escrever peso_ideal
fim */

let nome = prompt("digite o nome")
let altura = parseFloat(prompt("digite sua altura"))
let sexo = prompt("digite o sexo (m/f)")
let peso_ideal = 0
if(sexo == "m"){
    peso_ideal =(72.7 * altura) - 58
} 

if (sexo == "f"){
    peso_ideal = ( 62.2 * altura) - 44.7
}

alert(nome + ", seu peso ideal é " + peso_ideal.toFixed(2) + "kg")