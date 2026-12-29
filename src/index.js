
import connectDB from "../src/db/index.js";
import { app } from "./app.js";

import dotenv from "dotenv";

dotenv.config({
    path: "./.env"
});
const port = Number(process.env.PORT) || 8000;

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server listening at http://localhost:${port}`);
    });
}).catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
