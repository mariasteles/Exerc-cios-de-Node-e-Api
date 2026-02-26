const express = require('express');
const app = express();
const port = 3000;

// Simulando um banco de dados de produtos
const produtos = [
    { id: "1", nome: "Teclado Mecânico", preco: 250 },
    { id: "2", nome: "Mouse Gamer", preco: 150 },
    { id: "3", nome: "Monitor 144hz", preco: 1200 }
];

// Rota GET com parâmetro de rota (:id)
app.get('/produtos/:id', (req, res) => {
    // 1. Capturar o id enviado na URL
    const { id } = req.params;

    // 2. Buscar o produto no "banco de dados"
    const produtoEncontrado = produtos.find(p => p.id === id);

    // 3. Verificar se o produto existe
    if (!produtoEncontrado) {
        // Se não existir, retorna erro 404 conforme o requisito
        return res.status(404).send("Produto não encontrado");
    }

    // Se existir, retorna o produto encontrado
    res.json(produtoEncontrado);
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});