import express from 'express'
import { prompt } from './prompt.js';
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.post("/chat", async (req, res)=>{
    const reqQuery = req.body.query;
    if (!reqQuery || Object.keys(reqQuery).length === 0) {
        return res.status(400).json({ error: "Input cannot be empty" });
    }

    const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: JSON.stringify(reqQuery),
    config: prompt
    });
    const text = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    res.status(200).json({
        message: text
    })
    res.send({text})
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})