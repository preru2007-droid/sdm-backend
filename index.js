import express from "express"
import {connectDB} from "./DB.js"
import router from "./routes/productRoute.js"
import cors from "cors"

const app = express()
app.use(express.json())
connectDB()

app.use(cors())

app.use("/api",router)

app.listen(5000, ()=>{
    console.log("express application is running on 5000")
})