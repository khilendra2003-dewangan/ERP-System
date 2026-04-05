import express from "express"
import dotenv from "dotenv"

dotenv.config();

const PORT = process.env.PORT || 8000;


const app = express();
app.get("/", (req, res) => {
    res.send("Hello World!");
})


app.listen(PORT, () => {
    console.log(`your server is running on http://localhost:${PORT}`)
})