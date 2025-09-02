const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const path = require("path");

app.get("/produtos/:pagina", (req, res) => {
    try {

        const { pagina } = req.params;
        const { qtdPagina } = req.query || 10;

        const dados = fs.readFileSync("./produtos.json", "utf-8");
        let produtos = JSON.parse(dados);

        let qtd = produtos.length;
        let inicio = (pagina - 1) * qtdPagina;
        let fim = pagina * qtdPagina;

        if (pagina * qtdPagina > qtd) {
            return res.status(404).json({ messagem: "Não existe esta página" });
        }

        produtos = produtos.slice(inicio, fim);

        res.status(200).json(produtos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP:localhost:${PORT}`);
});