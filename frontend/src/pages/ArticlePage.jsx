import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Article slug to file mapping
const ARTICLE_MAP = {
  'what-is-big-bass-crash': '01-what-is-big-bass-crash.html',
  'big-bass-crash-rtp': '02-big-bass-crash-rtp.html',
  'big-bass-crash-statistics': '03-big-bass-crash-statistics.html',
  'how-to-play-big-bass-crash': '04-how-to-play-big-bass-crash.html',
  'big-bass-crash-strategies': '05-big-bass-crash-strategies.html',
  'big-bass-crash-vs-aviator': '06-big-bass-crash-vs-aviator.html',
  'big-bass-crash-multipliers': '07-big-bass-crash-multipliers.html',
  'big-bass-crash-tips': '08-big-bass-crash-tips.html',
  'big-bass-series-history': '09-big-bass-series-history.html',
  'big-bass-crash-responsible-gambling': '10-big-bass-crash-responsible-gambling.html',
  'bigbasscrash-demo': '11-bigbasscrash-demo.html',
  'bigbasscrash-casinos': '12-bigbasscrash-casinos.html',
  'bigbasscrash-predictor-scam': '13-bigbasscrash-predictor-scam.html'
}

export default function ArticlePage() {
  const { slug } = useParams()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true)
      setError(null)

      const cleanSlug = slug?.replace(/\/$/, '')
      const filename = ARTICLE_MAP[cleanSlug]

      if (!filename) {
        setError('Article not found')
        setLoading(false)
        return
      }

      try {
        const res = await fetch(`/articles/${filename}`)
        if (!res.ok) throw new Error('Failed to load article')
        const html = await res.text()
        setContent(html)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [slug])

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-700 rounded w-3/4"></div>
          <div className="h-4 bg-slate-700 rounded w-full"></div>
          <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-slate-800 rounded-xl text-center py-12">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Article Not Found</h1>
          <p className="text-slate-400">The requested article could not be found.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <article
        className="prose prose-invert prose-slate max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </main>
  )
}
