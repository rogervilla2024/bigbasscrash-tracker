import { Link, useNavigate } from 'react-router-dom'
import { Footer } from '../../../../shared-core/components/footer/Footer'
import GAME_CONFIG from '../config/gameConfig'
import { SchemaMarkup } from '../../../../shared-core/components/SchemaMarkup'


// Game configuration for SEO
const GAME_SEO = {
  name: 'Big Bass Crash',
  provider: 'Pragmatic Play',
  rtp: 95.5,
  domain: 'bigbasscrashtracker.com',
  maxMultiplier: '20,000x',
  description: 'Real-time Big Bass Crash statistics tracker with live multiplier data, RTP analysis, and historical patterns.'
}

function Layout({ children, connected, connectionStatus, summary }) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-bigbass-darker">
      {/* Schema.org SEO Markup */}
      <SchemaMarkup game={GAME_SEO} />

      {/* RTP Warning Banner */}
      <div className="bg-gradient-to-r from-amber-900/80 via-red-900/80 to-amber-900/80 border-b border-amber-500/50 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm">
          <span className="text-amber-400 font-bold">Warning:</span>
          <span className="text-amber-200">Big Bass Crash has a 95.50% RTP - Lower than Aviator (97%) and Spaceman (96.5%)</span>
          <Link to="/rtp-comparison/" className="text-amber-400 hover:text-amber-300 underline ml-2">
            Learn More
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-sky-900/50 bg-bigbass-dark/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <div className="text-3xl animate-fish">&#128031;</div>
              <div>
                <span className="text-xl font-bold gradient-text block">Big Bass Crash Tracker</span>
                <span className="text-xs text-slate-400">Pragmatic Play fishing crash analytics</span>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link to="/what-is-big-bass-crash/" className="text-slate-400 hover:text-sky-400 transition-colors">What is Big Bass Crash?</Link>
              <Link to="/big-bass-crash-statistics/" className="text-slate-400 hover:text-sky-400 transition-colors">Statistics</Link>
              <Link to="/fish-bonus-guide/" className="text-slate-400 hover:text-sky-400 transition-colors">Fish Bonus</Link>
              <Link to="/rtp-comparison/" className="text-slate-400 hover:text-amber-400 transition-colors font-medium">RTP Warning</Link>
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              {/* Demo Button */}
              <a
                href={GAME_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white font-semibold text-sm transition-all"
              >
                <span>&#127918;</span>
                <span>Play Demo</span>
              </a>

              {/* Status */}
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs ${
                connected ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></span>
                <span className="hidden sm:inline">{connectionStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {children}

      {/* Responsible Gambling Warning */}
      <div className="bg-slate-900/50 border-t border-slate-700/50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
            <div className="flex items-center gap-2 text-amber-400">
              <span className="text-xl">&#9888;</span>
              <span className="font-semibold">Responsible Gambling</span>
            </div>
            <p className="text-sm text-slate-400">
              Gambling can be addictive. Play responsibly. If you have a gambling problem, contact:
              <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline ml-1">BeGambleAware.org</a> |
              <a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline ml-1">GamCare.org.uk</a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer
        gameName="Big Bass Crash"
        gameEmoji="🐟"
        domain="bigbasscrashtracker.com"
        primaryColor="#0891b2"
        botUsername="BigBassCrashBot"
        rtp={95.5}
        provider="Pragmatic Play"
      />
    </div>
  )
}

export default Layout
