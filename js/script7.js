/*Uma revendedora de carros usados paga a seus funcionários vendedores um salário fixo por mês,
mais uma comissão também fixa para cada carro vendido e mais 5% do valor das vendas por ele
efetuadas. Escrever um algoritmo que leia o número de carros por ele vendidos, o valor total de suas
vendas, o salário fixo e o valor que ele recebe por carro vendido. Calcule e escreva o salário final do
vendedor.*/

let carrosVendidos = parseInt(prompt("digite quantos carros foram vendidos"))
let valorVendas = parseFloat(prompt("digite o valor total das vendas"))
valorVendas = valorVendas * 0.05
let valorSalario = parseFloat(prompt("digite o salário fixo do funcionário"))
let porCarroVendido = parseFloat(prompt("digite o valor que ele recebe por carro vendido"))
porCarroVendido = porCarroVendido * carrosVendidos

let salarioFinal = valorVendas + valorSalario + porCarroVendido

alert("o funcionário vai receber " + salarioFinal)
