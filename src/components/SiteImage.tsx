import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { draftBucket, supabase } from '../supabase'

export default function SiteImage({ src, alt, className = '', loading }: { src: string; alt: string; className?: string; loading?: 'eager' | 'lazy' }) {
  const [url, setUrl] = useState(src.startsWith('samiya-draft://') ? '' : src)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setFailed(false)
    if (!src.startsWith('samiya-draft://')) { setUrl(src); return }
    let active = true
    if (!supabase) { setFailed(true); return }
    void supabase.storage.from(draftBucket).createSignedUrl(src.replace('samiya-draft://', ''), 3600).then(({ data, error }) => { if (active) { if (error || !data?.signedUrl) setFailed(true); else setUrl(data.signedUrl) } }).catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [src])
  if (failed) return <span className={`image-error ${className}`}><ImageOff size={22}/><span>This photo could not be loaded.</span></span>
  if (!url) return <span className={`image-loading ${className}`} role="status">Loading your photo...</span>
  return <img src={url} alt={alt} className={className} loading={loading} onError={() => setFailed(true)}/>
}
