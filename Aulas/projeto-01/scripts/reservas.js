const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;
const reservas = [];
//================================================================================================
const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoEmail = document.querySelector("#email");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");
//================================================================================================
const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");
//==============================Validacao=Do=Nome===================================================

function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Nome Invalido!!! Insira um nome e tente Novamente";
  }
  return "";
}

//==============================Validacao=Do=Nº=de=Telefone==========================================

function validarTelefone(Telefone) {
  if (Telefone.trim().length !== 7) {
    return `Telefone Invalido!!! O Nº de telefone deve conter 7 dígitos`;
  }
  return "";
}

//==============================Validacao=Do=Email=======================================================

function validarEmail(emailInsirido) {
  const email = emailInsirido.trim().toLowerCase();
  if (email === "") {
    return;
  }
  const arroba = email.indexOf("@");

  if (arroba < 1 || arroba === email.length - 1 || email.includes(" ")) {
    return `"Insira um email Válido. Ex: "examplo@exemplo.com"`;
  }
  return "";
}

//==============================Validacao=Da=Data======================================================

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarData() {
  if (data === "") {
    return "";
  }
  if (data < hojeEmTexto()) {
    return `A não ser que tenhas uma máquina do tempo, escolha uma data apartir de hoje!!!`;
  }
  return "";
}

//==============================Validacao=Da=Hora====================================================

function validarHora(hora) {
  if (hora === "") {
    return "Escolha a hora!";
  }
  return "";
}

//==============================Validacao=Do=Nº=Maximo=de=Pessoas====================================

function numeroDePessoasValido(numero) {
  if (numero < 1 || numero > MAXIMO_PESSOAS || Number.isNaN(numero)) {
    return `O Nº de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}`;
  }
  return "";
}

//==============================Validacao=Da=Observacao====================================================

function observacoesValidas(observacoes) {
  if (observacoes.length > MAXIMO_OBSERVACOES) {
    return `As observacoes excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`;
  }
  return "";
}

/*
const campoobservacoes = document.querySelector("#observacoes");
const paragrafoContador = document.querySelector("#contador");


campoComentarios.addEventListener("input", () => {
    const tamanhoAtual = campoComentarios.value.length;
    paragrafoContador.textContent = `${tamanhoAtual}/150 caracteres`;
}); */

//==============================Validacao=Da=Aceitação====================================================

function validarAceite() {
  if (!campoAceito.checked) {
    return `Para enviar esta reserva deve aceitar os termos!!!`;
  }
  return "";
}
//=========================================================================================================
function erroDoCampo(campo) {
  switch (campo.id) {
    case "nome":
      return validarNome(campo.value);
    case "telefone":
      return validarTelefone(campo.value);
    case "data":
      return validarData(campo.value);
    case "hora":
      return validarHora(campo.value);
    case "pessoas":
      return numeroDePessoasValido(campo.value);
    case "email":
      return validarEmail(campo.value);
    case "observacoes":
      return observacoesValidas(campo.value);
    case "aceito":
      return validarAceite(campo.value);
    default:
      return "";
  }
}

//==========================================================================================================

function validarCampo(campo) {
  const erro = erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  console.log(`${campo.id}`);

  paragrafoErro.textContent = erro;

  if (erro === "") {
    campo.removeAttribute("area-invalid");
    return true;
  }
  campo.setAttribute("area-invalid", true);
  return false;
}

//==========================================================================================================

const camposValidados = [
  campoNome,
  campoTelefone,
  campoData,
  campoHora,
  campoNumeroPessoas,
  campoEmail,
  campoObservacoes,
  campoAceito,
];

function validarFormulario() {
  let primeiroErrado = null;
  for (const campo of camposValidados) {
    if (!validarCampo(campo)) {
      primeiroErrado = campo;
      break;
    }
  }

  if (primeiroErrado) {
    primeiroErrado.focus();
    return false;
  }
  return true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!validarFormulario()) {
    return;
  }
  guardarReservas();
  console.log("Formulario enviado com Sucesso!!!");
});

function calcularSinal(numeroPessoas) {
  if (Number(numeroPessoas) >= PESSOAS_COM_SINAL) {
    const sinal = Number(numeroPessoas) * SINAL_POR_PESSOA;
    return sinal;
  }
  return 0;
}

function atualizarSinal() {
  if (numeroDePessoasValido(campoNumeroPessoas.value) !== "") {
    textoSinal.textContent = "-";
    return;
  }
  textoSinal.textContent = calcularSinal(campoNumeroPessoas.value);
  return;
}
campoNumeroPessoas.addEventListener("input", atualizarSinal);

//==========================================================================================================

function guardarReservas() {
  const numPessoas = Number(campoNumeroPessoas.value);
  const reserva = {
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value.trim(),
    data: campoData.value,
    hora: campoHora.value,
    numPessoas: numPessoas,
    email: campoEmail.value.trim(),
    observacoes: campoObservacoes.value.trim(),
    sinal: calcularSinal(numPessoas),
  };

  reservas.push(reserva);
  desenharReservas();
  limparFormulario();
}

function limparFormulario() {
  formulario.reset();
}
function formatarData(data) {
  return `${data.slice(8, 10)}/${data.slice(5, 7)}/${data.slice(0, 4)}`;
  {
  }
}
console.log(formatarData("2024-06-15")); // Saída: "15/06/2024"

function criarItemReservas(reserva) {
  const item = document.createElement("li");

  const palavrasPessoas = reserva.numPessoas === 1 ? "pessoa" : "pessoas";
  const texto = document.createElement("span");
  texto.className = "reserva-texto";
  texto.textContent;
  texto.textContent = `${formatarData(reserva.data)} - ${reserva.hora} : ${reserva.nome} (${reserva.numPessoas} ${palavrasPessoas})`;
  if (reserva.Observacoes !== "") {
    const notas = document.createElement("small");
    notas.textContent = reserva.observacoes;
    item.appendChild(notas);
  }
}
function desenharReservas() {
  listaReservas.innerHTML = "";
  for (const reserva of reservas) {
    listaReservas.append(criarItemReservas(reserva));
  }
  semReserva.hidden = reservas.length > 0;
}