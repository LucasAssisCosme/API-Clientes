import { Sequelize } from "sequelize";

export const sequelize =  new Sequelize ('db_clientes', 'root', 'usbw', {
    host: 'localhost',

    dialect: 'mysql'
})

sequelize
.authenticate()
.then(function(){
    console.log("Conectado com o banco de dados com sucesso")
})
.catch(function(error){
    console.log("Erro ao conectar o banco de dados"+error)
})