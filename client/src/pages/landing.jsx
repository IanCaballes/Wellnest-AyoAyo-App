
import Navbar from "../components/navbar";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to MyWebsite
        </h1>

        <p className="text-gray-600 text-lg max-w-xl mb-8">
          A simple landing page built with React and Tailwind CSS.
          Start building your website here!
        </p>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

      </main>

      <footer className="text-center py-6 text-gray-500">
        © 2026 MyWebsite. All rights reserved.
      </footer>

    </div>
  );
}

export default Home;