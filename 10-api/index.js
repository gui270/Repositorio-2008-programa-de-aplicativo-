// importações.
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

// configuração do banco de dados.
const sequelize = new Sequelize('db_projetos', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

// características da tabela no banco de dados.
const cliente = sequelize.define('cliente', {
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false }
});

// configuração da api.
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// cadastrar um novo cliente.
app.post('/clientes', async (req, res) => {
    try {
        const { nome, email, telefone } = req.body;

        if (!nome || !email || !telefone) {
            return res.status(400).json({
                mensagem: 'Nome, email e telefone são obrigatórios.'
            });
        }

        const novoCliente = await cliente.create({ nome, email, telefone });

        return res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso!',
            cliente: novoCliente
        });
    } catch (error) {
        console.error('Erro ao cadastrar cliente:', error);
        return res.status(400).json({
            mensagem: 'Erro ao cadastrar cliente.'
        });
    }
});

// buscar todos os clientes no banco de dados.
app.get('/clientes', async (req, res) => {
    try {
        const todososclientes = await cliente.findAll();
        return res.json(todososclientes);
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
        return res.status(400).json({ mensagem: 'Erro ao buscar clientes!' });
    }
});

// iniciando o servidor e conectando ao banco de dados.
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
        console.log('banco de dados conectado.');
    });
}).catch((error) => {
    console.error('Erro ao conectar ao banco de dados:', error);
});                 




