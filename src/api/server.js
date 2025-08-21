import dotenv from "dotenv";
dotenv.config();
import bodyParser from "body-parser";
import express from "express";
import OpenAI from "openai";
import cors from "cors";
const app = express();

const corsOption = {
  origin: "http://localhost:5173",
};

app.use(cors(corsOption));
app.use(bodyParser.json());

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

app.post("/ask", async (req, res) => {
  const { prompt } = req.body;
  console.log("prompt", prompt);

  try {
    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        {
          role: "user",
          content: prompt,
        },
      ],
    });
    res.json(response.choices[0].message);
  } catch (error) {
    return new Error(error);
  }
});

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:${3000}`);
});
