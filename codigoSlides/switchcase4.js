let idade = NaN;

switch (true) {
  case idade >= 18 && idade < 60:
    console.log('Adulto');
    break;
  case idade >= 60:
    console.log('Idoso');
    break;
  case Number.isNaN(idade):
    console.log('Idade inválida (NaN)');
    break;
  default:
    console.log('Menor de idade');
}
