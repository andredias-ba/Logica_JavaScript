// 2) Preço da fruta escolhida ou mensagem 'não vendemos'
let fruta = 'maca'; // valores aceitos: 'maca', 'morango', 'jaca', 'melancia'
let preco;

// Normalizamos a string para minúsculas para evitar diferenças de digitação
switch (fruta.toLowerCase()) {
  case 'maca':
  case 'maçã': // aceita acento também
    preco = 2.00;
    console.log('Maçã custa R$ ' + preco.toFixed(2));
    break;
  case 'morango':
    preco = 4.00;
    console.log('Morango custa R$ ' + preco.toFixed(2));
    break;
  case 'jaca':
    preco = 3.00;
    console.log('Jaca custa R$ ' + preco.toFixed(2));
    break;
  case 'melancia':
    preco = 5.00;
    console.log('Melancia custa R$ ' + preco.toFixed(2));
    break;
  default:
    // nenhuma opção acima casou
    console.log('Não vendemos a fruta ' + fruta + '.');
}
