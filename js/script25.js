/*Ler 3 valores (considere que não serão informados valores iguais) e escrever a soma dos 2
maiores. */
let valor1 = parseInt(prompt("digite um valor"))
let valor2 = parseInt(prompt("digite outro valor"))
let valor3 = parseInt(prompt("digite outro valor"))
let soma = 0
if(valor1 > valor2){
    if(valor2 > valor3){
        soma = valor1 + valor2
    }
    else{
        soma = valor3 + valor1
    }
}
else if(valor3> valor1){
    soma = valor2 + valor3
}

alert("a soma dos dois maiores é "+ soma)