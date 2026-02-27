
  // Aguarda o DOM estar pronto (segurança quando o script fica no <head>)
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastro');
    const inputNome = document.getElementById('nome');
    const inputData = document.getElementById('dataNascimento');
    const resultado = document.getElementById('resultado');

    form.addEventListener('submit', (event) => {
      event.preventDefault(); // evita recarregar a página

      // Captura os valores digitados
      const nome = inputNome.value.trim();
      const dataISO = inputData.value; // formato ISO: "YYYY-MM-DD"

      // Formatação amigável da data (DD/MM/YYYY)
      const [yyyy, mm, dd] = dataISO.split('-');
      const dataFormatada = `${dd}/${mm}/${yyyy}`;

      // Exibir no console e na página
    //  console.log({ nome, dataNascimentoISO: dataISO, dataNascimentoBR: dataFormatada });
      console.log( nome, dataISO);

    /*  resultado.style.color = 'green';
      resultado.innerHTML = `
        <strong>Dados recebidos:</strong><br>
        Nome: ${nome}<br>
        Data de nascimento: ${dataFormatada}
      `;
*/
      // Se quiser limpar os campos após processar:
      // form.reset();
    });
  });
