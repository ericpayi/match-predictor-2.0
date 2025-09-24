// src/components/FixtureCard.jsx
export default function FixtureCard({ home, away, date, prediction }) {
  // Determine winner from prediction string for color highlight
  const winner = prediction ? prediction.split(' ')[1].replace('(','').replace(')','') : null

  return (
    <div className="border rounded-2xl p-4 shadow-md bg-white hover:shadow-lg transition-shadow duration-200 flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
      
      {/* Teams */}
      <div className="flex items-center space-x-4">
        <div className={`font-semibold ${winner === home ? 'text-green-600' : ''}`}>{home}</div>
        <div className="text-gray-400 font-medium">vs</div>
        <div className={`font-semibold ${winner === away ? 'text-green-600' : ''}`}>{away}</div>
      </div>

      {/* Date */}
      <div className="text-gray-500 text-sm">{date}</div>

      {/* Prediction */}
      {prediction && (
        <div className="text-indigo-600 font-medium mt-1 md:mt-0">
          {prediction}
        </div>
      )}
    </div>
  )
}
