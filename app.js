const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const path = require("path");

app.get("/eventos", (req, res) => {
    try {

        const { data } = req.query

        const dados = fs.readFileSync("./eventos.json", "utf-8");

        let eventos = JSON.parse(dados);

        if (data) {

            eventos = eventos.filter(evento => evento.data.toLowerCase().includes(data.toLowerCase()));
            
        }

        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP:localhost:${PORT}`);
});