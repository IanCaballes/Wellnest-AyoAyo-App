import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          MyWebsite
        </h1>

        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Services</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h2 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to My Website
        </h2>

        <p className="text-lg text-gray-600 max-w-xl mb-8">
          A simple landing page built with React and Tailwind CSS.
          Customize this section to introduce your project.
        </p>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

      </main>

      {/* Footer */}
      <footer className="text-center py-6 bg-white text-gray-500">
        <p>© 2026 MyWebsite. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;