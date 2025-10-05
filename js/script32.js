/*) Uma fruteira está vendendo frutas com a seguinte tabela de preços: 

        Até 5 Kg            Acima de 5 Kg 
Morango R$ 2,50 por     Kg R$ 2,20 por Kg 
Maçã    R$ 1,80 por     Kg R$ 1,50 por Kg 

Se o cliente comprar mais de 8 Kg em frutas ou o valor total da compra ultrapassar R$ 25,00, receberá 
ainda um desconto de 10% sobre este total. Escreva um algoritmo para ler a quantidade (em Kg) de 
morangos e a quantidade (em Kg) de maças adquiridas e escreva o valor a ser pago pelo cliente. */

let kgMorangos = parseFloat(prompt("digite o peso dos morangos em kg"))
let kgMacas = parseFloat(prompt("digite o peso das maçãs em kg"))
let precoMorangos = 0
let precoMacas = 0
if(kgMorangos <= 5){
    precoMorangos = kgMorangos * 2.5
}
else {
    precoMorangos = kgMorangos * 2.2
}

if(kgMacas <= 5){
    precoMacas = kgMacas * 1.8
}
else{
    precoMacas = kgMacas * 1.5
}

let precoTotal = precoMacas + precoMorangos

if (precoTotal > 25){
    precoTotal = precoTotal * (1- 10/100)
}

alert("o preço total é de R$" + precoTotal.toFixed(2))