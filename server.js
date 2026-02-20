import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("."));

// 🔐 put your AWS keys here
const client = new BedrockRuntimeClient({
  region: "us-east-1", // keep this
  credentials: {
 accessKeyId: process.env.AWS_ACCESS_KEY_ID,
 secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
}
});

app.post("/ask", async (req, res) => {
  try {
    const userMsg = req.body.message;

  const prompt = `
You are PathPilot AI, a professional career roadmap generator for Indian students.

Respond in clean markdown format using:

## headings
- bullet points
**bold titles**
Clear sections

Structure strictly like:
## 🎯 Career Readiness Score (out of 100)
Give a realistic score based on user profile.

## ⚡ Top 3 Focus Areas (next 30 days)
Clear actionable priorities.

## 🎯 Best Career Options
- ...

## 🏛 Recommended Government Exams
- ...

## 🧠 Required Skills
- ...

## ❗ Skill Gap Analysis
- What skills the user already has
- What important skills are missing
- What to focus next 30 days

## 📅 6 Month Roadmap
Month 1:
- ...
Month 2:
- ...
Month 3:
- ...
Month 4:
- ...
Month 5:
- ...
Month 6:
- ...

## 💻 Suggested Projects
- ...
Keep it clean, readable and practical.

User details:
${userMsg}
`;



    const command = new InvokeModelCommand({
      modelId: "amazon.nova-lite-v1:0",

      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: [{ text: prompt }]
          }
        ],
        inferenceConfig: {
          max_new_tokens: 500
        }
      })
    });

    const response = await client.send(command);
    const decoded = new TextDecoder().decode(response.body);
    const data = JSON.parse(decoded);

    const reply =
      data.output?.message?.content?.[0]?.text ||
      "No response from AI";

    res.json({ reply });

  } catch (err) {
    console.log(err);
    res.json({ reply: "Error connecting to AI" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
