import { DataTypes } from "sequelize";
import db from "../sequelize.js";

const App = db.sequelize.define("App", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING(20),
        allowNull: false,
    },
    size: {
        type:DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
},{
    tableName: "apps",
    timestamps: false
});

export default App;