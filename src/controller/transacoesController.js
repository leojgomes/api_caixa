const pool = require('../config/db');

const getTransacao = async(__,res) =>{
try{
    const transacoes = await pool.query('SELECT * FROM db_transacoes');
    res.status(200).json(transacoes.rows);
   }catch(err) {
    console.error('Erro ao buscar transacao', err);
   }
};

// rota criar transação

const createOneTransacao =  async (req, res) => {
    const { descricao, valor, tipo} = req.body;
    try {
        const transacoes = await pool.query(
        'INSERT INTO db_transacoes (descricao, valor, tipo) VALUES ($1, $2, $3) RETURNING *',
    [ descricao, valor, tipo]
    );
    res.status(201).json(transacoes.rows[0]); 
    }catch (err){
        console.error('Erro ao criar um transacao:', err);
        res.status(500).json({error: 'Erro ao criar um transacao' });
    }
};


// Função para obter o saldo total (entradas - saídas)
const getSaldo = async (req, res) => {
    try {
        const result = await pool.query(
             `SELECT
                SUM(CASE WHEN tipo = 'entrada' THEN valor ELSE 0 END) AS entradas,
                SUM(CASE WHEN tipo = 'saida' THEN valor ELSE 0 END) AS saidas,
                (SUM(CASE WHEN tipo = 'entrada' THEN valor ELSE 0 END) - SUM(CASE WHEN tipo = 'saida' THEN valor ELSE 0 END)) AS saldo
            FROM db_transacoes;` 
        );
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error('Erro ao calcular saldo:', err);
        res.status(500).json({ error: 'Erro ao calcular saldo' });
    }
};

module.exports = {
    getTransacao,
    createOneTransacao,
    getSaldo
};