const model = require('../models/usuarios.model');

exports.criar = async (req, res, next) => {
    try {
        const { email, senha } = req.body;
        console.log(req.body, "req.body");
        console.log({ email, senha }, "email, senha");
        const id = await model.criar({ email, senha });
        res.status(201).json({ email, senha });
    } catch (err) {
        next(err);
    }
};

exports.listar = async (req, res, next) => {
    try {
        const usuarios = await model.buscarTodos();
        res.json(usuarios);
    } catch (err) {
        next(err);
    }
};

exports.atualizar = async (req, res, next) => {
    try{
        const {email, senha} = req.body;
        await model.atualizar(req.params.id, {email, senha});
        res.json({mensagem: 'Usuário Atualizado'});
        console.log('Usuário Atualizado')
    } catch (err) {
      next(err);
    }
};

exports.deletar = async (req, res, next) => {
    try{
      await model.deletar(req.params.id);
      res.json({mensagem: 'Usuário Removido'});
    } catch (err) {
      next (err);
    }
};