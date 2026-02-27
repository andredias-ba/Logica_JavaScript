const nivel = 'gold';
let desconto = 0;

switch (nivel) {
  case 'platinum':
    desconto += 5; // além do gold e silver
    // falls through
  case 'gold':
    desconto += 3; // além do silver
    // falls through
  case 'silver':
    desconto += 1;
    break;
  default:
    desconto += 0;
}

console.log(desconto); 