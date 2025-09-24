// src/pages/Home.jsx
import FixtureCard from "../components/FixtureCard"

export default function Home() {
  const fixtures = [
    { home: "Arsenal", away: "Chelsea", date: "2025-09-04", prediction: "2-1 (Arsenal Win)" },
    { home: "Liverpool", away: "Man City", date: "2025-09-05", prediction: "1-2 (Man City Win)" },
    { home: "Tottenham", away: "Everton", date: "2025-09-06", prediction: "3-1 (Tottenham Win)" },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Upcoming Matches & Predictions</h2>
      <div className="space-y-4">
        {fixtures.map((f, i) => (
          <FixtureCard
            key={i}
            home={f.home}
            away={f.away}
            date={f.date}
            prediction={f.prediction}
          />
        ))}
      </div>
    </div>
  )
}
