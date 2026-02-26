const express = require('express');
const app = express();

let produtos = [
    { id: "1", nome: "Teclado Mecânico", preco: 250 },
    { id: "2", nome: "Mouse Gamer", preco: 150 },
    { id: "3", nome: "Monitor 144hz", preco: 1200 }
];

// Rota DELETE para remover um produto (Enunciado)
app.delete('/produtos/:id', (req, res) => {
    const { id } = req.params;

    // 1. Localizar o índice do produto no array
    const index = produtos.findIndex(p => p.id === id);

    // Verificação de segurança: se o produto não existir
    if (index === -1) {
        return res.status(404).send("Produto não encontrado para remoção.");
    }

    // 2. Remover produto do array (Requisito 1)
    // O splice(índice, quantidade) remove o item naquela posição
    produtos.splice(index, 1);

    // 3. Retornar mensagem de sucesso (Requisito 2)
    res.send("Produto removido com sucesso!");
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));