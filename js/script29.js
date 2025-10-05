/*Ler dois valores e imprimir uma das três mensagens a seguir:
‘Números iguais’, caso os números sejam iguais
‘Primeiro é maior’, caso o primeiro seja maior que o segundo;
‘Segundo maior’, caso o segundo seja maior que o primeiro. */
let valor1 = parseInt(prompt("digite um valor"))
let valor2 = parseInt(prompt("digite outro"))

if(valor1 > valor2){
    alert("primeiro valor maior")
}
else if( valor2 > valor1){
    alert("segundo valor maior")
}
else{
    alert("números iguais")
}