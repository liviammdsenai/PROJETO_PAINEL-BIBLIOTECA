const db = require('../config/db');

exports.criar = async ({ titulo, autor, anoPublicacao }) => {
    const [result] = await db.promise().query(
      'INSERT INTO livros (titulo, autor, anoPublicacao) VALUES (?, ?, ?)',
      [titulo, autor, anoPublicacao]
    );
    return result.insertId;
  };

  exports.buscarTodos = async () => {
    const [rows] = await db.promise().query('SELECT * FROM livros');
    return rows;
  };

  exports.buscarPorId = async (id) => {
    const [rows] = await db.promise().query(
      'SELECT * FROM livros WHERE id = ?',
      [id]
    );
    return rows[0];
  };
  
  exports.atualizar = async (id, {titulo,autor,anoPublicacao}) => {
    await db.promise().query(
      'UPDATE livros SET titulo = ?, autor = ?, anoPublicacao = ? WHERE id = ?',
      [titulo,autor,anoPublicacao,id]
    );
  };

  exports.deletar = async (id) => {
    await db.promise().query(
      'DELETE FROM livros WHERE iD =?',
    [id] 
    );
  };