const dia = 1;
let diaUtil;

switch (dia) {
  case 1:
  case 7:
      diaUtil = 'Final de Semana';
      break;
  case 2:
  case 3:
  case 4:
  case 5:
  case 2:
     diaUtil = 'Vamos trabalhar meu povo!';
      break;
  default:
      diaUtil = 'Valor inválido';
}

console.log(diaUtil); 
