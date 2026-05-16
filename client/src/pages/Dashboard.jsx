function Dashboard() {
  return (

    <div className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 p-6">

        <h1 className="text-3xl font-bold text-blue-500 mb-10">
          LearnAI
        </h1>

        <div className="space-y-4">

          <button className="w-full text-left px-4 py-3 rounded-lg bg-blue-600">
            Dashboard
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-800 transition">
            My Videos
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-800 transition">
            AI Notes
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-800 transition">
            Quizzes
          </button>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-10">
          Dashboard 🚀
        </h1>

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">

            <h2 className="text-gray-400">
              Videos Analyzed
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-blue-500">
              24
            </h1>

          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">

            <h2 className="text-gray-400">
              Notes Generated
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-purple-500">
              120
            </h1>

          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">

            <h2 className="text-gray-400">
              Quiz Accuracy
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-pink-500">
              88%
            </h1>

          </div>

        </div>

        {/* Recent Videos */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold mb-8">
            Recent Videos
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center justify-between">

              <div>
                <h3 className="text-xl font-semibold">
                  Operating Systems Full Course
                </h3>

                <p className="text-gray-400 mt-2">
                  AI Summary Generated Successfully
                </p>
              </div>

              <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                View
              </button>

            </div>

            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center justify-between">

              <div>
                <h3 className="text-xl font-semibold">
                  Computer Networks Lecture
                </h3>

                <p className="text-gray-400 mt-2">
                  Flashcards Ready
                </p>
              </div>

              <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                View
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;