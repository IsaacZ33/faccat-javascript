/*Ler um valor e escrever se é positivo, negativo ou zero. */

let valor = parseInt(prompt("digite um valor"))

if(valor>0){
    alert("positivo")
}
else if(valor == 0) {
    alert("zero")
}
else{
    alert("negativo")
}