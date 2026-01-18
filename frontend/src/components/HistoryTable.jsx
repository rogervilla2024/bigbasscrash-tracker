import { useState } from 'react'
import { useRounds } from '../hooks/useStats'
import { getMultiplierClass, getFishCatchLabel, formatDateTime } from '../utils/formatters'

export default function HistoryTable() {
  const [page, setPage] = useState(1)
  const { rounds, total, loading, totalPages } = useRounds(page, 25)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>&#128220;</span> Catch History
        </h2>
        <span className="text-xs text-slate-400">{total.toLocaleString()} total catches</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 text-slate-400">Round</th>
              <th className="text-left py-3 px-4 text-slate-400">Catch Type</th>
              <th className="text-left py-3 px-4 text-slate-400">Multiplier</th>
              <th className="text-left py-3 px-4 text-slate-400">Time</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="py-8 text-center text-slate-500">Loading catches...</td></tr>
            ) : rounds.length === 0 ? (
              <tr><td colSpan={4} className="py-8 text-center text-slate-500">No catches yet</td></tr>
            ) : (
              rounds.map((round, idx) => {
                const catchInfo = getFishCatchLabel(round.crash_multiplier)
                return (
                  <tr key={round.round_id || idx} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-mono text-slate-400">#{round.round_id?.slice(-8)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${catchInfo.badgeClass}`} dangerouslySetInnerHTML={{ __html: `${catchInfo.icon} ${catchInfo.label}` }} />
                    </td>
                    <td className={`py-3 px-4 font-bold font-mono ${getMultiplierClass(round.crash_multiplier)}`}>
                      {round.crash_multiplier?.toFixed(2)}x
                    </td>
                    <td className="py-3 px-4 text-slate-400">{formatDateTime(round.created_at)}</td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded bg-slate-700 text-sm disabled:opacity-50 hover:bg-slate-600 transition-colors"
          >
            Prev
          </button>
          <span className="text-sm text-slate-400">Page {page} of {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded bg-slate-700 text-sm disabled:opacity-50 hover:bg-slate-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
