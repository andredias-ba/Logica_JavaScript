// 1) Número entre 1 e 3 -> 'Você escolheu o nr X' ; senão 'Número Inválido'
let numero = 2; // ajuste entre 1 e 3 para testar

switch (numero) {
  case 1:
    console.log('Você escolheu o nr 1');
    break; // interrompe para não cair no próximo case
  case 2:
    console.log('Você escolheu o nr 2');
    break;
  case 3:
    console.log('Você escolheu o nr 3');
    break;
  default:
    // default cobre qualquer valor que não seja 1, 2 ou 3
    console.log('Número Inválido');
}
