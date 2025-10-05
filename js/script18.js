/*A jornada de trabalho semanal de um funcionário é de 40 horas. O funcionário que trabalhar mais
de 40 horas receberá hora extra, cujo cálculo é o valor da hora regular com um acréscimo de 50%.
Escreva um algoritmo que leia o número de horas trabalhadas em um mês, o salário por hora e escreva
o salário total do funcionário, que deverá ser acrescido das horas extras, caso tenham sido trabalhadas
(considere que o mês possua 4 semanas exatas). */

let horas = parseInt(prompt("digite o número de horas trabalhadas em um mês"))
let salarioHora = parseInt(prompt("digite o valor por hora trabalhada"))

let salarioTotal = 0
if(horas < 161){
    salarioTotal = horas * salarioHora
    alert("o funcionário recebe R$" + salarioTotal)
}
else{
    salarioTotal = (160 * salarioHora) + ((horas - 160) * salarioHora * 1.5)
    alert("o funcionário trabalhou horas extras e recebe R$" + salarioTotal)
}
