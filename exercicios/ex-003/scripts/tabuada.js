// Desafio Bónus: Adivinha o Número
function jogar() {
  const segredo = Math.floor(Math.random() * 100) + 1;
  let tentativas = 0;
  while (true) {
    const resposta = prompt("Adivinha o número de 1 a 100:");
    // Si utilizador kansela, mostra segredu y termina jogu.
    if (resposta === null) {
      console.log(`O número secreto era ${segredo}.`);
      return;
    }
    const palpite = Number(resposta);
    if (!Number.isInteger(palpite) || palpite < 1 || palpite > 100) {
      console.log("Introduz um número inteiro de 1 a 100.");
      continue;
    }
    // Konta so palpiti validu.
    tentativas++;
    if (palpite === segredo) {
      console.log(`Acertaste em ${tentativas} tentativa(s)!`);
      return;
    } else if (palpite < segredo) {
      console.log("O número secreto é maior.");
    } else {
      console.log("O número secreto é menor.");
    }
  }
}

jogar();
