import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Home() {
    const [videoUrl, setVideoUrl] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const validateYouTubeUrl = (url) => {
  return url.includes("youtube.com") || url.includes("youtu.be");
    };
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
            {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-500">
          LearnAI
        </h1>

        <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-6xl font-bold max-w-4xl leading-tight">
          Turn YouTube Videos Into
          <span className="text-blue-500"> Smart Notes </span>
          with AI
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl text-lg">
          Paste any educational YouTube video and instantly generate
          AI summaries, flashcards, quizzes, and revision notes.
        </p>

        {/* Input Box */}
        <div className="mt-10 flex w-full max-w-2xl">

                <input
        type="text"
        placeholder="Paste YouTube video link..."
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        className="flex-1 px-5 py-4 rounded-l-xl bg-gray-900 border border-gray-700 outline-none"
      />

          <button
  onClick={async () => {

    if (!videoUrl) {
      setMessage("❌ Please enter YouTube URL");
      return;
    }

    if (!validateYouTubeUrl(videoUrl)) {
      setMessage("❌ Invalid YouTube link");
      return;
    }

    try {

  const response = await axios.post(
    "http://localhost:5000/analyze",
    {
      videoUrl,
    }
  );

  setMessage("✅ AI summary generated");

  console.log(response.data.summary);

  setTimeout(() => {
    navigate("/dashboard");
  }, 1500);

} catch (error) {

  console.log(error);

  setMessage("❌ Backend connection failed");

}

  }}
  className="bg-blue-600 px-8 rounded-r-xl hover:bg-blue-700 transition"
>
  Analyze
</button>

        </div>
    {message && (
  <p className="mt-6 text-lg text-gray-300 text-center">
    {message}
  </p>
)}
      </section>
            {/* Features Section */}
      <section className="px-10 py-24">

        <h2 className="text-4xl font-bold text-center mb-16">
          Powerful AI Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">

            <h3 className="text-2xl font-semibold mb-4">
              AI Summaries
            </h3>

            <p className="text-gray-400">
              Generate concise and smart summaries from long
              educational videos instantly.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">

            <h3 className="text-2xl font-semibold mb-4">
              Quiz Generator
            </h3>

            <p className="text-gray-400">
              Automatically create MCQs and practice quizzes
              from video content using AI.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">

            <h3 className="text-2xl font-semibold mb-4">
              Smart Flashcards
            </h3>

            <p className="text-gray-400">
              Quickly revise concepts with AI-generated
              flashcards and important notes.
            </p>

          </div>

        </div>

      </section>
            {/* Stats Section */}
      <section className="px-10 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center">

            <h1 className="text-5xl font-bold text-blue-500">
              10K+
            </h1>

            <p className="text-gray-400 mt-3">
              Videos Analyzed
            </p>

          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center">

            <h1 className="text-5xl font-bold text-purple-500">
              5K+
            </h1>

            <p className="text-gray-400 mt-3">
              Active Students
            </p>

          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center">

            <h1 className="text-5xl font-bold text-pink-500">
              50K+
            </h1>

            <p className="text-gray-400 mt-3">
              AI Notes Generated
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}


export default Home;