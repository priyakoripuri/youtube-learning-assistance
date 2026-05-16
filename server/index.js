require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { YoutubeTranscript } = require("youtube-transcript");

const app = express();

app.use(cors());
app.use(express.json());
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp",
});

app.get("/", (req, res) => {
  res.send("Backend Server Running 🚀");
});
app.post("/analyze", async (req, res) => {

  try {

    const { videoUrl } = req.body;

    const transcript = await YoutubeTranscript.fetchTranscript(videoUrl);

    const transcriptText = transcript
      .map((item) => item.text)
      .join(" ")
      .slice(0, 5000);

    const result = await model.generateContent(
  `Summarize this YouTube lecture transcript in simple points:

  ${transcriptText}`
);

const summary = result.response.text();

res.json({
  success: true,
  summary,
});

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch transcript",
    });

  }

});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});