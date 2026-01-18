import React, { useState, useMemo } from 'react';

/**
 * RTP Warning Dashboard - Big Bass Crash
 * Emphasizes the 95.5% RTP (one of the worst in crash games)
 */
export function RTPWarningDashboard({ rtp = 95.5 }) {
  const [betAmount, setBetAmount] = useState(10);
  const [roundsPerHour, setRoundsPerHour] = useState(60);
  const [hoursPlaying, setHoursPlaying] = useState(2);

  // All crash games for comparison
  const allGames = [
    { name: 'Plinko', provider: 'BGaming', rtp: 99.0, color: 'bg-green-500' },
    { name: 'Aviator', provider: 'Spribe', rtp: 97.0, color: 'bg-green-400' },
    { name: 'JetX', provider: 'SmartSoft', rtp: 97.0, color: 'bg-green-400' },
    { name: 'Lucky Jet', provider: '1Games', rtp: 97.0, color: 'bg-green-400' },
    { name: 'Cricket X', provider: 'SmartSoft', rtp: 97.0, color: 'bg-green-400' },
    { name: 'Mines', provider: 'Spribe', rtp: 97.0, color: 'bg-green-400' },
    { name: 'Space XY', provider: 'BGaming', rtp: 97.0, color: 'bg-green-400' },
    { name: 'Chicken Road', provider: 'Evoplay', rtp: 96.0, color: 'bg-yellow-500' },
    { name: '1000x Busta', provider: 'Gaming Corps', rtp: 96.0, color: 'bg-yellow-500' },
    { name: 'Big Bass Crash', provider: 'Pragmatic', rtp: 95.5, color: 'bg-red-500', current: true },
    { name: 'Thundercrash', provider: 'Thunderkick', rtp: 95.0, color: 'bg-red-600' }
  ].sort((a, b) => b.rtp - a.rtp);

  const calculations = useMemo(() => {
    const houseEdge = 100 - rtp;
    const totalRounds = roundsPerHour * hoursPlaying;
    const totalWagered = betAmount * totalRounds;
    const expectedLoss = totalWagered * (houseEdge / 100);

    // Compare with best RTP (Plinko 99%)
    const bestRTP = 99.0;
    const bestHouseEdge = 100 - bestRTP;
    const lossAtBestRTP = totalWagered * (bestHouseEdge / 100);
    const extraLoss = expectedLoss - lossAtBestRTP;

    // Compare with average crash game (97%)
    const avgRTP = 97.0;
    const avgHouseEdge = 100 - avgRTP;
    const lossAtAvgRTP = totalWagered * (avgHouseEdge / 100);
    const extraLossVsAvg = expectedLoss - lossAtAvgRTP;

    return {
      houseEdge,
      totalRounds,
      totalWagered,
      expectedLoss,
      lossAtBestRTP,
      extraLoss,
      extraLossVsAvg,
      houseEdgeDiff: houseEdge - bestHouseEdge,
      percentageWorse: ((houseEdge / bestHouseEdge) * 100 - 100).toFixed(0)
    };
  }, [betAmount, roundsPerHour, hoursPlaying, rtp]);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-red-600/50">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">⚠️</span>
        RTP Warning Dashboard
        <span className="text-xs bg-red-600 text-white px-2 py-1 rounded ml-2 animate-pulse">95.5% RTP!</span>
      </h3>

      {/* Major Warning Banner */}
      <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="text-4xl">🎣</span>
          <div>
            <h4 className="text-red-400 font-bold text-lg">Big Bass Crash Has Low RTP!</h4>
            <p className="text-gray-300 mt-1">
              At <strong className="text-red-400">95.5% RTP</strong>, Big Bass Crash has one of the
              <strong className="text-red-400"> worst odds</strong> among crash games.
              The house edge is <strong>{calculations.houseEdge}%</strong> - that's
              <strong className="text-yellow-400"> {calculations.percentageWorse}% more</strong> than Plinko (99% RTP).
            </p>
          </div>
        </div>
      </div>

      {/* Loss Calculator */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">Expected Loss Calculator</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-gray-400 text-xs mb-1">Bet per Round ($)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(parseFloat(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Rounds per Hour</label>
            <input
              type="number"
              value={roundsPerHour}
              onChange={(e) => setRoundsPerHour(parseInt(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Hours Playing</label>
            <input
              type="number"
              value={hoursPlaying}
              onChange={(e) => setHoursPlaying(parseFloat(e.target.value) || 1)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Total Wagered</label>
            <div className="bg-gray-800 rounded px-3 py-2 text-blue-400 font-bold">
              ${calculations.totalWagered.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-900/30 border border-red-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">Expected Loss (Big Bass)</div>
            <div className="text-3xl font-bold text-red-400">
              -${calculations.expectedLoss.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">at {rtp}% RTP</div>
          </div>
          <div className="bg-green-900/30 border border-green-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">Would Lose at Plinko (99%)</div>
            <div className="text-3xl font-bold text-green-400">
              -${calculations.lossAtBestRTP.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">3.5% less house edge</div>
          </div>
          <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4 text-center">
            <div className="text-xs text-gray-400">Extra Loss vs Best Option</div>
            <div className="text-3xl font-bold text-yellow-400">
              -${calculations.extraLoss.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">wasted on higher edge</div>
          </div>
        </div>
      </div>

      {/* RTP Comparison Chart */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-3">RTP Comparison (All Crash Games)</h4>
        <div className="space-y-2">
          {allGames.map((game, idx) => (
            <div key={idx} className={`flex items-center gap-3 ${game.current ? 'bg-red-900/30 rounded-lg p-2' : ''}`}>
              <div className="w-32 text-sm truncate">
                <span className={game.current ? 'text-red-400 font-bold' : 'text-gray-300'}>{game.name}</span>
              </div>
              <div className="flex-1 h-6 bg-gray-700 rounded-full overflow-hidden relative">
                <div
                  className={`h-full ${game.color} transition-all`}
                  style={{ width: `${(game.rtp - 90) * 10}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-end pr-2">
                  <span className={`text-sm font-bold ${game.current ? 'text-white' : 'text-gray-200'}`}>
                    {game.rtp}%
                  </span>
                </div>
              </div>
              <div className="w-20 text-xs text-gray-500 text-right">{game.provider}</div>
              {game.current && (
                <span className="text-red-400 text-xs">← YOU ARE HERE</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Why Lower RTP? */}
      <div className="bg-gray-900 rounded-lg p-4 mb-6">
        <h4 className="text-white font-medium mb-2">Why Does Big Bass Have Lower RTP?</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Brand Premium:</strong> Pragmatic Play charges for the popular Big Bass fishing theme</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Slot Crossover:</strong> Designed to appeal to slot players who accept lower RTPs</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Bonus Features:</strong> Extra features like free spins integration cost more in RTP</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400">•</span>
            <span><strong>Casino Preference:</strong> Casinos prefer games with higher house edge for profits</span>
          </li>
        </ul>
      </div>

      {/* Alternative Recommendations */}
      <div className="bg-green-900/30 border border-green-600/50 rounded-lg p-4 mb-4">
        <h4 className="text-green-400 font-bold mb-2">Better Alternatives (Same Fun, Better Odds)</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {allGames.filter(g => g.rtp >= 97).slice(0, 4).map((game, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-3 text-center">
              <div className="text-white font-bold">{game.name}</div>
              <div className="text-green-400 text-lg font-bold">{game.rtp}%</div>
              <div className="text-xs text-gray-500">{game.provider}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Warning */}
      <div className="p-4 bg-red-900/50 border-2 border-red-500 rounded-lg text-center">
        <p className="text-red-400 font-bold text-lg">
          🎣 Big Bass Crash costs you ${calculations.extraLossVsAvg.toFixed(2)} more per ${calculations.totalWagered} wagered
        </p>
        <p className="text-gray-300 mt-2 text-sm">
          compared to standard 97% RTP crash games like Aviator or JetX
        </p>
      </div>
    </div>
  );
}

export default RTPWarningDashboard;
