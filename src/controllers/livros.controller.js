const model = require('../models/livros.model');

exports.criar = async (req, res, next) => {
    try {
        const { titulo, autor, anoPublicacao } = req.body;
        console.log(req.body, "req.body");
        console.log({ titulo, autor, anoPublicacao }, "titulo, autor, anoPublicacao");
        const id = await model.criar({ titulo, autor, anoPublicacao });
        res.status(201).json({ id, titulo, autor, anoPublicacao });
    } catch (err) {
        next(err);
    }
};

exports.listar = async (req, res, next) => {
    try {
        const livros = await model.buscarTodos();
        res.json(livros);
    } catch (err) {
        next(err);
    }
};

exports.buscarPorId = async (req, res, next) => {
    try {
        const livros = await model.buscarPorId(req.params.id)
        if (!livros) return res.status(404).json({ erro: 'Livro não encontrado' });
        res.json(livros);
    } catch (err) {
        next(err);
    }
};

exports.atualizar = async (req, res, next) => {
    try{
        const {titulo, autor , anoPublicacao} = req.body;
        await model.atualizar(req.params.id, {titulo,autor,anoPublicacao});
        res.json({mensagem: 'Livro Atualizado'});
        console.log('Livro Atualizado')
    } catch (err) {
      next(err);
    }
};

exports.deletar = async (req, res, next) => {
    try{
      await model.deletar(req.params.id);
      res.json({mensagem: 'Livro Removido'});
    } catch (err) {
      next (err);
    }
};
