/*Ler a hora de início e a hora de fim de um jogo de Xadrez (considere apenas horas inteiras, sem os
minutos) e calcule a duração do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é
de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte. */

let horaInicio = parseInt(prompt("digite a hora de ínicio do jogo de xadrez"))
let horaFim = parseInt(prompt("digite a hora do fim do jogo"))
let duracao = 0
if (horaFim > horaInicio){
    duracao = horaFim - horaInicio
}
else{
    duracao = horaFim + 24 - horaInicio
}
alert("o jogo durou " + duracao + " horas")