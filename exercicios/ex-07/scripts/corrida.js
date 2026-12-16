// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16;
const IDADE_MEIO_PRECO = 18;

const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = [];
let proximoDorsal = 101;

const formulario = document.getElementById("inscricao");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const campoPercurso = document.getElementById("percurso");
const campoPreco = document.getElementById("preco");
const listaInscricoes = document.getElementById("lista-inscricoes");
const semInscricoes = document.getElementById("sem-inscricoes");
const mensagem = document.getElementById("mensagem");

function calcularPreco(percurso, idade) {
  const precoBase = PRECOS[percurso];
  if (precoBase === undefined) return null;
  return idade < IDADE_MEIO_PRECO ? precoBase / 2 : precoBase;
}

function validarNome(nome) {
  return nome.trim() !== "";
}

function validarIdade(idade) {
  return Number.isInteger(idade) && idade >= IDADE_MINIMA && idade <= IDADE_MAXIMA;
}

function atualizarPreco() {
  const idade = Number(campoIdade.value);
  const percurso = campoPercurso.value;
  const preco = calcularPreco(percurso, idade);

  if (campoPreco) {
    if (preco === null) {
      campoPreco.textContent = "Selecione um percurso";
    } else if (validarIdade(idade)) {
      campoPreco.textContent = `Preço: ${preco} escudos`;
    } else {
      campoPreco.textContent = "Indique uma idade válida";
    }
  }
}

function mostrarErro(campo, elementoErro, texto) {
  campo.setAttribute("aria-invalid", texto ? "true" : "false");
  elementoErro.textContent = texto;
}

function mostrarInscricoes() {
  listaInscricoes.textContent = "";

  for (const inscrito of inscritos) {
    const item = document.createElement("li");
    const descricao = document.createElement("span");
    descricao.textContent =
      `${inscrito.dorsal} - ${inscrito.nome} (${inscrito.idade} anos)`;
    item.appendChild(descricao);

    const detalhes = document.createElement("small");
    detalhes.textContent = `${inscrito.percurso}: ${inscrito.preco} escudos`;
    item.appendChild(detalhes);
    listaInscricoes.appendChild(item);
  }

  semInscricoes.hidden = inscritos.length !== 0;
}

if (formulario) {
  campoIdade.addEventListener("input", atualizarPreco);
  campoPercurso.addEventListener("change", atualizarPreco);

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensagem.textContent = "";

    const nome = campoNome.value.trim();
    const idade = Number(campoIdade.value);
    const percurso = campoPercurso.value;

    const erroNome = document.getElementById("erro-nome");
    const erroIdade = document.getElementById("erro-idade");
    const erroPercurso = document.getElementById("erro-percurso");

    mostrarErro(campoNome, erroNome, validarNome(nome) ? "" : "Indique o nome.");

    let textoIdade = "";
    if (!validarIdade(idade)) {
      textoIdade = `A idade deve ser um número inteiro entre ${IDADE_MINIMA} e ${IDADE_MAXIMA}.`;
    } else if (percurso === "10 km" && idade < IDADE_MINIMA_10KM) {
      textoIdade = `O percurso de 10 km é permitido a partir dos ${IDADE_MINIMA_10KM} anos.`;
    }
    mostrarErro(campoIdade, erroIdade, textoIdade);
    mostrarErro(
      campoPercurso,
      erroPercurso,
      PRECOS[percurso] === undefined ? "Selecione um percurso." : "",
    );

    if (
      !validarNome(nome) ||
      !validarIdade(idade) ||
      (percurso === "10 km" && idade < IDADE_MINIMA_10KM) ||
      PRECOS[percurso] === undefined
    ) {
      return;
    }

    inscritos.push({
      dorsal: proximoDorsal,
      nome,
      idade,
      percurso,
      preco: calcularPreco(percurso, idade),
    });
    proximoDorsal++;

    formulario.reset();
    atualizarPreco();
    mostrarInscricoes();
    mensagem.textContent = `Inscrição concluída. Dorsal ${proximoDorsal - 1}.`;
  });
}

atualizarPreco();
mostrarInscricoes();
