/*Escreva um algoritmo para ler o salário mensal atual de um funcionário e o percentual de reajuste.
Calcular e escrever o valor do novo salário.*/

let salario = parseInt(prompt("digite o salário do funcionário em reais"))
let percentual = parseInt(prompt("digite o percentual de reajuste"))

let novosalario = salario * (1 + percentual/100)

alert("o novo salário é " + novosalario)