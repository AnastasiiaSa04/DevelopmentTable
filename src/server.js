import express from "express"
import db from "./db/sequelize.js"
import appRouter from "./routes/app.router.js"
import errorHandler from "./middlewares/errorHandler.js"

const startServer = async () => {
    const app = express()
    app.use(express.json())
     await db.connectToDatabase()

     app.use("/apps", appRouter)

     app.use(errorHandler)

    await db.sequelize.sync({alter: true})
    console.log("notFound.js")



    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Server running on ${port} port`))
}

export default startServer;