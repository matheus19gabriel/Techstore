const mysql = require('mysql2');

const db = mysql.createConnection({
host: 'localhost',
user: 'root',
password: 'c1r2a3z4y5',
database: 'Techstore'
});

db.connect(err => {
if (err) {
    console.log('Erro ao conectar no banco:', err);
} else {
    console.log('Conectado ao MySQL com sucesso!');
}
});

module.exports = db;
