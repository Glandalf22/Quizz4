const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'voitures_db'
});

db.connect((err) => {
    if (err) {
        console.error('Erreur de connexion:', err);
        return;
    }
    console.log('Connecté à MySQL');
});

app.post('/add', (req, res) => {
    const { marque, modele, plaque } = req.body;
    const sql = 'INSERT INTO voitures (marque, modele, plaque) VALUES (?, ?, ?)';
    db.query(sql, [marque, modele, plaque], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Voiture ajoutée', id: result.insertId });
    });
});

app.get('/records', (req, res) => {
    const sql = 'SELECT * FROM voitures';
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

app.get('/record/:id', (req, res) => {
    const sql = 'SELECT * FROM voitures WHERE id = ?';
    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ message: 'Voiture non trouvée' });
            return;
        }
        res.json(results[0]);
    });
});

app.put('/update/:id', (req, res) => {
    const { marque, modele, plaque } = req.body;
    const sql = 'UPDATE voitures SET marque = ?, modele = ?, plaque = ? WHERE id = ?';
    db.query(sql, [marque, modele, plaque, req.params.id], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Voiture mise à jour', affectedRows: result.affectedRows });
    });
});

app.delete('/delete/:id', (req, res) => {
    const sql = 'DELETE FROM voitures WHERE id = ?';
    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Voiture supprimée', affectedRows: result.affectedRows });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});

