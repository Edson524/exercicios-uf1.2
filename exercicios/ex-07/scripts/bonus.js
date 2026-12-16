// ==========================================================================
// Desafio Bónus: Criar uma Conta
// ==========================================================================

const MINIMO_CARACTERES = 8;

const formulario = document.getElementById("conta");
const campoUtilizador = document.getElementById("utilizador");
const campoSenha = document.getElementById("senha");
const campoConfirmacao = document.getElementById("confirmacao");
const botaoMostrar = document.getElementById("mostrar");
const mensagem = document.getElementById("mensagem");

function temTamanhoMinimo(senha) {
  return senha.length >= MINIMO_CARACTERES;
}

function temMaiuscula(senha) {
  return /[A-ZÀ-Ü]/.test(senha);
}

function temAlgarismo(senha) {
  return /\d/.test(senha);
}

function atualizarRegra(id, cumprida) {
  const elemento = document.getElementById(id);
  const estado = elemento.querySelector(".estado");
  elemento.classList.toggle("cumprida", cumprida);
  estado.textContent = cumprida ? "Cumprida:" : "Falta:";
}

function atualizarRegras() {
  const senha = campoSenha.value;
  atualizarRegra("regra-tamanho", temTamanhoMinimo(senha));
  atualizarRegra("regra-maiuscula", temMaiuscula(senha));
  atualizarRegra("regra-algarismo", temAlgarismo(senha));
}

function mostrarErro(campo, elementoErro, texto) {
  campo.setAttribute("aria-invalid", texto ? "true" : "false");
  elementoErro.textContent = texto;
}

if (formulario) {
  campoSenha.addEventListener("input", atualizarRegras);

  botaoMostrar.addEventListener("click", () => {
    const mostrar = campoSenha.type === "password";
    campoSenha.type = mostrar ? "text" : "password";
    botaoMostrar.textContent = mostrar ? "Ocultar" : "Mostrar";
    botaoMostrar.setAttribute("aria-pressed", String(mostrar));
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensagem.textContent = "";

    const utilizador = campoUtilizador.value.trim();
    const senha = campoSenha.value;
    const confirmacao = campoConfirmacao.value;

    const erroUtilizador = document.getElementById("erro-utilizador");
    const erroSenha = document.getElementById("erro-senha");
    const erroConfirmacao = document.getElementById("erro-confirmacao");

    mostrarErro(
      campoUtilizador,
      erroUtilizador,
      utilizador ? "" : "Indique um nome de utilizador.",
    );

    const senhaValida =
      temTamanhoMinimo(senha) && temMaiuscula(senha) && temAlgarismo(senha);
    mostrarErro(
      campoSenha,
      erroSenha,
      senhaValida ? "" : "A palavra-passe não cumpre todas as regras.",
    );

    mostrarErro(
      campoConfirmacao,
      erroConfirmacao,
      confirmacao === senha && confirmacao
        ? ""
        : "As palavras-passe não coincidem.",
    );

    if (utilizador && senhaValida && confirmacao === senha && confirmacao) {
      mensagem.textContent = `Conta criada para "${utilizador}".`;
      formulario.reset();
      atualizarRegras();
      botaoMostrar.textContent = "Mostrar";
      botaoMostrar.setAttribute("aria-pressed", "false");
    }
  });
}

atualizarRegras();
