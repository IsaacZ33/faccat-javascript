/*Faça um algoritmo para ler: a descrição do produto (nome), a quantidade adquirida e o preço 
unitário. Calcular e escrever o total (total = quantidade adquirida * preço unitário), o desconto e o total 
a pagar (total a pagar = total - desconto), sabendo-se que: 
 - Se quantidade <= 5 o desconto será de 2% 
 - Se quantidade > 5 e quantidade <=10 o desconto será de 3% 
 - Se quantidade > 10 o desconto será de 5%  */

 let nomeProduto = prompt("digite o nome do produto")
 let qtdAdquirida = parseInt(prompt("Digite a quantidade adquirida de " + nomeProduto))
 let precoUnitario = parseFloat(prompt("Digite o preço por unidade"))

 let precoTotal = qtdAdquirida * precoUnitario

 if(qtdAdquirida<= 5){
    precoTotal = precoTotal * (1- 2/100)
 }
 else if (qtdAdquirida > 5 && qtdAdquirida <= 10){
    precoTotal *= (1-3/100)
 }
 else{
    precoTotal *= (1- 5/100)
 }

 alert("preço total: R$" + precoTotal.toFixed())