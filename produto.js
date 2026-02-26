const express = require('express');
const app = express();

// Middleware obrigatório para receber dados via JSON (Requisito 1)
app.use(express.json());

let produtos = [
    { id: "1", nome: "Teclado Mecânico", preco: 250 },
    { id: "2", nome: "Mouse Gamer", preco: 150 }
];

// Rota PUT para atualizar um produto
app.put('/produtos/:id', (req, res) => {
    const { id } = req.params;
    const novosDados = req.body; // Dados vindos do corpo da requisição (JSON)

    // 1. Encontrar a posição (índice) do produto no array
    const index = produtos.findIndex(p => p.id === id);

    // 2. Verificar se o produto existe
    if (index === -1) {
        return res.status(404).send("Produto não encontrado para atualização.");
    }

    // 3. Atualizar o produto existente (Requisito 2)
    // Mantemos o ID original e espalhamos os novos dados
    produtos[index] = { id, ...novosDados };

    // 4. Retornar o produto atualizado (Requisito 3)
    res.json(produtos[index]);
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));