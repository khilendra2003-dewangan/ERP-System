import express from "express"
import dotenv from "dotenv"
import userRouter from "./routes/userRouter.js"

dotenv.config();

const PORT = process.env.PORT || 8000;


const app = express();
app.get("/", (req, res) => {
    res.send("Hello World!");
})

app.use("/api/v1", userRouter);

app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`)
})