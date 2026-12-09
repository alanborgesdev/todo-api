import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "./generated/prisma/client.js";
import { title } from "node:process";

type Todo = {
    id: number;
    title: string;
    done: boolean;
};

const port = 3000;
const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(cors());

app.post("/todos", async (req, res) => {
    const { title, done } = req.body;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).send({ message: "Tarefa inválida" });
    }

    if (done !== undefined && typeof done !== "boolean") {
        return res.status(400).send({ message: "Valor inválido" });
    }

    try {
        await prisma.todo.create({
            data: { title, done },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).send({ message: "Falha ao cadastrar a tarefa" });
    }

    res.status(201).send();
});

app.get("/todos", async (_, res) => {
    try {
        const todos: Todo[] = await prisma.todo.findMany({
            orderBy: { id: "asc" },
        });
        res.status(200).send(todos);
    } catch (error) {
        console.error(error);
        return res.status(500).send({ message: "Falha ao listar as tarefas" });
    }
});

app.delete("/todos/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).send({ message: "ID inválido" });
    }

    try {
        const todo = await prisma.todo.findUnique({ where: { id } });

        if (!todo) {
            return res.status(404).send({ message: "Tarefa não encontrada" });
        }

        await prisma.todo.delete({ where: { id } });
    } catch (error) {
        console.error(error);
        return res.status(500).send({ message: "Falha ao remover a tarefa" });
    }

    res.status(200).send();
});

app.patch("/todos/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { done } = req.body;

    if (Number.isNaN(id)) {
        return res.status(400).send({ message: "ID inválido" });
    }

    if (typeof done !== "boolean") {
        return res.status(400).send({ message: "Valor inválido" });
    }
    try {
        const todo = await prisma.todo.findUnique({ where: { id } });

        if (!todo) {
            return res.status(404).send({ message: "Tarefa não encontrada" });
        }

        await prisma.todo.update({
            where: { id },
            data: { done },
        });
    } catch (error) {
        console.error(error);
        return res
            .status(500)
            .send({ message: "Falha ao atualizar a tarefa" });
    }

    res.status(200).send();
});

app.listen(port, () => {
    console.log(`Servidor em execução em http://localhost:${port}`);
});
