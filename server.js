import express from "express"
import db from "./src/db/sequelize.js"
import appRouter from "./src/routes/app.router.js"
import errorHandler from "./src/middlewares/errorHandler.js"

const startServer = async () => {
    const app = express()
    app.use(express.json())
     await db.connectToDatabase()

     app.use("/apps", appRouter)

     app.use(errorHandler)

    await db.sequelize.sync({alter: true})
    console.log("The tables are synchronized with the database")



    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Server running on ${port} port`))
}

export default startServer;