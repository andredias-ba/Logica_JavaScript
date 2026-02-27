// 2) Positivo vai para A; negativo vai para B; mostrar os dois
let valor = -13; // altere este valor para testar
let A ;    
let B ;

if (valor >= 0) { // incluindo zero como não-negativo; ajuste se quiser tratar zero separadamente
  A = valor;     // guarda em A quando for positivo (ou zero)
} else {
  B = valor;     // guarda em B quando for negativo
}

console.log('A =', A);
console.log('B =', B);
