import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { CHART_COLORS } from '../config/gameConfig'

export default function DistributionChart({ data = [] }) {
  if (!data.length) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span>&#128202;</span> Catch Distribution
        </h2>
        <div className="h-64 flex items-center justify-center text-slate-500">
          Loading distribution data...
        </div>
      </div>
    )
  }

  const chartData = data.map(item => ({
    name: item.range.replace('x', ''),
    count: item.count,
    percentage: item.percentage,
  }))

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span>&#128202;</span> Catch Distribution
        </h2>
        <span className="text-xs text-slate-400">
          Total: {data.reduce((sum, d) => sum + d.count, 0).toLocaleString()} catches
        </span>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              axisLine={{ stroke: '#475569' }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              axisLine={{ stroke: '#475569' }}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Fishing themed legend */}
      <div className="mt-4 pt-3 border-t border-slate-700/50 text-xs text-slate-500">
        <p>Distribution shows catch rates by multiplier range. Lower multipliers (Small Fry) are more common.</p>
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900 border border-sky-700/50 rounded-lg p-3 shadow-xl">
      <p className="text-sm font-medium text-white mb-1">{label}x Multiplier</p>
      <p className="text-sm text-slate-300">
        Catches: <span className="font-mono text-sky-400">{payload[0].value.toLocaleString()}</span>
      </p>
      <p className="text-sm text-slate-300">
        Percentage: <span className="font-mono text-sky-400">{payload[0].payload.percentage.toFixed(2)}%</span>
      </p>
    </div>
  )
}
