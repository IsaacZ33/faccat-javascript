/*Ler 3 valores (A, B e C) representando as medidas dos lados de um triângulo e escrever se formam
ou não um triângulo. OBS: para formar um triângulo, o valor de cada lado deve ser menor que a soma
dos outros 2 lados. */

let lado1 = parseFloat(prompt("digite o valor de um lado"))
let lado2 = parseFloat(prompt("digite outro valor de lado"))
let lado3 = parseFloat(prompt("digite outro valor de lado"))

if(lado1 > lado2 + lado3){
    alert("não forma triângulo.")
}
else if (lado2 > lado3 + lado1){
    alert("não forma triângulo.")
}
else{
    if (lado3 > lado1 + lado2){
        alert("não forma triângulo")
    }
    else{
        alert("forma triângulo")
    }
}