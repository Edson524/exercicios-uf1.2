// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha

// Mostra kada livru y si el sta disponivel.
function mostrarLivros() {
  for (const livro of livros) {
    const estado = livro.disponivel ? "disponível" : "emprestado";
    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }
}

function contarDisponiveis() {
  let total = 0;
  for (const livro of livros) {
    if (livro.disponivel) total++;
  }
  return total;
}

// Soma pajina di tudu livru.
function totalPaginas() {
  let total = 0;
  for (const livro of livros) {
    total += livro.paginas;
  }
  return total;
}

function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

// Verifika si livru izisti antis di muda si stadu.
function emprestar(titulo) {
  const livro = procurarLivro(titulo);
  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (!livro.disponivel) {
    console.log(`"${titulo}" já está emprestado.`);
  } else {
    livro.disponivel = false;
    console.log(`Emprestaram "${titulo}".`);
  }
}

function devolver(titulo) {
  const livro = procurarLivro(titulo);
  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
  } else if (livro.disponivel) {
    console.log(`"${titulo}" já estava na biblioteca.`);
  } else {
    livro.disponivel = true;
    console.log(`Devolveram "${titulo}".`);
  }
}

function livrosDe(autor) {
  return livros.filter((livro) => livro.autor === autor);
}

mostrarLivros();
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`Total de páginas: ${totalPaginas()}`);
emprestar("Chuva no Fogo");
emprestar("Chuva no Fogo");
emprestar("O Diário de Pedra");
devolver("Contos da Ribeira Grande");
devolver("A Morna do Pescador");
console.log(`Disponíveis: ${contarDisponiveis()} de ${livros.length}`);
console.log(`De Manuel Semedo: ${livrosDe("Manuel Semedo").map((livro) => livro.titulo).join(", ")}`);
console.log(`Livros de antes de 2000: ${livros.filter((livro) => livro.ano < 2000).length}`);
