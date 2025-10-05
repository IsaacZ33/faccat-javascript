/*Ler 3 valores (considere que não serão informados valores iguais) e escrever o maior deles. */

let valor1 = parseInt(prompt("digite um valor"))
let valor2 = parseInt(prompt("digite outro valor"))
let valor3 = parseInt(prompt("digite outro valor"))

if(valor1 > valor2){
    if(valor1 >valor3){
        alert("o maior valor é " + valor1)
    }
    else {
        alert("o maior valor é " + valor3)
    }
}
else if(valor2 > valor3){
    alert("o maior valor é "+ valor2)
}
else {
    alert("o maior valor é " + valor3)
}

