require("dotenv").config();

const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.post("/checkosage", (req, res) => {
    const input = req.body.command
    
    if(input === process.env.ONE){
        return res.json({success: true, image: process.env.ONE1})
    }
    if(input === process.env.TWO){
        return res.json({success: true, image: process.env.TWO1})
    }
    if(input === process.env.TIGA){
        return res.json({success: true, image: process.env.TIGA1})
    }
    if(input === process.env.EMPAT){
        return res.json({success: true, image: process.env.EMPAT1})
    }
    if(input === process.env.LIMA){
        return res.json({success: true, image: process.env.LIMA1})
    }
    if(input === process.env.FLAG){
        return res.json({success: true, image: process.env.FLAG1})
    }
    if(input === process.env.ENAM){
        return res.json({success: true, image: process.env.ENAM1})
    }

    res.json({success: false})
})

app.listen(3000, () => { 
    console.log("Server running")
})