import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/ArticlePage'
import StatsPage from './pages/StatsPage'
import { useWebSocket } from './hooks/useWebSocket'
import { useStats } from './hooks/useStats'
import CalculatorsPage from './pages/CalculatorsPage'
import { TelegramBotPage } from './pages/TelegramBotPage'
import { WidgetPage } from './pages/WidgetPage'
import {
  AboutPage,
  PrivacyPage,
  TermsPage,
  ResponsibleGamblingPage,
  ContactPage
} from './pages/FooterPages'

function App() {
  const { rounds, connected, connectionStatus } = useWebSocket()
  const { summary, distribution, recentRounds, loading, refetch } = useStats()

  return (
    <Layout
      connected={connected}
      connectionStatus={connectionStatus}
      summary={summary}
    >
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <HomePage
              rounds={rounds}
              summary={summary}
              distribution={distribution}
              recentRounds={recentRounds}
              loading={loading}
              refetch={refetch}
            />
          }
        />
        {/* Calculators Page */}
        <Route path="/calculators" element={<CalculatorsPage />} />

        {/* Stats Pages */}
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/statistics" element={<StatsPage />} />

        {/* Telegram Bot Page */}
        <Route path="/telegram-bot" element={<TelegramBotPage />} />

        {/* Widget Page */}
        <Route path="/widget" element={<WidgetPage />} />

        {/* Footer Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/responsible-gambling" element={<ResponsibleGamblingPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Article Pages */}
        <Route path="/:slug/" element={<ArticlePage />} />
        <Route path="/:slug" element={<ArticlePage />} />
      </Routes>
    </Layout>
  )
}

export default App
