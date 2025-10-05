/*Ler 3 valores (considere que não serão informados valores iguais) e escrevê-los em ordem
crescente. */
let valor1 = parseInt(prompt("digite um valor"))
let valor2 = parseInt(prompt("digite outro valor"))
let valor3 = parseInt(prompt("digite outro valor"))

if(valor1 > valor2){
    if(valor2 > valor3){
        alert("ordem crescente: " + valor3 + ", " + valor2 + ", "+ valor1)
    }
    else if(valor3 > valor1){
        alert("ordem crescente: " + valor2 + ", " + valor1 + ", "+ valor3)
    }
    else{
        alert("ordem crescente: " + valor2 + ", " + valor3 + ", "+ valor1)
    }
    
}
else if(valor2 > valor3){
    if(valor3 > valor1){
        alert("ordem crescente: " + valor1 + ", " + valor3 + ", "+ valor2)
    }
    else{
        alert("ordem crescente: " + valor3 + ", " + valor1 + ", "+ valor2)
    }
}
else{
    alert("ordem crescente: " + valor1 + ", " + valor2 + ", "+ valor3)
}