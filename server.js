const express = require("express")
const multer = require("multer")
const { exec } = require("child_process")
const fs = require("fs")

const app = express()
const upload = multer({ dest: "uploads/" })

app.post("/convert", upload.single("file"), (req, res) => {
    const input = req.file.path
    const output = input + ".mp3"
    const command = `ffmpeg -i ${input} -b:a 192k ${output}`

    exec(command, (error) => {
        if (error) return res.status(500).send("Conversion error")

        res.download(output, "converted.mp3", () => {
            fs.unlinkSync(input)
            fs.unlinkSync(output)
        })
    })
})

app.listen(3000, () => console.log("Server running on port 3000"))