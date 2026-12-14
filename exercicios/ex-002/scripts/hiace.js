// Skodji destinu ku presu di viajen.
const codigo = Number(prompt('Destino: 1 Assomada, 2 Tarrafal, 3 Pedra Badejo, 4 Cidade Velha'));
let destino;
let preco;
switch (codigo) {
    case 1:
        destino = 'Assomada';
        preco = 250;
        break;
    case 2:
        destino = 'Tarrafal';
        preco = 500;
        break;
    case 3:
        destino = 'Pedra Badejo';
        preco = 200;
        break;
    case 4:
        destino = 'Cidade Velha';
        preco = 100;
        break;
    default:
        console.log('Esse destino não existe.');
}
if (destino !== undefined) {
    const entradaIdade = prompt('Idade do passageiro:');
    const entradaHora = prompt('Hora da viagem (0 a 23):');
    const entradaBagagem = prompt('Leva bagagem grande? (s/n)');
    const idade = Number(entradaIdade);
    const hora = Number(entradaHora);
    const bagagem = (entradaBagagem ?? '').trim().toLowerCase();

    // Verifika dadus di pasajeru antis di kalkula presu.
    if (entradaIdade === null || entradaIdade.trim() === '' || Number.isNaN(idade) || !Number.isInteger(idade) || idade < 0) {
        console.log('A idade tem de ser um número inteiro não negativo.');
    } else if (entradaHora === null || entradaHora.trim() === '' || Number.isNaN(hora) || !Number.isInteger(hora) || hora < 0 || hora > 23) {
        console.log('A hora tem de ser um número inteiro de 0 a 23.');
    } else if (bagagem !== 's' && bagagem !== 'n') {
        console.log('A bagagem tem de ser s ou n.');
    } else {
        let tarifa = preco;
        // Mininu ku menus di 5 anu ka ta paga tarifa.
        if (idade < 5) {
            tarifa = 0;
        } else if (idade < 12 || idade >= 65) {
            tarifa = preco / 2;
        }
        const custoBagagem = bagagem === 's' ? 100 : 0;
        const noturna = hora >= 19 || hora < 6;
        const custoNoturno = noturna ? 50 : 0;
        // Soma tarifa ku kustus extra pa atxa total.
        const total = tarifa + custoBagagem + custoNoturno;
        console.log(`Destino: ${destino}`);
        console.log(`Hora: ${hora}h`);
        console.log(`Tarifa: ${tarifa} escudos`);
        console.log(`Bagagem grande: ${bagagem === 's'} (${custoBagagem} escudos)`);
        console.log(`Viagem noturna: ${noturna} (${custoNoturno} escudos)`);
        console.log(`Total: ${total} escudos`);
    }
}
