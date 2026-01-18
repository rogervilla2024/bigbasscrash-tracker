import { getMultiplierClass, getFishCatchLabel } from '../utils/formatters'

export default function LiveFeed({ rounds = [] }) {
  const displayRounds = rounds.slice(0, 20)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>&#128031;</span> Live Catch Feed
        </h2>
        <span className="text-xs text-slate-400">{rounds.length} catches</span>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto scrollbar-hide">
        {displayRounds.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-4">Waiting for catches...</p>
        ) : (
          displayRounds.map((round, idx) => {
            const catchInfo = getFishCatchLabel(round.crash_multiplier)
            return (
              <div
                key={round.round_id || idx}
                className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                  round.isNew ? 'bg-sky-500/20 animate-pulse' : 'bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{catchInfo.icon}</span>
                  <span className="text-xs text-slate-500 font-mono">
                    #{round.round_id?.slice(-6) || idx}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${catchInfo.badgeClass}`}>
                    {catchInfo.label}
                  </span>
                  <span className={`font-bold font-mono ${getMultiplierClass(round.crash_multiplier)}`}>
                    {round.crash_multiplier?.toFixed(2)}x
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Fish Catch Legend */}
      <div className="mt-4 pt-3 border-t border-slate-700/50">
        <p className="text-xs text-slate-500 mb-2">Catch Types:</p>
        <div className="grid grid-cols-3 gap-1 text-xs">
          <div className="flex items-center gap-1">
            <span className="text-orange-400">&#11044;</span>
            <span className="text-slate-400">Small Fry (&lt;1.5x)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">&#11044;</span>
            <span className="text-slate-400">Bass (1.5-3x)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-green-400">&#11044;</span>
            <span className="text-slate-400">Trophy (5-10x)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-cyan-400">&#11044;</span>
            <span className="text-slate-400">Big Bass (10-50x)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-purple-400">&#11044;</span>
            <span className="text-slate-400">Legendary (50x+)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-amber-400">&#11044;</span>
            <span className="text-slate-400">Jackpot (100x+)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
