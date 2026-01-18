import { useState, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import GAME_CONFIG from '../config/gameConfig'
import LiveFeed from '../components/LiveFeed'
import StatsCard from '../components/StatsCard'

const DistributionChart = lazy(() => import('../components/DistributionChart'))
const HistoryTable = lazy(() => import('../components/HistoryTable'))
const RTPTracker = lazy(() => import('../components/RTPTracker'))

const LoadingFallback = () => (
  <div className="card animate-pulse">
    <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-slate-700 rounded w-full"></div>
      <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    </div>
  </div>
)

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '&#128202;' },
  { id: 'analytics', label: 'Analytics', icon: '&#128200;' },
  { id: 'compare', label: 'RTP Compare', icon: '&#9888;' },
]

function HomePage({ rounds, summary, distribution, recentRounds, loading, refetch }) {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <>
      {/* Tabs */}
      <div className="border-b border-sky-900/30 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 py-2 overflow-x-auto scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? tab.id === 'compare'
                      ? 'bg-gradient-to-r from-amber-600/20 to-red-600/20 text-amber-400 border border-amber-500/30'
                      : 'bg-gradient-to-r from-sky-600/20 to-cyan-600/20 text-sky-400 border border-sky-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                }`}
                dangerouslySetInnerHTML={{ __html: `<span>${tab.icon}</span> ${tab.label}` }}
              />
            ))}

            <div className="w-px h-6 bg-slate-700/50 mx-2"></div>

            <Link
              to="/fish-bonus-guide/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-all whitespace-nowrap"
            >
              <span>&#128031;</span>
              <span className="hidden md:inline">Fish Bonus Guide</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="sr-only">Big Bass Crash Statistics - Real-time Fishing Crash Game Analytics</h1>

        {activeTab === 'dashboard' && (
          <>
            {/* RTP Warning Card */}
            <section className="mb-6">
              <div className="warning-card rtp-warning">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">&#9888;</div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-amber-400 mb-2">Important: Lower RTP Than Other Crash Games</h2>
                    <p className="text-amber-200/80 text-sm mb-3">
                      Big Bass Crash has a <strong className="text-amber-400">95.50% RTP</strong> with a <strong className="text-red-400">4.50% house edge</strong>.
                      This is significantly worse than other popular crash games:
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                        <div className="text-green-400 font-bold">97.0%</div>
                        <div className="text-slate-400 text-xs">Aviator RTP</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                        <div className="text-green-400 font-bold">96.5%</div>
                        <div className="text-slate-400 text-xs">Spaceman RTP</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-2 text-center">
                        <div className="text-green-400 font-bold">97.0%</div>
                        <div className="text-slate-400 text-xs">JetX RTP</div>
                      </div>
                      <div className="bg-slate-800/50 rounded-lg p-2 text-center border border-red-500/50">
                        <div className="text-red-400 font-bold">95.5%</div>
                        <div className="text-slate-400 text-xs">Big Bass Crash</div>
                      </div>
                    </div>
                    <p className="text-amber-200/60 text-xs mt-3">
                      Over time, you will statistically lose 50% more money playing Big Bass Crash compared to Aviator.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-slate-400 flex items-center gap-2">
                  <span>&#128202;</span> Live Catch Statistics
                </h2>
                <button onClick={refetch} disabled={loading} className="text-xs text-slate-400 hover:text-white">
                  Refresh
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <StatsCard title="Total Rounds" value={summary?.total_rounds?.toLocaleString() || '...'} icon="&#128202;" />
                <StatsCard title="Avg Multiplier" value={summary?.avg_multiplier ? `${summary.avg_multiplier.toFixed(2)}x` : '...'} icon="&#128200;" color="blue" />
                <StatsCard title="Median" value={summary?.median_multiplier ? `${summary.median_multiplier.toFixed(2)}x` : '...'} icon="&#9878;" color="purple" />
                <StatsCard title="Legendary Catch" value={summary?.max_multiplier ? `${summary.max_multiplier.toFixed(2)}x` : '...'} icon="&#127942;" color="gold" />
                <StatsCard title="Small Fry (<2x)" value={summary?.under_2x_count?.toLocaleString() || '...'} icon="&#128031;" color="orange" />
                <StatsCard title="Trophy Bass (>10x)" value={summary?.over_10x_count?.toLocaleString() || '...'} icon="&#129416;" color="green" />
              </div>
            </section>

            {/* Game + Live Feed */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <div className="card overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                      <span>&#128031;</span> Play Big Bass Crash
                    </h2>
                    <span className="px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded">Free Demo</span>
                  </div>

                  <div className="relative w-full rounded-lg overflow-hidden" style={{ paddingBottom: '56.25%' }}>
                    <div className="absolute inset-0 water-bg">
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                        <div className="text-8xl mb-4 animate-fish">&#128031;</div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Big Bass Crash</h3>
                        <p className="text-cyan-200 mb-2 max-w-md">
                          Catch the multiplier before it swims away! Part of the Big Bass series.
                        </p>
                        <p className="text-amber-400 text-sm mb-4 font-semibold">
                          Warning: 95.5% RTP - Lower than other crash games!
                        </p>

                        <a
                          href={GAME_CONFIG.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white font-bold text-lg rounded-xl shadow-2xl transition-all hover:scale-105"
                        >
                          <span className="text-2xl">&#127918;</span>
                          <span>Play Free Demo</span>
                        </a>

                        <div className="flex flex-wrap justify-center gap-3 mt-6">
                          <span className="px-3 py-1 bg-red-500/30 backdrop-blur rounded-full text-sm text-red-200 border border-red-500/50">
                            {GAME_CONFIG.rtp}% RTP (Low!)
                          </span>
                          <span className="px-3 py-1 bg-white/10 backdrop-blur rounded-full text-sm text-cyan-200">
                            Up to {GAME_CONFIG.maxMultiplier.toLocaleString()}x
                          </span>
                          <span className="px-3 py-1 bg-amber-500/20 backdrop-blur rounded-full text-sm text-amber-200">
                            Fish Bonus Feature
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-500 text-center">
                    Opens official Pragmatic Play demo in new tab | House edge: {GAME_CONFIG.houseEdge}% (Higher than average!)
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <LiveFeed rounds={rounds} />
              </div>
            </section>

            {/* Fish Bonus Info Card */}
            <section className="mb-6">
              <div className="card bg-gradient-to-r from-amber-900/30 to-yellow-900/30 border-amber-500/30">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">&#127942;</div>
                  <div>
                    <h3 className="text-lg font-bold text-amber-400 mb-2">Fish Bonus Feature</h3>
                    <p className="text-slate-300 text-sm mb-3">
                      Big Bass Crash features a special Fish Bonus mechanic from the popular Big Bass slot series.
                      Random fish symbols can appear during gameplay, potentially increasing your catch multiplier!
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-slate-800/50 rounded p-2">
                        <div className="text-sky-400">Small Bass</div>
                        <div className="text-slate-500">2-5x boost</div>
                      </div>
                      <div className="bg-slate-800/50 rounded p-2">
                        <div className="text-green-400">Big Bass</div>
                        <div className="text-slate-500">5-10x boost</div>
                      </div>
                      <div className="bg-slate-800/50 rounded p-2">
                        <div className="text-amber-400">Golden Fish</div>
                        <div className="text-slate-500">10x+ boost</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Distribution */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <Suspense fallback={<LoadingFallback />}>
                <DistributionChart data={distribution} />
              </Suspense>
              <Suspense fallback={<LoadingFallback />}>
                <RTPTracker />
              </Suspense>
            </section>

            {/* History */}
            <section>
              <Suspense fallback={<LoadingFallback />}>
                <HistoryTable />
              </Suspense>
            </section>
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <RTPTracker />
            </Suspense>
          </div>
        )}

        {activeTab === 'compare' && (
          <div className="space-y-6">
            {/* RTP Comparison Warning */}
            <div className="warning-card rtp-warning">
              <h2 className="text-2xl font-bold text-amber-400 mb-4 flex items-center gap-3">
                <span>&#9888;</span> RTP Comparison: Why Big Bass Crash Pays Less
              </h2>
              <p className="text-amber-200/80 mb-6">
                Understanding RTP (Return to Player) is crucial for informed gambling. Big Bass Crash has one of the
                <strong className="text-red-400"> lowest RTPs among popular crash games</strong>, meaning you'll statistically
                lose more money over time compared to alternatives.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Crash Game RTP Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4">Game</th>
                      <th className="text-left py-3 px-4">Provider</th>
                      <th className="text-left py-3 px-4">RTP</th>
                      <th className="text-left py-3 px-4">House Edge</th>
                      <th className="text-left py-3 px-4">Max Multiplier</th>
                      <th className="text-left py-3 px-4">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-300">
                    <tr className="border-b border-slate-700/50 bg-green-500/10">
                      <td className="py-3 px-4 font-semibold">Aviator</td>
                      <td className="py-3 px-4">Spribe</td>
                      <td className="py-3 px-4 text-green-400 font-bold">97.0%</td>
                      <td className="py-3 px-4 text-green-400">3.0%</td>
                      <td className="py-3 px-4">10,000x</td>
                      <td className="py-3 px-4 text-green-400">Best</td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-green-500/10">
                      <td className="py-3 px-4 font-semibold">JetX</td>
                      <td className="py-3 px-4">SmartSoft</td>
                      <td className="py-3 px-4 text-green-400 font-bold">97.0%</td>
                      <td className="py-3 px-4 text-green-400">3.0%</td>
                      <td className="py-3 px-4">25,000x</td>
                      <td className="py-3 px-4 text-green-400">Best</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 font-semibold">Spaceman</td>
                      <td className="py-3 px-4">Pragmatic Play</td>
                      <td className="py-3 px-4 text-yellow-400">96.5%</td>
                      <td className="py-3 px-4 text-yellow-400">3.5%</td>
                      <td className="py-3 px-4">5,000x</td>
                      <td className="py-3 px-4 text-yellow-400">Good</td>
                    </tr>
                    <tr className="border-b border-slate-700/50 bg-red-500/10">
                      <td className="py-3 px-4 font-semibold">&#128031; Big Bass Crash</td>
                      <td className="py-3 px-4">Pragmatic Play</td>
                      <td className="py-3 px-4 text-red-400 font-bold">95.5%</td>
                      <td className="py-3 px-4 text-red-400">4.5%</td>
                      <td className="py-3 px-4">10,000x</td>
                      <td className="py-3 px-4 text-red-400">Poor</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* What This Means */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">What Does This Mean For You?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-400 mb-2">Example: $100 in Bets</h4>
                  <ul className="text-sm text-slate-300 space-y-2">
                    <li><span className="text-green-400">Aviator (97% RTP):</span> Expected loss = $3</li>
                    <li><span className="text-yellow-400">Spaceman (96.5% RTP):</span> Expected loss = $3.50</li>
                    <li><span className="text-red-400">Big Bass Crash (95.5% RTP):</span> Expected loss = $4.50</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-2">
                    You lose 50% more money per $100 bet on Big Bass Crash vs Aviator!
                  </p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <h4 className="font-semibold text-amber-400 mb-2">Long-term Impact</h4>
                  <p className="text-sm text-slate-300">
                    Over 1,000 rounds of $1 bets, you would statistically lose:
                  </p>
                  <ul className="text-sm text-slate-300 space-y-1 mt-2">
                    <li><span className="text-green-400">Aviator:</span> -$30</li>
                    <li><span className="text-red-400">Big Bass Crash:</span> -$45</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-2">
                    That's $15 more lost over time with Big Bass Crash.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Play Anyway */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Why Do People Still Play Big Bass Crash?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-sky-900/30 rounded-lg p-4 border border-sky-500/30">
                  <div className="text-2xl mb-2">&#128031;</div>
                  <h4 className="font-semibold text-sky-400 mb-2">Theme Appeal</h4>
                  <p className="text-sm text-slate-300">Fans of the Big Bass slot series enjoy the familiar fishing theme and visuals.</p>
                </div>
                <div className="bg-amber-900/30 rounded-lg p-4 border border-amber-500/30">
                  <div className="text-2xl mb-2">&#127942;</div>
                  <h4 className="font-semibold text-amber-400 mb-2">Fish Bonus</h4>
                  <p className="text-sm text-slate-300">The Fish Bonus feature adds excitement not found in other crash games.</p>
                </div>
                <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/30">
                  <div className="text-2xl mb-2">&#127775;</div>
                  <h4 className="font-semibold text-purple-400 mb-2">Brand Recognition</h4>
                  <p className="text-sm text-slate-300">Big Bass is one of the most popular slot brands worldwide.</p>
                </div>
              </div>
              <p className="text-amber-400 text-sm mt-4 font-semibold">
                Remember: Entertainment value doesn't change the math. You will lose more money over time with lower RTP games.
              </p>
            </div>
          </div>
        )}
      </main>
    </>
  )
}

export default HomePage
