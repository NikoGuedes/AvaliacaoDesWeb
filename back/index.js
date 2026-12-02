/* npm install express
npm install cors */
/* cd back */ 
import express from 'express'
import db from './repository/index.js'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

// C - CRIAR
app.post("/api/v1/movimentacoes", (req, res) => {
    const { id, produto, tipo, quantidade, responsavel} = req.body

    if (!id || !produto || !tipo || !quantidade || !responsavel) {
        res.send({ message: "Envie todos os dados necessários!" })
        return
    }
    if (tipo !="entrada" && tipo !="saida") {
        res.send({ message: "Tipo de movimentação inválido!" })
        return
    }
    if (quantidade <= 0) {
        res.send({ message: "Quantidade inválida!" })
        return
    }

    db.push({ id, produto, tipo, quantidade, responsavel })

    res.send({ message: "movimentação criada com sucesso" })
})

// R - BUSCAR TODOS
app.get("/api/v1/movimentacoes", (req, res) => { /*copilot mais atrapalha do que ajuda fdp*/
    res.send({ movimentacoes: db })
})

// R - BUSCAR POR ID
app.get("/api/v1/movimentacoes/:id", (req, res) => {
    const id = req.params.id

    const movimentacao = db.find(movimentacao => movimentacao.id == id)

    if (!movimentacao) {
        res.send({ message: "Movimentação não encontrada" })
        return
    }

    res.send({ movimentacao })

})


    




// U - ALTERAR
app.put("/api/v1/movimentacoes/:id", (req, res) => {
    const id = req.params.id
    const movimentacao = db.find(movimentacao => movimentacao.id == id)

    if (!movimentacao) {
        res.send({ message: "Movimentação não encontrada" })
        return
    }
    movimentacao.produto = produto
    movimentacao.tipo = tipo
    movimentacao.quantidade = quantidade
    movimentacao.responsavel = responsavel

    res.send({ message: "Movimentação alterada com sucesso" })
})

// D - DELETAR
app.delete("/api/v1/movimentacoes/:id", (req, res) => {
    const id = req.params.id

    const indice = db.findIndex(p => p.id == id)

    if (indice == -1) {
        res.send({ message: "Movimentação não encontrada" })
        return
    }

    db.splice(indice, 1) 

    res.send({ message: "Movimentação deletada com sucesso" })
})

app.listen(3000, () => {
    console.log("servidor rodando na porta 3000")
})
