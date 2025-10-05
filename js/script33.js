/* Faça um algoritmo para ler um número que é um código de usuário. Caso este código seja 
diferente de um código armazenado internamente no algoritmo (igual a 1234) deve ser apresentada a 
mensagem ‘Usuário inválido!’. Caso o Código seja correto, deve ser lido outro valor que é a senha. Se 
esta senha estiver incorreta (a certa é 9999) deve ser mostrada a mensagem ‘senha incorreta’. Caso a 
senha esteja correta, deve ser mostrada a mensagem ‘Acesso permitido’. */

const senha = 9999
const codigoUsuario = 1234


let codigoDigitado = parseInt(prompt("Digite seu código de usuário"))
if(codigoDigitado != codigoUsuario){
    alert("USUÁRIO INVÁLIDO!!!")
}
else{
    let senhaDigitada = parseInt(prompt("Digite sua senha"))
    if(senhaDigitada != senha){
        alert("SENHA INVÁLIDA!!!")
    }
    else{
        alert("ACESSO PERMITIDO")
    }
}