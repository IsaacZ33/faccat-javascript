/*O custo de um carro novo ao consumidor é a soma do custo de fábrica com a porcentagem do
distribuidor e dos impostos (aplicados ao custo de fábrica). Supondo que o percentual do distribuidor
seja de 28% e os impostos de 45%, escrever um algoritmo para ler o custo de fábrica de um carro,
calcular e escrever o custo final ao consumidor.*/

let custoFabrica = parseFloat(prompt("digite o preço de fábrica do carro"))
let distribuidor = custoFabrica * 0.28
let impostos = custoFabrica * 0.45
let custoFinal = custoFabrica + distribuidor + impostos
alert("porcentagem do distribuidor é de R$"+ distribuidor.toFixed(2))
alert("porcentagem dos impostos é de R$"+ impostos.toFixed(2))
alert("logo, o custo final vai ser R$" + custoFinal.toFixed(2))

