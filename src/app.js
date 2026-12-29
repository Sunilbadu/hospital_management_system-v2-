import express from "express"
const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
    res.status(200).send("Hospital API is running");
});

//routes import
import adminRouter from './routes/admin.route.js'

//route declare
app.use("/api/v2/admins",adminRouter)


export {app}
