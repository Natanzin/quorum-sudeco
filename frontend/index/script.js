function cadastrar() {
  const nome = document.getElementById('nome').value;
  const tipo = document.getElementById('tipo').value;

  fetch('/participantes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, tipo })
  })
    .then(res => res.json())
    .then(() => {
      document.getElementById('msg').innerText = 'Cadastrado com sucesso!';
      document.getElementById('nome').value = '';
    });
}