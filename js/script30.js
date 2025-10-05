/*Um posto está vendendo combustíveis com a seguinte tabela de descontos:

         até 20 litros, desconto de 3% por litro
Álcool   acima de 20 litros, desconto de 5% por litro

         até 20 litros, desconto de 4% por litro
Gasolina acima de 20 litros, desconto de 6% por litro

Escreva um algoritmo que leia o número de litros vendidos e o tipo de combustível (codificado da
seguinte forma: A-álcool, G-gasolina), calcule e imprima o valor a ser pago pelo cliente sabendo-se
que o preço do litro da gasolina é R$ 3,30 e o preço do litro do álcool é R$ 2,90. */

alert("Álcool = R$2,90 Gasolina = R$3,30")
let tipoCombustivel = prompt("deseja qual tipo de combustível? (a/g)")
let litros = parseInt(prompt("quantos litros deseja abastecer?"))

let precoTotal = 0

if (tipoCombustivel == "a"){
    precoTotal = litros * 2.9
    if(litros <= 20){
        precoTotal*= (1 - 3/100)
    }
    else{
        precoTotal*= (1 - 5/100)
    }
}
else if (tipoCombustivel == "g"){
    precoTotal= litros * 3.3
    if(litros <= 20){
        precoTotal*=(1-4/100)
    }
    else{
        precoTotal *= (1- 6/100)
    }
}

alert("o preço será de R$" + precoTotal.toFixed(2))
