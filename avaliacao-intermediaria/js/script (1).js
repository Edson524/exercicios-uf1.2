
 // ==========================================================================
 // Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
 // Nome do formando: Edson Monteiro
 // ==========================================================================

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// declara e conecta variavel a id de html
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const campoAdultos = document.getElementById("adultos");
const pontoDeEncontro = document.getElementById("encontro");
const campoCriancas = document.getElementById("criancas");
const comentarios = document.getElementById("comentarios");
const data = document.getElementById("data");
const form = document.getElementById("formulario");
const termos = document.getElementById("termos");
const total = document.getElementById("total");
const contador = document.getElementById("contador");
const mensagem = document.getElementById("mensagem");
const listaInscricoes = document.getElementById("lista-inscricoes");
const semInscricoes = document.getElementById("sem-inscricoes");

const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const DESCONTO = 0.1;
const MAXIMO = 10;

// array pa guarda inscricoes
const inscricoes = [];

// funcao de nome na formulario
function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "O nome deve ter pelo menos 3 caracteres.";
  }
  return "";
}

// funcao de email
function validarEmail(emailInserido) {
  const arroba = emailInserido.indexOf("@");
  const ponto = emailInserido.indexOf(".", arroba + 1);

  if (
    emailInserido === "" ||
    /\s/.test(emailInserido) ||
    arroba < 1 ||
    emailInserido.lastIndexOf("@") !== arroba ||
    ponto <= arroba + 1 ||
    ponto === emailInserido.length - 1
  ) {
    return "Escreva um email válido.";
  }

  return "";
}

// funcao pa valida data
function validarData(valor) {
  if (valor === "") {
    return "Escolha uma data.";
  }

  if (valor < hojeEmTexto()) {
    return "Escolha uma data a partir de hoje.";
  }

  return "";
}

// funcao pa valida telefone
function validarTelefone(telefone) {
  if (telefone.length !== 7) {
    return "O telefone deve conter 7 algarismos.";
  }

  for (let i = 0; i < telefone.length; i++) {
    if (telefone[i] < "0" || telefone[i] > "9") {
      return "O telefone deve conter apenas números.";
    }
  }

  return "";
}

// funcao pa valida quantidade de adultos
function validarcampoAdultos(campoAdultos) {
  const quantidadeDeAdultos = Number(campoAdultos);

  if (
    !Number.isInteger(quantidadeDeAdultos) ||
    quantidadeDeAdultos < 1 ||
    quantidadeDeAdultos > MAXIMO
  ) {
    return "A quantidade de adultos deve ser entre 1 e 10.";
  }

  return "";
}

// funcao pa valida quantidade de criancas
function validarCriancas(valor) {
  const quantidadeDeCriancas = Number(valor);

  if (
    String(valor).trim() === "" ||
    !Number.isInteger(quantidadeDeCriancas) ||
    quantidadeDeCriancas < 0 ||
    quantidadeDeCriancas > MAXIMO
  ) {
    return "A quantidade de crianças deve ser entre 0 e 10.";
  }

  if (validarcampoAdultos(campoAdultos.value) === "") {
    return validarNumeroPessoas();
  }

  return "";
}

// ta verifica se quantidade total de pessoas passa de 10
function validarNumeroPessoas() {
  const quantidadeDeAdultos = Number(campoAdultos.value);
  const quantidadeDeCriancas = Number(campoCriancas.value);

  if (quantidadeDeAdultos + quantidadeDeCriancas > MAXIMO) {
    return "O máximo é de 10 pessoas por inscrição.";
  }

  return "";
}

// funcao pa valida ponto de encontro
function validarPontoDeEncontro(pontoDeEncontro) {
  if (pontoDeEncontro.trim() === "") {
    return "O ponto de encontro é obrigatório.";
  }

  return "";
}

// funcao pa valida termos
function validarTermos(valor) {
  if (!valor) {
    return "Deve aceitar as condições do passeio.";
  }

  return "";
}

// comentarios iss opcional
function validarComentarios(valor) {
  if (valor.length > 200) {
    return "Os comentários não podem ultrapassar 200 caracteres.";
  }

  return "";
}

// funcao pa mostra ou apaga erro
function mostrarErro(campo, erro) {
  const paragrafo = document.getElementById("erro-" + campo.id);

  if (paragrafo !== null) {
    paragrafo.textContent = erro;
  }

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
  } else {
    campo.removeAttribute("aria-invalid");
  }
}

// funcao pa valida qualquer campo
function validarCampo(campo, funcaoValidacao) {
  let valor = campo.value;

  if (campo.type === "checkbox") {
    valor = campo.checked;
  }

  const erro = funcaoValidacao(valor);

  mostrarErro(campo, erro);

  return erro;
}

// funcao pa calcula preco
function calcularPreco() {
  const quantidadeAdultos = Number(campoAdultos.value);
  const quantidadeCriancas = Number(campoCriancas.value);

  if (
    validarcampoAdultos(campoAdultos.value) !== "" ||
    validarCriancas(campoCriancas.value) !== ""
  ) {
    return null;
  }

  let preco =
    quantidadeAdultos * PRECO_ADULTO +
    quantidadeCriancas * PRECO_CRIANCA;

  // desconto se tem 5 ou mas pessoas
  if (quantidadeAdultos + quantidadeCriancas >= 5) {
    preco -= preco * DESCONTO;
  }

  return preco;
}

// ta atualiza preco na pagina
function atualizarPreco() {
  const preco = calcularPreco();

  if (preco === null) {
    total.textContent = "—";
  } else {
    total.textContent = preco;
  }
}

// funcao pa conta caracteres
function atualizarContador() {
  contador.textContent =
    comentarios.value.length + "/200 caracteres";
}

// funcao pa mostra lista de inscricoes
function mostrarInscricoes() {
  listaInscricoes.textContent = "";

  // ta percorre array de inscricoes
  for (let i = 0; i < inscricoes.length; i++) {
    const inscricao = inscricoes[i];

    const item = document.createElement("li");

    const quantidadePessoas =
      inscricao.adultos + inscricao.criancas;

    item.textContent =
      inscricao.nome +
      " | " +
      quantidadePessoas +
      " pessoa(s) | " +
      inscricao.data +
      " | " +
      inscricao.encontro +
      " | " +
      inscricao.total +
      " escudos ";

    // cria botao pa remove inscricao
    const botaoRemover = document.createElement("button");

    botaoRemover.textContent = "Remover";
    botaoRemover.type = "button";

    botaoRemover.addEventListener("click", () => {
      inscricoes.splice(i, 1);
      mostrarInscricoes();
    });

    item.appendChild(botaoRemover);
    listaInscricoes.appendChild(item);
  }

  // mostra mensagem se lista sta vazio
  semInscricoes.hidden = inscricoes.length !== 0;
}

// array cu campos e ses funcoes de validacao
const campos = [
  { campo: nome, validar: validarNome },
  { campo: email, validar: validarEmail },
  { campo: telefone, validar: validarTelefone },
  { campo: data, validar: validarData },
  { campo: campoAdultos, validar: validarcampoAdultos },
  { campo: campoCriancas, validar: validarCriancas },
  { campo: pontoDeEncontro, validar: validarPontoDeEncontro },
  { campo: comentarios, validar: validarComentarios },
  { campo: termos, validar: validarTermos }
];

// eventos blur e input pa cada campo
for (let i = 0; i < campos.length; i++) {
  const campo = campos[i].campo;
  const funcaoValidacao = campos[i].validar;

  // ta valida quando utilizador sai de campo
  campo.addEventListener("blur", () => {
    validarCampo(campo, funcaoValidacao);
  });

  // ta valida enquanto utilizador ta escreve
  campo.addEventListener("input", () => {
    if (campo.hasAttribute("aria-invalid")) {
      validarCampo(campo, funcaoValidacao);
    }
  });
}

// eventos pa atualiza preco
campoAdultos.addEventListener("input", () => {
  atualizarPreco();

  // verifica erro de criancas quando adultos muda
  if (campoCriancas.hasAttribute("aria-invalid")) {
    validarCampo(campoCriancas, validarCriancas);
  }
});

campoCriancas.addEventListener("input", atualizarPreco);

// evento pa atualiza contador
comentarios.addEventListener("input", atualizarContador);

// evento principal de formulario
form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  mensagem.textContent = "";

  let primeiroErro = null;

  // ta valida todos campos
  for (let i = 0; i < campos.length; i++) {
    const campo = campos[i].campo;
    const funcaoValidacao = campos[i].validar;

    const erro = validarCampo(campo, funcaoValidacao);

    if (erro !== "" && primeiroErro === null) {
      primeiroErro = campo;
    }
  }

  // foco na primeiro campo errado
  if (primeiroErro !== null) {
    primeiroErro.focus();
    return;
  }

  // cria objeto cu dados de inscricao
  const inscricao = {
    nome: nome.value.trim(),
    email: email.value,
    telefone: telefone.value,
    data: data.value,
    adultos: Number(campoAdultos.value),
    criancas: Number(campoCriancas.value),
    encontro: pontoDeEncontro.value,
    comentarios: comentarios.value,
    total: calcularPreco()
  };

  // guarda objeto na array
  inscricoes.push(inscricao);

  // atualiza lista
  mostrarInscricoes();

  // mostra mensagem de sucesso
  mensagem.textContent =
    "Obrigado, " +
    inscricao.nome +
    "! A inscrição foi registada.";

  // limpa formulario
  form.reset();

  // atualiza preco e contador depois de reset
  atualizarPreco();
  atualizarContador();
});

// valores iniciais de pagina
atualizarPreco();
atualizarContador();
mostrarInscricoes();
