const express = require('express');
const cors = require('cors');
const db = require('./connect_db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;


const produtos = [
  {
    id: 1,
    nome: "Fone Bluetooth Premium",
    descricao: "Fone de ouvido sem fio com qualidade de som excelente",
    preco: 199.90,
    imagem: "https://grupomateus.vtexassets.com/arquivos/ids/4277626-1200-1200?v=638894764984400000&width=1200&height=1200&aspect=true",
    tipo: "fone"
  },
  {
    id: 2,
    nome: "Smartwatch Inteligente",
    descricao: "Relógio inteligente com monitor de saúde e notificações",
    preco: 349.90,
    imagem: "https://cdn.mos.cms.futurecdn.net/FkGweMeB7hdPgaSFQdgsfj-970-80.jpg.webp",
    tipo: "relogio"
  },
  {
    id: 3,
    nome: "Câmera Profissional HD",
    descricao: "Câmera Sony profissional com resolução Full HD e zoom digital",
    preco: 4999.90,
    imagem: "https://pro.sony/s3/2025/01/12102234/1000x700.png",
    tipo: "camera"
  }
];


app.get('/api/produtos', (req, res) => {
  res.json(produtos);
});


app.post('/api/inscricao', (req, res) => {
const { email_inscrito } = req.body;

if (!email_inscrito) {
    return res.status(400).json({ message: 'Informe um email.' });
}

const sql = 'INSERT INTO inscritos (email_inscrito) VALUES (?)';
db.query(sql, [email_inscrito], (err, result) => {
    if (err) {
    if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'Este email já está cadastrado.' });
    }
    console.log(err);
    return res.status(500).json({ message: 'Erro no servidor.' });
    }

    res.json({ message: 'Inscrição realizada com sucesso!' });

});
});


app.get('/api/inscritos', (req, res) => {
  db.query('SELECT * FROM inscritos', (err, rows) => {
    if (err) return res.status(500).json({ message: 'Erro no servidor.' });
    res.json(rows);
});
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
