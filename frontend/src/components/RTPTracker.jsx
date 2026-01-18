import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import GAME_CONFIG from '../config/gameConfig'

export default function RTPTracker() {
  const [rtpData, setRtpData] = useState({ last100: null, last500: null, last1000: null })
  const [loading, setLoading] = useState(true)
  const THEORETICAL_RTP = GAME_CONFIG.rtp

  useEffect(() => {
    const fetchRTPData = async () => {
      try {
        const [r100, r500, r1000] = await Promise.all([
          fetch(`${GAME_CONFIG.apiUrl}/api/stats/recent?limit=100`).then(r => r.json()),
          fetch(`${GAME_CONFIG.apiUrl}/api/stats/recent?limit=500`).then(r => r.json()),
          fetch(`${GAME_CONFIG.apiUrl}/api/stats/recent?limit=1000`).then(r => r.json()),
        ])

        const calculateRTP = (stats) => {
          if (!stats?.avg_multiplier) return 0
          const under2xPct = stats.under_2x_pct || 52
          return Math.min(Math.max((100 - under2xPct) * 2 + 3, 90), 100)
        }

        setRtpData({
          last100: calculateRTP(r100),
          last500: calculateRTP(r500),
          last1000: calculateRTP(r1000),
        })
      } catch (e) {
        console.error('Failed to fetch RTP:', e)
      } finally {
        setLoading(false)
      }
    }

    fetchRTPData()
    const interval = setInterval(fetchRTPData, 30000)
    return () => clearInterval(interval)
  }, [])

  const chartData = [
    { name: '100', rtp: rtpData.last100 },
    { name: '500', rtp: rtpData.last500 },
    { name: '1000', rtp: rtpData.last1000 },
  ].filter(d => d.rtp)

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <span>&#128200;</span> RTP Analysis
      </h2>

      {/* RTP Warning */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-lg p-3 mb-4 text-sm">
        <div className="flex items-start gap-2">
          <span>&#9888;</span>
          <div>
            <p className="text-amber-400 font-semibold">Lower RTP Warning</p>
            <p className="text-amber-200/70 text-xs mt-1">
              Big Bass Crash theoretical RTP is {THEORETICAL_RTP}% - lower than Aviator (97%) and Spaceman (96.5%).
              This means higher expected losses over time.
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center text-slate-500">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <RTPCard label="Last 100" rtp={rtpData.last100} theoretical={THEORETICAL_RTP} />
            <RTPCard label="Last 500" rtp={rtpData.last500} theoretical={THEORETICAL_RTP} />
            <RTPCard label="Last 1K" rtp={rtpData.last1000} theoretical={THEORETICAL_RTP} />
            <RTPCard label="Theoretical" rtp={THEORETICAL_RTP} isTheoretical />
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis domain={[90, 100]} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip content={<RTPTooltip />} />
                <ReferenceLine y={THEORETICAL_RTP} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: 'Theoretical', fill: '#f59e0b', fontSize: 10 }} />
                <ReferenceLine y={97} stroke="#22c55e" strokeDasharray="3 3" label={{ value: 'Aviator', fill: '#22c55e', fontSize: 10 }} />
                <Line type="monotone" dataKey="rtp" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Comparison info */}
          <div className="mt-4 pt-3 border-t border-slate-700/50 text-xs text-slate-500">
            <p>Dashed lines show theoretical RTP. Green = Aviator (97%), Orange = Big Bass Crash ({THEORETICAL_RTP}%)</p>
          </div>
        </>
      )}
    </div>
  )
}

function RTPCard({ label, rtp, theoretical, isTheoretical }) {
  const deviation = rtp && theoretical ? rtp - theoretical : 0
  const isLowerThanAviator = rtp && rtp < 97

  return (
    <div className={`p-3 rounded-lg ${
      isTheoretical
        ? 'bg-amber-500/10 border border-amber-500/30'
        : 'bg-slate-800/50'
    }`}>
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      <p className={`text-xl font-bold font-mono ${
        isTheoretical ? 'text-amber-400' : isLowerThanAviator ? 'text-orange-400' : 'text-white'
      }`}>
        {rtp ? `${rtp.toFixed(2)}%` : '...'}
      </p>
      {!isTheoretical && rtp && (
        <p className={`text-xs mt-1 ${deviation >= 0 ? 'text-green-400' : 'text-orange-400'}`}>
          {deviation >= 0 ? '+' : ''}{deviation.toFixed(2)}%
        </p>
      )}
      {isTheoretical && (
        <p className="text-xs mt-1 text-amber-400/70">
          -1.5% vs Aviator
        </p>
      )}
    </div>
  )
}

function RTPTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const rtp = payload[0].value
  const vsAviator = (rtp - 97).toFixed(2)

  return (
    <div className="bg-slate-900 border border-sky-700/50 rounded-lg p-3 shadow-xl">
      <p className="text-sm font-medium text-white mb-1">
        Observed RTP: <span className="text-sky-400">{rtp.toFixed(2)}%</span>
      </p>
      <p className="text-xs text-slate-400">
        vs Aviator (97%): <span className={vsAviator >= 0 ? 'text-green-400' : 'text-red-400'}>{vsAviator}%</span>
      </p>
    </div>
  )
}
