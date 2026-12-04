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
function validarTelefone (telefone){
    if (telefone.trim().length != 7){
        return "Telefone ivalido! O numero deve conter 7 digitos"
    }
}