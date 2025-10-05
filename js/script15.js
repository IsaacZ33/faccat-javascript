/* Ler dois valores (considere que não serão lidos valores iguais) e escrever o maior deles. */

let valor1 = parseInt(prompt("digite o primeiro valor"))
let valor2 = parseInt(prompt("digite o segundo valor"))

if(valor1 > valor2){
    alert(valor1 + " é maior")
}
else{
    alert(valor2 + " é maior")
}