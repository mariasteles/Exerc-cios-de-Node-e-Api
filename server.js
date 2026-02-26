const express = require('express');
const app = express();

const PORT = 3000;

// Rota GET /sobre                                                                                                                                                                                                        
app.get('/sobre', (req, res) => {
  res.send('Sistema: Meu Sistema Incrível\nDesenvolvedor: Seu Nome Aqui');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});