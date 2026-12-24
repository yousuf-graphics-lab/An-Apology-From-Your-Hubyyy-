import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { defaultContent, mergeContent } from './data'
import type { SiteContent } from './data'
import { supabase } from './supabase'
import PublicSite from './PublicSite'

const Admin = lazy(() => import('./Admin'))

export default function App() {
  const location = useLocation()
  const [content, setContent] = useState<SiteContent>(defaultContent)
  const [loading, setLoading] = useState(Boolean(supabase))
  useEffect(() => {
    let active = true
    if (supabase) {
      void (async () => {
        try {
          const controller = new AbortController()
          const timer = setTimeout(() => controller.abort(), 4000)
          const { data } = await supabase!.from('samiya_little_world').select('content').eq('id', 'published').abortSignal(controller.signal).maybeSingle()
          clearTimeout(timer)
          if (active && data?.content) setContent(mergeContent(data.content))
        } catch { /* The public site remains available when the backend is offline. */ }
        finally { if (active) setLoading(false) }
      })()
    } else setLoading(false)
    return () => { active = false }
  }, [])
  useEffect(() => { document.title = content.title }, [content.title])
  useEffect(() => { const meta = document.querySelector('meta[name="robots"]'); if (meta) meta.setAttribute('content', location.pathname.startsWith('/admin') ? 'noindex, nofollow' : 'index, follow') }, [location.pathname])
  return <Routes>
    <Route path="/" element={<PublicSite content={content} loading={loading}/>}/>
    <Route path="/admin" element={<Suspense fallback={<div className="page-loading"><span className="loading-flower">✿</span><p>Opening your little workspace...</p></div>}><Admin content={content} onPublish={setContent}/></Suspense>}/>
    <Route path="*" element={<main className="not-found"><h1>This little path leads nowhere.</h1><a className="primary-button" href="/">Back to Samiya’s little world</a></main>}/>
  </Routes>
}
