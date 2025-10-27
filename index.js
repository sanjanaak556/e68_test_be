const express = require("express")
const app = express()
require('dotenv').config()
const connectDb = require('./config/db')
connectDb()
const authroutes = require('./routes/authroutes')
const cors = require('cors')

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
)

app.use(express.json())
app.get('/', (req, res) => {
    res.send("Welcome to student management system")
})

app.use('/api', authroutes)

app.listen(process.env.PORT, () => {
    console.log(`listening at port ${process.env.PORT}`)
})