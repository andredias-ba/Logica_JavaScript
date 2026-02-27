// 3) Converter média (0..10) para conceitos: MB(9..10), B(6..8), R(3..5), SC(0..2)
let media = 8; // altere para testar: 10, 7, 4, 1 etc.
let conceito;

// Abordagem 1: usar switch em faixas com 'switch(true)'
switch (true) {
  case (media >= 9 && media <= 10):
    conceito = 'MB — Muito Bom';
    break;
  case (media >= 6 && media <= 8):
    conceito = 'B — Bom';
    break;
  case (media >= 3 && media <= 5):
    conceito = 'R — Regular';
    break;
  case (media >= 0 && media <= 2):
    conceito = 'SC — Sem Conceito';
    break;
  default:
    conceito = 'Média inválida (use 0 a 10)';
}

console.log('Média:', media, '| Conceito:', conceito);
