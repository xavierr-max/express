import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORTA;

const produtos = [
    {
        id: 1,
        nome: "Pipoca",
        preco: 4.00
    },
    {
        id: 2,
        nome: "Coxinha",
        preco: 5.00
    },
];

app.get('/', (req, res) => {
    try {
        res.status(200).json(produtos);
    } catch (error) {
        res.status(500).json({ erro: error });
    }
});

app.get('/banana', (req, res) => {
    res.send('Hello banana!');
});

app.listen(port, () => {
    console.log(`Example app listening on port http://localcost:${port}`);
});