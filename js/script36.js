/*Uma empresa quer verificar se um empregado está qualificado para a aposentadoria ou não. Para 
estar em condições, um dos seguintes requisitos deve ser satisfeito: 
 - Ter no mínimo 65 anos de idade. 
 - Ter trabalhado no mínimo 30 anos. 
 - Ter no mínimo 60 anos e ter trabalhado no mínimo 25 anos. 
Com base nas informações acima, faça um algoritmo que leia: o número do empregado (código), o ano 
de seu nascimento e o ano de seu ingresso na empresa. O programa deverá escrever a idade e o tempo 
de trabalho do empregado e a mensagem 'Requerer aposentadoria' ou 'Não requerer'.
 */

let codigoEmpregado = prompt("digite o código do empregado")

let anoNasc = parseInt(prompt("digite o ano de nascimento do empregado"))

let anoAtual = parseInt(prompt("digite o ano atual"))

let anoEntrada = parseInt(prompt("digite o ano de entrada do funcionário na empresa"))

let tempoTrabalhado = anoAtual - anoEntrada

let idade = anoAtual - anoNasc

if (idade >= 65 || tempoTrabalhado >= 30 || idade >= 60 && tempoTrabalhado >=25){
    alert("requerer aposentadoria")
}
else{
    alert("não requerer aposentadoria")
}