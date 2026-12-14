// Pidi anu ku verifika si el e validu.
const entrada = prompt('Introduza um ano:');
const ano = Number(entrada);
if (entrada === null || entrada.trim() === '' || Number.isNaN(ano) || !Number.isInteger(ano) || ano <= 0) {
    console.log('Introduza um ano inteiro positivo.');
} else {
    // Anu bissextu ten 366 dia.
    const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
    const dias = bissexto ? 366 : 365;
    console.log(`Ano: ${ano}`);
    console.log(`Bissexto: ${bissexto}`);
    console.log(`Número de dias: ${dias}`);
}
