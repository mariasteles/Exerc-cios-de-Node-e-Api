const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Nosso "banco de dados" inicial
let livros = [
    { id: "1", titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954 },
    { id: "2", titulo: "1984", autor: "George Orwell", ano: 1949 }
];

// --- ROTAS ---

// 1. GET /livros - Listar todos
app.get('/livros', (req, res) => {
    res.json(livros);
});

// 2. GET /livros/:id - Buscar um livro específico
app.get('/livros/:id', (req, res) => {
    const { id } = req.params;
    const livro = livros.find(l => l.id === id);
    
    if (!livro) return res.status(404).send("Livro não encontrado.");
    res.json(livro);
});

// 3. POST /livros - Cadastrar novo livro
app.post('/livros', (req, res) => {
    const { titulo, autor, ano } = req.body;
    const novoLivro = {
        id: String(livros.length + 1), // Gera um ID simples
        titulo,
        autor,
        ano
    };
    livros.push(novoLivro);
    res.status(201).json(novoLivro);
});

// 4. PUT /livros/:id - Atualizar um livro (Dica: findIndex)
app.put('/livros/:id', (req, res) => {
    const { id } = req.params;
    const index = livros.findIndex(l => l.id === id);

    if (index === -1) return res.status(404).send("Livro não encontrado para atualizar.");

    // Atualiza mantendo o ID
    livros[index] = { id, ...req.body };
    res.json(livros[index]);
});

// 5. DELETE /livros/:id - Remover um livro
app.delete('/livros/:id', (req, res) => {
    const { id } = req.params;
    const index = livros.findIndex(l => l.id === id);

    if (index === -1) return res.status(404).send("Livro não encontrado.");

    livros.splice(index, 1);
    res.send("Livro removido com sucesso!");
});

app.listen(3000, () => console.log("API Biblioteca rodando na porta 3000"));