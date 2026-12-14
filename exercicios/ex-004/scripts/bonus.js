// ==========================================================================
// Desafio Bónus: A Eleição do Delegado de Turma
// ==========================================================================

// Um voto por formando (não mudem estes dados)
const votos = [
  "Keila",
  "Edson",
  "Keila",
  "Djon",
  "Edson",
  "Keila",
  "Mariana",
  "Djon",
  "Keila",
  "Edson",
];

// Escrevam o vosso código por baixo desta linha

// Konta votu di kada pessoa.
function contarVotos(lista) {
  const contagem = {};
  for (const nome of lista) {
    if (contagem[nome] === undefined) {
      contagem[nome] = 0;
    }
    contagem[nome]++;
  }
  return contagem;
}

const contagem = contarVotos(votos);
let vencedor = "";
let maior = 0;

// Mostra persentajen y atxa kenha ki ten mas votu.
for (const nome in contagem) {
  const quantidade = contagem[nome];
  const percentagem = quantidade / votos.length * 100;
  console.log(`${nome}: ${quantidade} voto(s), ${percentagem}%`);
  if (quantidade > maior) {
    maior = quantidade;
    vencedor = nome;
  }
}
console.log(`O delegado de turma é ${vencedor}, com ${maior} votos.`);
