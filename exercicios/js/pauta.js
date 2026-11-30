// ==========================================================================
// A Pauta da Turma
// ==========================================================================

let nomeFormado = prompt("Digite o seu nome!")
console.log(`O nome do Formando e: ${nomeFormado}`)// testar


let notaFinal = prompt("Digite a sua nota")
notaFinal = parseFloat(notaFinal)

if (notaFinal < 0 || notaFinal > 20 || isNaN(notaFinal) ) {
    console.log("Nao e um numero ou nao esta no intervalo de 0 a 20")

} else {
    notaFinal
}