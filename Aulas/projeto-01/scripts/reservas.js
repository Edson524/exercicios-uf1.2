const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMOS_OBSERVACOES = 150;

const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");
const campoHora = document.querySelector("#hora");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  console.log(`Nome: ${campoNome.value}`);
});

function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "O nome deve ter pelo menos 3 caracteres.";
  }
  return "";
}

function validarTelefone(telefone) {
  if (telefone.trim().length != 7) {
    return "Telefone ivalido! O numero deve conter 7 digitos";
  }
}

function validarEmail(valor) {
  const email = emailInserido.trim().toLowerCase();

  if (email === "") {
    return "";
  }
  const arroba = email.indexOf("@");

  if (arroba < 1 || arroba === email.length - 1 || email.includes(" ")) {
    return "Escreva um email Valido. E.g.: examplo@exemplo.com";
  }
}
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarData(valor) {
  if (valor === "") {
    return "";
  }
  if (data < hojeEmTexto()) {
    return "Escolha uma data apartir da data de hoje";
  }
  return "";
}
function validarHora(valor) {
  if (hora === "") {
    return "escolha a hora";
  }
  return "";
}

function numeroDePesoasValido(numero) {
  if (numero < 1 || numero > MAXIMO_PESSOAS) {
    return `O numero de pessoas deve ser entre 1 e ${MAXIMO_PESSOAS}`;
  }
  return "";
}

function observacoesValidas(observacoes) {
  if (observacoes.length > MAXIMOS_OBSERVACOES) {
    return `As pbservacoes excedem o limite de ${MAXIMOS_OBSERVACOES} caracteres`;
  }
  return "";
}

function validaAceite() {
  if (!campoAceito.checked) {
    return `Para
    enviar esta reserva deve aceitar os termos.`;
  }
  return "";
}

function erroDoCampo(campo) {
  switch (campo.id) {
    case "nome":
      return validarNome(campo.value);
    case "email":
      return validarEmail(campo.value);
    case "telefone":
      return validarTelefone(campo.value);
    case "data":
      return validarData(campo.value);
    case "hora":
      return validarHora(campo.value);
    case "pessoas":
      return numeroDePesoasValido(parseInt(campo.value));
    case "observacoes":
      return observacoesValidas(campo.value);
    case "aceito":
      return validaAceite();
    default:
      return "";
  }
}

function validarCampo(campo) {
  const erro = erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  paragrafoErro.textContent = erro;

  if (erro === "") {
    campo.removeAtribute("area-ivalid");
    return true;
  }
  campo.setAtribute("area-ivalid", "true");
  return false;
}

const camposValidados = [
  campoAceito,
  campoData,
  campoEmail,
  campoHora,
  campoNome,
  campoNumeroPessoas,
  campoObservacoes,
  campoTelefone,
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

  if (!validarFormulario()){
    return ;
  }
  console.log(" formulario enviado com sucesso ")
})
