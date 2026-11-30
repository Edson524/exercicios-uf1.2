const DESCONTO_CARTAO = 5;
const menu = [
  {
    codigo: 1,
    nome: "cafe Expresso",
    preco: 50,
  },
  {
    codigo: 2,
    nome: "cha",
    preco: 80,
  },
  {
    codigo: 3,
    nome: "Capuccino",
    preco: 50,
  },
  {
    codigo: 4,
    nome: "Latte",
    preco: 150,
  },
];
function procurarProduto(menu, codigo) {
  //funcao find procura no array o primeiro elemento que satisfaca a condicao
  return menu.find((item) => item.codigo === codigo);
}
function textoMenu() {
  //funcao map do array serve para percorer o array inteiro
  const opcoes = menu.map((item) => `${item.codigo}${item.nome}${item.preco}`);
  return `Escolha um produto digitando o codigo: \n ${opcoes.join("\n")}`;
}
function pedirQuantidade(produto) {
  let quantidade = 0;
  do {
    const resposta = prompt(`Insira Quantidade do ${produto.nome}:`);
    if (resposta === 0 || resposta == null) {
      return 0;
    }
    quantidade = Number(resposta);
  } while (isNaN(quantidade) || quantidade < 1);
  return quantidade;
}
function acrescentarPedido(pedido, produto, quantidade) {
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
    pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
  }
}

function calcularTotal(pedido) {
  let total = 0;
  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }
  console.log(total)
  return total;
}
function mostrarTalao(pedido, desconto) {
  console.log("=====Cafe Morabeza======");
  console.log(pedido)
  for (const itemPedido of pedido) {
    console.log (
      `${itemPedido.nome} \n \t 
            ${itemPedido.quantidade} \n \t x 
            ${itemPedido.preco} \t\t 
            ${itemPedido * itemPedido.quantidade} ECV `);
  }
  const subTotal = calcularTotal(pedido);
  console.log(`Subtotal: ${subTotal} ECV`);

  if (desconto > 0) {
    const totalAPagar = (subTotal -= subTotal * (desconto / 100));
    console.log(`Desconto: ${desconto}%`);
    console.log(`Total a pagar: ${totalAPagar} ECV`);
  }
}

const pedido = [];
let codigo = prompt(textoMenu());
while (codigo != "0" && codigo != null) {
  const produto = procurarProduto(menu, Number(codigo));

  if (!produto)
    console.log(
      `O produto como o codigo ${codigo} nao existe! Insira um novo codigo`,
    );
  else {
    const quantidade = pedirQuantidade(produto);
    if (quantidade > 0) {
      acrescentarPedido(pedido, produto, quantidade);
    }
  }
  codigo = prompt(textoMenu());
}

if (pedido.length === 0) {
  console.log("Nenhum pedido registado! Nada a p[agar");
} else {
  const cartao = Number(
    prompt(
      `Deseja aplicar o desconto no cartao? \n 1-sim \n 2-nao \n 3-Insira o codigo`,
    ),
  );

  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, DESCONTO_CARTAO);
  } else {
    mostrarTalao(pedido, 0);
  }


  
}
