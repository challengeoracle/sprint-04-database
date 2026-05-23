require("dotenv").config(); // Carrega as variáveis do arquivo .env
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Ela faz o Express servir o index.html, style.css e app.js automaticamente
app.use(express.static("front"));

// Puxa a string de conexão direto do ambiente
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db, agendamentos;

// Conecta ao MongoDB Atlas assim que o servidor inicia
async function conectarBanco() {
    try {
        await client.connect();
        db = client.db("medix_nosql");
        agendamentos = db.collection("agendamentos");
        console.log("-> Conectado com sucesso ao MongoDB Atlas! DB: medix_nosql");
    } catch (err) {
        console.error("Erro ao conectar no MongoDB:", err);
    }
}
conectarBanco();

// READ: Listar ou buscar agendamentos
app.get("/api/agendamentos", async (req, res) => {
    try {
        const query = {};
        if (req.query.busca) {
            const termo = req.query.busca;
            query.$or = [{ "paciente.nome": { $regex: termo, $options: "i" } }, { especialidade: { $regex: termo, $options: "i" } }];
        }
        const lista = await agendamentos.find(query).toArray();
        res.json(lista);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE: Inserir novo agendamento
app.post("/api/agendamentos", async (req, res) => {
    try {
        const novoDoc = {
            paciente: {
                usuario_id: Math.floor(Math.random() * 100),
                nome: req.body.paciente.nome,
                cpf: req.body.paciente.cpf,
                alergias: [],
            },
            medico: { usuario_id: 6, nome: req.body.medico.nome },
            tipo: req.body.tipo,
            status: req.body.status,
            especialidade: req.body.especialidade,
            data_hora_inicio: new Date().toISOString(),
        };
        const resultado = await agendamentos.insertOne(novoDoc);
        res.status(201).json({ _id: resultado.insertedId, ...novoDoc });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE: Atualizar agendamento existente
app.put("/api/agendamentos/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const dadosAtualizados = {
            "paciente.nome": req.body.paciente.nome,
            "paciente.cpf": req.body.paciente.cpf,
            "medico.nome": req.body.medico.nome,
            especialidade: req.body.especialidade,
            tipo: req.body.tipo,
            status: req.body.status,
        };
        await agendamentos.updateOne({ _id: new ObjectId(id) }, { $set: dadosAtualizados });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE: Deletar agendamento
app.delete("/api/agendamentos/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await agendamentos.deleteOne({ _id: new ObjectId(id) });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Usa a porta do .env ou assume a 3000 como fallback
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend rodando em http://localhost:${PORT}`));
