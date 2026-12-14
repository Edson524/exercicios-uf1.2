// O Mealheiro para o Carnaval
function pedirNumeroPositivo(pergunta) {
  let numero;
  do {
    const resposta = prompt(pergunta);
    if (resposta === null) return 0;
    numero = Number(resposta);
  } while (!Number.isFinite(numero) || numero <= 0);
  return numero;
}

function diasParaPoupar(objetivo, porDia) {
  let total = 0;
  let dias = 0;
  // Kada dia nu ta djunta un valor na mealheru.
  while (total < objetivo) {
    dias++;
    total += porDia;
    // Kada seti dia, avo ta djunta 500 skudu.
    if (dias % 7 === 0) {
      total += 500;
      console.log(`Semana ${dias / 7}: ${total} escudos`);
    }
  }
  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const resto = dias % 7;
  return `${semanas} semana(s) e ${resto} dia(s)`;
}

const objetivo = pedirNumeroPositivo("Qual é o preço da viagem?");
if (objetivo !== 0) {
  const porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia?");
  if (porDia !== 0) {
    const dias = diasParaPoupar(objetivo, porDia);
    console.log(`Precisam de ${dias} dias: ${semanasEDias(dias)}.`);
  }
}
