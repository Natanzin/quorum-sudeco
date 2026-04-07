function atualizar() {
  fetch('/dashboard')
    .then(res => res.json())
    .then(data => {
      document.getElementById('total').innerText = data.total;
      document.getElementById('conselheiros').innerText = data.conselheiros;
      document.getElementById('status').innerText = data.status;

      const statusEl = document.getElementById('status');

      if (data.status === 'PODE COMEÇAR') {
        statusEl.style.color = 'green';
      } else {
        statusEl.style.color = 'red';
      }
    });
}

setInterval(atualizar, 3000);
atualizar();
