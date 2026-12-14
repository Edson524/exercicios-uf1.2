// Pidi nomi di formandu ku nota final.
const nome = prompt('Nome do formando:');
const entrada = prompt('Nota final (0 a 20):');
const nota = Number(entrada);

// Verifika si nota sta dretu antis di fazi konta.
if (entrada === null || entrada.trim() === '' || Number.isNaN(nota) || nota < 0 || nota > 20) {
    console.log('A nota tem de ser um número de 0 a 20.');
} else {
    let classificacao;
    if (nota < 10) {
        classificacao = 'Não aprovado';
    } else if (nota < 14) {
        classificacao = 'Suficiente';
    } else if (nota < 16) {
        classificacao = 'Bom';
    } else if (nota < 18) {
        classificacao = 'Muito bom';
    } else {
        classificacao = 'Excelente';
    }
    // Li nu ta mostra rezultadu na konsola.
    const aprovado = nota >= 10;
    const falta = 20 - nota;
    const par = nota % 2 === 0;
    console.log(`Nome: ${nome}`);
    console.log(`Nota: ${nota}`);
    console.log(`Classificação: ${classificacao}`);
    console.log(`Aprovado: ${aprovado}`);
    console.log(`Valores em falta para 20: ${falta}`);
    console.log(`Nota par: ${par}`);
}
