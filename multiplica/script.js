document.getElementById('form-media').addEventListener('submit', function(e){
  e.preventDefault();

  const n1 = parseFloat(document.getElementById('nota1').value);
  const n2 = parseFloat(document.getElementById('nota2').value);
  const out = document.getElementById('resultado');

  if (isNaN(n1) || isNaN(n2)) {
    out.textContent = 'Resultado: preencha as duas notas.';
    return;
  }

  const media = (n1 + n2) / 2;

  // 🟢 limiar de aprovação: 6.0 (ajuste aqui se sua escola usar 5.0, por ex.)
  const limiar = 6.0;
  const aprovado = media >= limiar;

  // Monta o HTML com selo colorido
  out.innerHTML = `
    Resultado: ${media.toFixed(1)}
    <span class="badge ${aprovado ? 'ok' : 'no'}">
      ${aprovado ? 'APROVADO' : 'REPROVADO'}
    </span>
  `;
});

