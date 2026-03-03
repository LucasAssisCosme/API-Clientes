import express from 'express'
import cors from 'cors'
import { Cliente } from './models/clientes.js'
import { where } from 'sequelize'

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())



//Rotra criação
app.post('/cadastro', function (req, res) {
    const { nome, telefone, atividade } = req.body

    // Validar 
    if (!nome || !telefone || !atividade) {
        return res.status(400).json({ erro: "Preencha os campos corretamente" })

    }


    Cliente.create({ nome, telefone, atividade })
        .then(cliente => {
            res.status(201).json({
                mensagem: "Cliente cadastrado com sucesso",
                cliente,
            })

        })
        .catch(() => {
            res.status(500).json({ erro: "Erro ao cadastrar produto" })
        })

})

//Rota deletar
app.delete('/delete/:id', function(req,res){
    Cliente.destroy({where: {id: req.params.id}})
    .then(linhasAfetadas => {
        if(linhasAfetadas === 0){
            return res.status(400).json({erro: "Cliente não encontrado"})
        }
        res.status(200).send()
    })
     .catch(() => {
    res.status(500).json({erro: "Erro ao deletar o Cliente"})
  })  
})

//Rota Atualizar
app.patch('/atualizar/:id', function(req,res){
  Cliente.update(
    {
        nome: req.body.nome,

        telefone: req.body.telefone,

        atividade: req.body.atividade
    }, 
    
   { where: {id: req.params.id} },
  )
  .then(([linhasAfetadas]) => {
    if(linhasAfetadas === 0){
        return res.status(400).json({erro: "Cliente não encotrado"})
    }
        return res.status(200).json({mensagem: "Cliente atualizado com sucesso"})
  })
  .catch(() => {
    res.status(500).json({erro: "Erro ao atualizar o cliente"})
  })    
})

//Rota leitura
app.get('/', function (req, res) {
    Cliente.findAll()
        .then(clientes => {
            res.status(200).json(clientes)
        })

        .catch(() => {
            res.status(500).json({ erro: "Erro ao buscar cliente" })
        })
})

//escutar
app.listen(port, function () {
    console.log("Servidor rodando");

})