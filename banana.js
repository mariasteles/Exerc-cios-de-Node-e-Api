const express = require('express');
const cors = require('cors'); // Instale com: npm install cors
const app = express();

app.use(cors()); // Permite que o Front-end acesse o Back-end
app.use(express.json());

let produtos = [
    { id: "1", nome: "Teclado Mecânico", preco: 250 },
    { id: "2", nome: "Mouse Gamer", preco: 150 }
];

// Rota GET para listar tudo (Exigida pelo exercício)
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));