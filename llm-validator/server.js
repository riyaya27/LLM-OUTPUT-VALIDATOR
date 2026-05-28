require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const express = require("express");
const cors = require("cors");
const callOllama = require("./ollama");
const userSchema = require("./validator");

const app = express();
app.use (cors());
app.use(express.json());

app.get("/health",async (req,res)=>{
  return res.status(200).json({message:"AAGGGGG!!!!"})
})

app.post("/generate", async (req, res) => {

  const { prompt } = req.body;

  let attempts = [];

  let finalPrompt = `
Return ONLY valid JSON.

Format:
{
  "name": "string",
  "age": number
}

User Request:
${prompt}
`;

  for (let i = 1; i <= 3; i++) {

    try {

      const rawResponse =
        await callOllama(finalPrompt);

      console.log("RAW:", rawResponse);

      const parsed =
        JSON.parse(rawResponse);

      const validated =
        userSchema.parse(parsed);

      return res.json({
        success: true,
        attempts: i,
        data: validated
      });

    } catch (err) {
console.log(err);
      attempts.push({
        attempt: i,
        error: err.message
      });

      finalPrompt = `
Your previous response was invalid.

Error:
${err.message}

Return ONLY valid JSON.

Format:
{
  "name": "string",
  "age": number
}
`;
    }
  }

  return res.status(400).json({
    success: false,
    attempts
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});