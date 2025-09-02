const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const path = require("path");

app.get("/usuarios", (req, res) => {
    try {

        const dados = fs.readFileSync("./usuarios.json", "utf-8");

        let produtos = JSON.parse(dados);

        res.status(200).json(produtos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP:localhost:${PORT}`);
});