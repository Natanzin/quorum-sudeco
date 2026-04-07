const express = require('express');
const bodyParser = require('body-parser');
const ADODB = require('node-adodb');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Caminho do banco (ajuste depois)
const connection = ADODB.open(
  'Provider=Microsoft.ACE.OLEDB.12.0;Data Source=./database/quorum.accdb;'
);

// Cadastrar participante
app.post('/participantes', async (req, res) => {
  const { nome, tipo } = req.body;

  try {
    await connection.execute(
      `INSERT INTO participantes (nome, tipo, data_hora) VALUES ('${nome}', '${tipo}', NOW())`
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Dashboard
app.get('/dashboard', async (req, res) => {
  try {
    const dados = await connection.query('SELECT * FROM participantes');
    const total = dados.length;
    const conselheiros = dados.filter(p => p.tipo === 'conselheiro').length;
    const status = conselheiros >= 7 ? 'PODE COMEÇAR' : 'AGUARDANDO';

    res.json({ total, conselheiros, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
