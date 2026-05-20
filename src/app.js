const express = require ('express');
const cors = require ('cors');
require('dotenv').config();

const livrosRoutes = require ('./routes/livros.routes');

// cria a requisição para A AUTENTICAÇÃO  
const autenticacaoRoutes = require('./routes/autenticacao.routes');

// cria a requisição para LISTAR, CRIAR, EDITAR E EXCLUIR USUÁRIOS
const usuariosRoutes = require ('./routes/usuarios.routes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/livros', livrosRoutes);

// usa a requisição para A AUTENTICAÇÃO  
app.use('/autenticacao', autenticacaoRoutes);

// usa a requisição para LISTAR, CRIAR, EDITAR E EXCLUIR USUÁRIOS
app.use('/usuarios', usuariosRoutes);

app.use(errorMiddleware);

module.exports = app;