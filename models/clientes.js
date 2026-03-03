import { DataTypes } from "sequelize";
import { sequelize } from "./banco.js";

export const Cliente = sequelize.define('cliente', {
    nome: {
     type: DataTypes.STRING,

     allowNull: false,
    },
    telefone: {
        type: DataTypes.CHAR,

        allowNull: false,
    },
    atividade: {
        type: DataTypes.BOOLEAN,

        allowNull: false
    },
})

Cliente.sync({force: false})