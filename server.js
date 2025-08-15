import express from 'express'
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

const app = express()
app.use(express.json())


app.post('/usuarios', async (req, res) => {

    await prisma.user.create({
        data: {
            email: req.body.email,

            name: req.body.name,

            password: req.body.password
        }
    })

    res.status(201).json(req.body)
})

app.get('/usuarios', async (req, res) => {
    try {
        const users = await prisma.user.findMany()
    res.json(users);
    } catch (error) {
        res.status(500).json({error: 'erro ao buscar usuarios'})
    }
});

app.put('/usuarios/:id', async (req, res) => {

    await prisma.user.update({
        where: {
            id: req.params.id
        },

        data: {
            email: req.body.email,

            name: req.body.name,

            password: req.body.password
        }
    })

    res.status(201).json(req.body)
}) 

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(201).json({ message: 'Usuario deletado com sucesso.'})
})

app.listen(3000)


