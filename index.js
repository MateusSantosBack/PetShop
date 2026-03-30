const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

const conectar = mysql.createConnection({
    host: 'localhost',
    database: 'crud_pet',
    user: 'root',
    password: 'senai'
});

conectar.connect((err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("Conectado!");
});

// LISTAR
app.get('/', (req, res) => {
    conectar.query(
        'SELECT * FROM clientes',
        (err, results) => {
            if (err) return res.send('Erro');
            res.render('index', { registros: results });
        }
    );
});

// FORM
app.get('/form', (req, res) => {
    res.render('form');
});

// INSERT
app.post('/adicionar_registro', (req, res) => {
    const { nome, telefone, idade, pet, raca } = req.body;

    const sql = `
        INSERT INTO clientes (nome, telefone, idade, pet, raca)
        VALUES (?, ?, ?, ?, ?)
    `;

    conectar.query(sql, [nome, telefone, idade, pet, raca], (err) => {
        if (err) return res.send('Erro');
        res.redirect('/');
    });
});

// EDITAR
app.get('/editar/:id', (req, res) => {
    conectar.query(
        'SELECT * FROM clientes WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.send('Erro');
            res.render('editar', { registro: result[0] });
        }
    );
});

// UPDATE
app.post('/atualizar', (req, res) => {
    const { id, nome, telefone, idade, pet, raca } = req.body;

    const sql = `
        UPDATE clientes 
        SET nome=?, telefone=?, idade=?, pet=?, raca=?
        WHERE id=?
    `;

    conectar.query(sql, [nome, telefone, idade, pet, raca, id], (err) => {
        if (err) return res.send('Erro');
        res.redirect('/');
    });
});

// DELETE
app.get('/deletar/:id', (req, res) => {
    conectar.query(
        'DELETE FROM clientes WHERE id = ?',
        [req.params.id],
        (err) => {
            if (err) return res.send('Erro');
            res.redirect('/');
        }
    );
});

app.listen(3000, () => {
    console.log("http://localhost:3000");
});