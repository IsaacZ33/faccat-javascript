/*Ler o salário fixo e o valor das vendas efetuadas pelo vendedor de uma empresa. Sabendo-se que
ele recebe uma comissão de 3% sobre o total das vendas até R$ 1.500,00 mais 5% sobre o que
ultrapassar este valor, calcular e escrever o seu salário total. */

let salarioFixo = parseFloat(prompt("digite o salário fixo do funcionário"))
let valorVendas = parseFloat(prompt("digite o valor de suas vendas"))
let comissao = 0
let salarioTotal = 0
if (valorVendas < 1500){
    comissao = comissao + (valorVendas * 0.03)
}
else {
    comissao = (comissao + (1500 * 0.03)) + (valorVendas-1500) * 0.05
}
salarioTotal = salarioFixo + comissao

alert("o salário total do funcionário esse mês é de R$" + salarioTotal)