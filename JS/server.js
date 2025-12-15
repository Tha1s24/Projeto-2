const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Conexão com MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Coloque sua senha se tiver
    database: 'formulario_db'
});

// Conectar ao MySQL
db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err.message);
    } else {
        console.log('Conectado ao MySQL com sucesso!');
    }
});

// Rota para receber dados do formulário
app.post('/enviar', (req, res) => {
    const { nome, cpf, data_nascimento } = req.body;

    const sql = 'INSERT INTO usuarios (cpf, nome, data_nascimento) VALUES (?, ?, ?)';
    db.query(sql, [cpf, nome, data_nascimento], (err, result) => {
        if (err) {
            console.error('Erro ao inserir dados:', err.message);
            res.status(500).json({ sucesso: false, mensagem: 'Erro ao salvar os dados' });
        } else {
            res.status(200).json({ sucesso: true, mensagem: 'Informações salvas com sucesso!' });
        }
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});