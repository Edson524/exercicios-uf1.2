const DESCONTO_CARTAO = 5;

const menu = [
  { codigo: 1, nome: "Cafe Expresso", preco: 50, disponivel: true },
  { codigo: 2, nome: "Chá", preco: 80, disponivel: true },
  { codigo: 3, nome: "Capuccino", preco: 120, disponivel: true },
  { codigo: 4, nome: "Latte", preco: 150, disponivel: true },
  { codigo: 5, nome: "Biscoito /10 min", preco: 2500, disponivel: true },
  { codigo: 6, nome: "Biscoito Txadinha", preco: 1500, disponivel: true },
  { codigo: 7, nome: "Bauket de Titia", preco: 4200, disponivel: true },
  { codigo: 8, nome: "Chocolate Quente", preco: 150, disponivel: true },
  { codigo: 9, nome: "Café com Leite", preco: 100, disponivel: true },
  { codigo: 10, nome: "Sumo de Laranja", preco: 150, disponivel: true },
  { codigo: 11, nome: "Sumo de Manga", preco: 180, disponivel: true },
  { codigo: 12, nome: "Água Mineral", preco: 50, disponivel: true },
  { codigo: 13, nome: "Coca-Cola", preco: 120, disponivel: true },
  { codigo: 14, nome: "Fanta", preco: 120, disponivel: true },
  { codigo: 15, nome: "Sprite", preco: 120, disponivel: true },
  { codigo: 16, nome: "Tosta Mista", preco: 200, disponivel: true },
  { codigo: 17, nome: "Sanduíche de Frango", preco: 250, disponivel: true },
  { codigo: 18, nome: "Hambúrguer", preco: 350, disponivel: true },
  { codigo: 19, nome: "Cachorro Quente", preco: 250, disponivel: true },
  { codigo: 20, nome: "Batata Frita", preco: 200, disponivel: true },
  { codigo: 21, nome: "Pizza Individual", preco: 500, disponivel: true },
  { codigo: 22, nome: "Pastel de Atum", preco: 100, disponivel: true },
  { codigo: 23, nome: "Coxinha de Frango", preco: 120, disponivel: true },
  { codigo: 24, nome: "Bolo de Chocolate", preco: 180, disponivel: true },
  { codigo: 25, nome: "Croissant", preco: 150, disponivel: true },
  { codigo: 26, nome: "Gelado", preco: 200, disponivel: true },
  { codigo: 27, nome: "Cachupa Refogada", preco: 300, disponivel: true },
];

function procurarProduto(menu, codigo) {
  // A função find procura um elemento que satisfaça a condição
  return menu.find((item) => item.codigo === Number(codigo));
}

function textoMenu() {
  // A função map percorre o array inteiro
  const opcoes = menu.map(
    (item) =>
      `${item.codigo} - ${item.nome} - ${item.preco} ECV
      ${!item.disponivel ? "(Esgotado)" : ""}`,
  );

  return `Escolha um produto digitando o codigo:
    \n${opcoes.join("\n")}
    \nOu digite 0 para terminar o pedido`;
}

function pedirQuantidade(produto) {
  let quantidade = 0;

  do {
    const resposta = prompt(`Insira Quantidade do ${produto.nome}:`);

    if (resposta == 0 || resposta === null) {
      return 0;
    }

    quantidade = Number(resposta);
  } while (!Number.isInteger(quantidade) || quantidade < 1);

  return quantidade;
}

function acrescentarAoPedido(pedido, produto, quantidade) {
  const itemPedido = pedido.find((item) => item.codigo === produto.codigo);

  if (!itemPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    itemPedido.quantidade += quantidade;

    // Atualizar a lista de pedidos
    // Splice substitui um ou mais elementos de um array
    // IndexOf procura o índice do elemento
    pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
  }
}

function calcularTotal(pedido) {
  let total = 0;

  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }

  return total;
}

function mostrarTalao(pedido, desconto) {
  console.log("===Café Morabeza====");

  for (const itemPedido of pedido) {
    console.log(`${itemPedido.nome} \n\t
      ${itemPedido.quantidade} x ${itemPedido.preco}
      \t\t${itemPedido.preco * itemPedido.quantidade} ECV`);
  }

  const subtotal = calcularTotal(pedido);

  console.log(`Subtotal: ${subtotal} ECV`);

  const totalAPagar = subtotal - subtotal * (desconto / 100);

  if (desconto > 0) {
    console.log(`Desconto: ${desconto}%`);
  }

  console.log(`Total a pagar: ${totalAPagar} ECV`);
}

// Criar o array de pedidos
const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");
const pesquisa = document.querySelector("#pesquisa");

const CAMPOS_DE_ESCREVER = [ 
  "INPUT",
  "TEXTAREA",
  "SELECT",
]

pesquisa.addEventListener("input", desenharMenu);

const pedido = [];

let codigo = prompt(textoMenu());

while (codigo !== "0" && codigo !== null) {
  const produto = procurarProduto(menu, Number(codigo));

  if (!produto) {
    console.log(
      `O produto com o codigo ${codigo} nao existe!
      Insira um novo codigo valido!!`,
    );
  } else if (!produto.disponivel) {
    console.log(`O produto ${produto.nome} esta esgotado!`);
  } else {
    const quantidade = pedirQuantidade(produto);

    if (quantidade > 0) {
      acrescentarAoPedido(pedido, produto, quantidade);
    }
  }

  codigo = prompt(textoMenu());
}

// Verificar se existem pedidos
if (pedido.length === 0) {
  console.log("Nenhum pedido registrado! Nada a pagar.");
} else {
  let cartao = Number(
    prompt(
      `Deseja aplicar desconto do cartao?
      \n1 - Sim
      \n2 - Nao
      \nInsira o codigo:`,
    ),
  );

  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, DESCONTO_CARTAO);
  } else {
    mostrarTalao(pedido, 0);
  }
}

// Criar um elemento do menu
function criarItemMenu(produto) {
  const ajuda = document.querySelector("#ajuda");
  const TEXTO_AJUDA = ajuda.textContent.trim();
  const itemMenu = document.createElement("li");
  itemMenu.className = "produto";

  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo} ${produto.nome}`;

  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco} ECV`;

  itemMenu.append(nome, preco);

  if (!produto.disponivel) {
    itemMenu.classList.add("esgotado");

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = "Esgotado";

    itemMenu.append(etiqueta);
  }

  // Criar o botão Pedir
  const botaoPedir = document.createElement("button");

  botaoPedir.type = "button";
  botaoPedir.textContent = "Pedir";
  botaoPedir.className = "botao";
  botaoPedir.disabled = !produto.disponivel;

  botaoPedir.addEventListener("click", () => {
    pedir(produto.codigo, 1);
  });

  itemMenu.addEventListener("mouseenter", () => {
    itemMenu.classList.add("destaque");
    if (produto.disponivel) {
      ajuda.textContent = `Preciona a tecla ${produto.codigo} para pedir o produto ${produto.nome}`;
    } else {
      ajuda.textContent = `O produto ${produto.nome} esta esgotado`;
    }
  });
  itemMenu.addEventListener("mouseleave", () => {
    itemMenu.classList.remove("destaque");
    ajuda.textContent = TEXTO_AJUDA;
  });

  itemMenu.append(botaoPedir);
  return itemMenu;
}

// Desenhar o menu
function desenharMenu() {
  const listaMenu = document.querySelector("#lista-menu");

  listaMenu.innerHTML = "";

  const textoPesquisa = pesquisa.value.trim().toLowerCase();

  const menuFiltrado = menu.filter((item) =>
    item.nome.toLowerCase().includes(textoPesquisa),
  );

  if (menuFiltrado.length === 0) {
    mostrarAviso("nenhum produto coresponde a pesquisa");
    return;
  }

  for (const item of menuFiltrado) {
    listaMenu.appendChild(criarItemMenu(item));
  }
}

// Selecionar os elementos do HTML

// Associar o botão Limpar
botaoLimpar.addEventListener("click", LimparTalao);

// Mostrar aviso
function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}

// Desenhar o talão
function desenharTalao() {
  listaTalao.innerHTML = "";

  semPedido.hidden = pedido.length > 0;
  botaoLimpar.disabled = pedido.length === 0;

  for (const itemPedido of pedido) {
    const itemTalao = document.createElement("li");

    itemTalao.textContent = `${itemPedido.quantidade}x
      ${itemPedido.nome}: 
      ${itemPedido.quantidade * itemPedido.preco} ECV`;

    const menos = criarBotaoTalao(
      "-",
      "menos",
      itemPedido.codigo,
      "Diminuir quantidade do produto no pedido",
    );

    const mais = criarBotaoTalao(
      "+",
      "mais",
      itemPedido.codigo,
      "Aumentar quantidade do produto no pedido",
    );

    itemTalao.append(menos, mais);

    listaTalao.append(itemTalao);
  }

  textoTotal.textContent = calcularTotal(pedido);
}

// Delegação de eventos
// O evento deve ficar fora da função desenharTalao

// Acrescentar produtos ao pedido
function pedir(codigo, quantidade) {
  const produto = procurarProduto(menu, codigo);

  if (!produto) {
    mostrarAviso(`O produto com o codigo ${codigo} nao existe!`);
    return;
  }

  if (!produto.disponivel) {
    mostrarAviso(`O produto ${produto.nome} nao esta disponivel!`);
    return;
  }

  quantidade = Number(quantidade);

  if (!Number.isInteger(quantidade) || quantidade < 1) {
    mostrarAviso("Quantidade invalida!");
    return;
  }

  mostrarAviso("");

  const linhaPedido = pedido.find((item) => item.codigo === produto.codigo);

  if (!linhaPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    linhaPedido.quantidade += quantidade;
  }

  desenharTalao();
}
listaTalao.addEventListener("click", (event) => {
  const acao = event.target.dataset.acao;
  const codigo = event.target.dataset.codigo;

  if (acao === "mais") {
    pedir(Number(codigo), 1);
  } else if (acao === "menos") {
    tirarUm(Number(codigo));
  }
});

// Limpar o talão
function LimparTalao() {
  pedido.splice(0, pedido.length);

  mostrarAviso("");

  desenharTalao();
}

// Mostrar informações dos eventos na consola
document.addEventListener("click", (event) => {
  console.log(event.target, event.type, event.clientX, event.clientY);
});
document.addEventListener("keydown", (event) => {
  if (CAMPOS_DE_ESCREVER.includes(event.target.tagName)){
    return;
    
  }
  switch (event.key.toLowerCase()) {
    case "1":
      pedir(1, 1);
      break;
    case "2":
      pedir(2, 1);
      break;
    case "3":
      pedir(3, 1);
      break;
    case "4":
      pedir(4, 1);
      break;
    case "5":
      pedir(5, 1);
      break;
    case "6":
      pedir(6, 1);
      break;
    case "7":
      pedir(7, 1);
      break;
    case "8":
      pedir(8, 1);
      break;
    case "9":
      pedir(9, 1);
      break;
    case "a":
      pedir(10, 1);
      break;
    case "b":
      pedir(11, 1);
      break;
    case "c":
      pedir(12, 1);
      break;
    case "d":
      pedir(13, 1);
      break;
    case "e":
      pedir(14, 1);
      break;
    case "f":
      pedir(15, 1);
      break;
    case "g":
      pedir(16, 1);
      break;
    case "h":
      pedir(17, 1);
      break;
    case "i":
      pedir(18, 1);
      break;
    case "j":
      pedir(19, 1);
      break;
    case "k":
      pedir(20, 1);
      break;
    case "l":
      pedir(21, 1);
      break;
    case "m":
      pedir(22, 1);
      break;
    case "n":
      pedir(23, 1);
      break;
    case "o":
      pedir(24, 1);
      break;
    case "p":
      pedir(25, 1);
      break;
    case "q":
      pedir(26, 1);
      break;
    case "r":
      pedir(27, 1);
      break;
    case "escape":
      LimparTalao();
      break;
    default:
      mostrarAviso(`A tecla ${event.key} nao esta associada a nenhum produto!`);
      break;
  }
});

// Criar os botões + e -
function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");

  botao.type = "button";
  botao.textContent = simbolo;
  botao.className = "botao botao-pequeno";

  botao.setAttribute("aria-label", descricao);

  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;

  return botao;
}

// Retirar uma unidade do pedido
function tirarUm(codigo) {
  const linhaPedido = pedido.find((item) => item.codigo === Number(codigo));

  if (!linhaPedido) {
    return;
  }

  // Diminuir uma unidade
  linhaPedido.quantidade -= 1;

  // Remover o produto se a quantidade chegar a zero
  if (linhaPedido.quantidade === 0) {
    pedido.splice(pedido.indexOf(linhaPedido), 1);
  }

  mostrarAviso("");

  desenharTalao();
}

// Executar as funções
desenharMenu();
desenharTalao();
