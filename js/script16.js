/*Ler dois valores (considere que não serão lidos valores iguais) e escrevê-los em ordem crescente. */
let valor1 = parseInt(prompt("digite um valor"))
let valor2 = parseInt(prompt("digite um valor"))

if (valor1 > valor2){
    alert(valor2 + ", " + valor1)
}
else{
    alert(valor1 + ", " + valor2)
}