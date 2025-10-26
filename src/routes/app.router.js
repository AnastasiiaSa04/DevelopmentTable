import {Router} from "express"
import App from "../db/models/app.js"

const appRouter = Router();

appRouter.get("/", async (req, res, next) => {
    try {
        const apps = await App.findAll();
        res.json(apps)
    } catch(error) {
        next (error)
    }
})

appRouter.post("/", async (req, res, next) => {
    try{
    const {name, size} = req.body;
    if (!name || !size) {
        error.statusCode(400);
        throw err;
    }
    const newApp = await App.create({name, size})
        res.status(201).json(newApp)
    
} catch (error) {
    next (error)
}
});

export default appRouter;