import express from "express"
import conexao from "./db.js"

const app = express()
const port = 8000

app.use(express.json())

// BUSCAR TODOS OS CLIENTES OU FILTRAR PELO NOME
app.get('/clientes', async (req, res) => {
    const { nome } = req.query

    try {
        if (nome) {
            const sql = 'select * from tbDadosCliente where nome like ?'
            const [linhas] = await conexao.query(sql, [`%${nome}%`])
            return res.json(linhas)
        }

        const [linhas] = await conexao.query('select * from tbDadosCliente')
        return res.json(linhas)

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensagem: "Erro ao buscar clientes no banco de dados."
        })
    }
})

// BUSCAR CLIENTE PELO CÓDIGO
app.get('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params

    try {
        const [linhas] = await conexao.query(
            'select * from tbDadosCliente where codCli = ?',
            [codCli]
        )

        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado.'
            })
        }

        return res.json(linhas[0])

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensagem: 'Erro ao buscar clientes no banco de dados.'
        })
    }
})

// INSERIR CLIENTE
app.post('/clientes', async (req, res) => {
    const { nome, cpf, email, telCel } = req.body

    try {
        const sql = `insert into tbDadosCliente (nome, cpf, email, telCel) values (?, ?, ?, ?)`

        const [resultado] = await conexao.query(sql, [
            nome, cpf, email, telCel
        ])

        return res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso.',
            registro: {
                codCli: resultado.insertId,
                nome,
                cpf,
                email,
                telCel
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensagem: 'Erro ao cadastrar o cliente.'
        })
    }
})

// ATUALIZAR CLIENTE
app.put('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params
    const { nome, cpf, email, telCel } = req.body

    try {
        const sql = `update tbDadosCliente set nome = ?, cpf = ?, email = ?, telCel = ? where codCli = ?`

        const [resultado] = await conexao.query(sql, [
            nome, cpf, email, telCel, codCli
        ])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado para ser alterado.'
            })
        }

        return res.json({
            mensagem: 'Cliente alterado com sucesso.',
            cliente: {
                codCli: Number(codCli),
                nome,
                cpf,
                email,
                telCel
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensagem: 'Erro ao alterar cliente.'
        })
    }
})

// EXCLUIR CLIENTE
app.delete('/clientes/:codCli', async (req, res) => {
    const { codCli } = req.params

    try {
        const sql = 'delete from tbDadosCliente where codCli = ?'

        const [resultado] = await conexao.query(sql, [codCli])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado para excluir.'
            })
        }

        return res.status(200).json({
            mensagem: 'Cliente excluído com sucesso.'
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensagem: 'Erro ao excluir cliente.'
        })
    }
})

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})