// src/App.jsx
import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Leaderboard from "./pages/Leaderboard"

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-indigo-600 text-white p-4 shadow-md flex justify-between">
        <h1 className="text-lg font-bold">⚽ Match Predictor 2.0</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/leaderboard" className="hover:underline">
            Leaderboard
          </Link>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
