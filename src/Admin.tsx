import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, Flower2, ImagePlus, KeyRound, LoaderCircle, LockKeyhole, LogOut, Plus, Save, Send, Trash2 } from 'lucide-react'
import type { GalleryItem, Memory, SiteContent } from './data'
import { defaultContent, mergeContent } from './data'
import { bucket, draftBucket, isBackendConfigured, supabase } from './supabase'
import SiteImage from './components/SiteImage'
import PublicSite from './PublicSite'
import { RoseIcon } from './components/Decorations'
import './admin.css'

type Tab = 'text' | 'memories' | 'gallery' | 'messages'
const textFields: Record<string, (keyof SiteContent)[]> = {
  'Opening & identity': ['title', 'heroEyebrow', 'heroIntro', 'heroTitle', 'heroName', 'heroCredit', 'heroButton', 'heroFootnote', 'footer'],
  'The heartfelt letter': ['letterEyebrow', 'letterHeading', 'letterDescription', 'letter', 'letterButton'],
  'The bouquet': ['bouquetEyebrow', 'bouquetHeading', 'bouquetDescription', 'bouquetButton', 'bouquetNote'],
  'Memory garden': ['gardenEyebrow', 'gardenHeading', 'gardenDescription', 'futureTitle', 'futureMessage'],
  'Things I adore': ['adoreEyebrow', 'adoreHeading', 'adoreDescription', 'adoreFooter'],
  'Photo gallery': ['galleryEyebrow', 'galleryHeading', 'galleryDescription'],
  'Little promises': ['promiseEyebrow', 'promiseHeading', 'promiseDescription'],
  'The last letter & final surprise': ['lastEyebrow', 'lastHeading', 'lastDescription', 'lastLetter', 'lastButton', 'finalHeading', 'finalSubheading', 'finalText', 'finalSignature', 'finalButton', 'hugMessage'],
}
const names: Record<string, string> = { title: 'Website title', heroTitle: 'Opening headline', heroName: 'Her name', heroCredit: 'Opening credit', letter: 'The heartfelt apology letter', lastLetter: 'The final handwritten letter', futureTitle: 'Special future memory title', futureMessage: 'Special future memory message', footer: 'Footer credit' }
const label = (key: string) => names[key] || key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, s => s.toUpperCase())

export default function Admin({ content, onPublish }: { content: SiteContent; onPublish: (value: SiteContent) => void }) {
  const [session, setSession] = useState(false)
  const [checking, setChecking] = useState(Boolean(supabase))
  const [draft, setDraft] = useState<SiteContent>(structuredClone(content))
  const [tab, setTab] = useState<Tab>('text')
  const [preview, setPreview] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState('')
  const [saved, setSaved] = useState('')
  const [reset, setReset] = useState(false)
  useEffect(() => {
    if (!supabase) { setChecking(false); return }
    let active = true
    const check = async () => {
      const { data } = await supabase!.auth.getSession()
      if (!active) return
      if (data.session) {
        const { data: allowed } = await supabase!.from('samiya_little_world_admins').select('user_id').eq('user_id', data.session.user.id).maybeSingle()
        if (active) setSession(Boolean(allowed))
      } else if (active) setSession(false)
      if (active) setChecking(false)
    }
    void check().catch(() => setChecking(false))
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, value) => { if (!value && active) setSession(false) })
    return () => { active = false; subscription.subscription.unsubscribe() }
  }, [])
  useEffect(() => {
    if (!session || !supabase) return
    void supabase.from('samiya_little_world').select('content, updated_at').eq('id', 'draft').maybeSingle().then(({ data }) => {
      if (data?.content) { setDraft(mergeContent(data.content)); setSaved(data.updated_at || '') }
    })
  }, [session])
  const update = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => { setDraft(old => ({ ...old, [key]: value })); setNotice('') }
  const login = async (event: FormEvent) => {
    event.preventDefault(); setError(''); setBusy('login')
    if (!supabase) { setError('The private dashboard needs Supabase to be connected. The public website still works.'); setBusy(''); return }
    try {
      if (reset) { const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin` }); if (error) throw error; setNotice('If an account exists, a password reset email is on its way.'); setBusy(''); return }
      const { data, error } = await supabase.auth.signInWithPassword({ email, password }); if (error) throw error
      const { data: allowed, error: accessError } = await supabase.from('samiya_little_world_admins').select('user_id').eq('user_id', data.user.id).maybeSingle()
      if (accessError || !allowed) { await supabase.auth.signOut(); throw new Error('This account does not have private owner access.') }
      setSession(true); setPassword('')
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to sign in. Please try again.') }
    finally { setBusy('') }
  }
  const save = async (publish = false) => {
    if (!supabase) return
    setBusy(publish ? 'publish' : 'save'); setError(''); setNotice('')
    try {
      const next = structuredClone(draft)
      if (publish) {
        const publishImage = async (image: string) => {
          if (!image.startsWith('samiya-draft://')) return image
          const path = image.replace('samiya-draft://', '')
          const { data: blob, error: downloadError } = await supabase!.storage.from(draftBucket).download(path)
          if (downloadError || !blob) throw new Error(downloadError?.message || 'The draft photo could not be read.')
          const target = `published/${path.split('/').pop()}`
          const { error: uploadError } = await supabase!.storage.from(bucket).upload(target, blob, { upsert: true, contentType: blob.type })
          if (uploadError) throw uploadError
          return supabase!.storage.from(bucket).getPublicUrl(target).data.publicUrl
        }
        for (const item of next.memories) if (item.image) item.image = await publishImage(item.image)
        for (const item of next.gallery) if (item.image) item.image = await publishImage(item.image)
      }
      const rows = publish ? [{ id: 'published', content: next, updated_at: new Date().toISOString() }, { id: 'draft', content: next, updated_at: new Date().toISOString() }] : [{ id: 'draft', content: next, updated_at: new Date().toISOString() }]
      const { error } = await supabase.from('samiya_little_world').upsert(rows, { onConflict: 'id' })
      if (error) throw error
      setNotice(publish ? 'Published with love. Your changes are now live.' : 'Your draft is saved privately.'); setSaved(new Date().toISOString())
      if (publish) { setDraft(next); onPublish(next) }
    } catch (e) { setError(`Could not save: ${e instanceof Error ? e.message : 'Please try again.'}`) }
    finally { setBusy('') }
  }
  const upload = async (file: File, kind: 'memory' | 'gallery', id: string) => {
    if (!supabase) return
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) { setError('Please choose a JPG, PNG, WebP, or GIF image.'); return }
    if (file.size > 8 * 1024 * 1024) { setError('Please choose an image smaller than 8 MB.'); return }
    setBusy('upload'); setError('')
    const extension = file.name.split('.').pop()?.replace(/[^a-z0-9]/gi, '') || 'jpg'
    const path = `${kind}/${crypto.randomUUID()}.${extension}`
    const { error } = await supabase.storage.from(draftBucket).upload(path, file, { cacheControl: '3600', upsert: false, contentType: file.type })
    if (error) { setError(`Upload failed: ${error.message}`); setBusy(''); return }
    const image = `samiya-draft://${path}`
    if (kind === 'memory') setDraft(old => ({ ...old, memories: old.memories.map(item => item.id === id ? { ...item, image } : item) }))
    else setDraft(old => ({ ...old, gallery: old.gallery.map(item => item.id === id ? { ...item, image } : item) }))
    setNotice('Photo uploaded. Save your draft, then publish when ready.'); setBusy('')
  }
  const editMemory = (id: string, field: keyof Memory, value: string) => setDraft(old => ({ ...old, memories: old.memories.map(item => item.id === id ? { ...item, [field]: value } : item) }))
  const editGallery = (id: string, field: keyof GalleryItem, value: string) => setDraft(old => ({ ...old, gallery: old.gallery.map(item => item.id === id ? { ...item, [field]: value } : item) }))
  if (checking) return <div className="page-loading"><LoaderCircle className="loading-flower"/><p>Opening your private little world...</p></div>
  if (!session) return <main className="admin-login"><a className="admin-back" href="/"><ArrowLeft size={16}/> Back to the little world</a><div className="login-card"><RoseIcon size={47}/><p className="section-label">JUST FOR YOU, TUHIN.</p><h1>Your little workspace.</h1><p>Make this world even more personal. Your memories and drafts stay private until you publish.</p><form onSubmit={login}><label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your private email" required autoComplete="username"/></label>{!reset && <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" required autoComplete="current-password"/></label>}<button className="primary-button" disabled={Boolean(busy)} type="submit">{busy ? <LoaderCircle size={17}/> : <KeyRound size={17}/>} {reset ? 'Send reset email' : 'Open my dashboard'}</button></form><button className="text-button" onClick={() => { setReset(!reset); setError(''); setNotice('') }}>{reset ? 'Back to sign in' : 'Forgot your password?'}</button>{error && <p className="admin-error" role="alert">{error}</p>}{notice && <p className="admin-notice" role="status">{notice}</p>}<p className="login-security"><LockKeyhole size={14}/> Private owner access only. No public registration.</p><p className="backend-note">Owner access is allowlisted in Supabase; setup instructions are in README.</p>{!isBackendConfigured && <p className="backend-note">Supabase is not connected in this preview. The public experience works; owner sign-in and publishing require the Supabase setup in README.</p>}</div></main>
  if (preview) return <><div className="preview-banner"><button onClick={() => setPreview(false)}><ArrowLeft size={17}/> Back to editing</button><span><Eye size={16}/> Private preview — not published</span><button onClick={() => void save(true)} disabled={Boolean(busy)}><Send size={16}/> {busy === 'publish' ? 'Publishing...' : 'Publish changes'}</button></div><div className="preview-site"><PublicSite content={draft} loading={false}/></div></>
  return <main className="admin-dashboard"><aside className="admin-sidebar"><a className="wordmark" href="/"><RoseIcon size={33}/><span>A little world<span>for Samiya.</span></span></a><p className="admin-sidebar-label">YOUR PRIVATE WORKSPACE</p><nav aria-label="Admin sections"><button className={tab === 'text' ? 'active' : ''} onClick={() => setTab('text')}><Flower2 size={18}/> Website & letters</button><button className={tab === 'memories' ? 'active' : ''} onClick={() => setTab('memories')}><HeartIcon/> Memory garden</button><button className={tab === 'gallery' ? 'active' : ''} onClick={() => setTab('gallery')}><ImagePlus size={18}/> Photo gallery</button><button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><Send size={18}/> Little messages</button></nav><button className="admin-signout" onClick={async () => { await supabase?.auth.signOut(); setSession(false) }}><LogOut size={17}/> Sign out</button></aside><div className="admin-main"><header className="admin-top"><div><p>MADE WITH LOVE, BY TUHIN.</p><h1>Make it a little more yours.</h1></div><div className="admin-actions"><button className="secondary-button" onClick={() => setPreview(true)}><Eye size={16}/> Preview</button><button className="secondary-button" disabled={Boolean(busy)} onClick={() => void save(false)}><Save size={16}/> {busy === 'save' ? 'Saving...' : 'Save draft'}</button><button className="primary-button" disabled={Boolean(busy)} onClick={() => void save(true)}><Send size={16}/> {busy === 'publish' ? 'Publishing...' : 'Publish'}</button></div></header>{saved && <p className="saved-status"><Check size={14}/> Last saved {new Date(saved).toLocaleString()}</p>}{error && <p className="admin-error" role="alert">{error}</p>}{notice && <p className="admin-notice" role="status">{notice}</p>}
    {tab === 'text' && <><section className="admin-panel"><h2>Navigation & little details</h2><div className="admin-fields">{Object.entries(draft.ui).map(([key, value]) => <label key={key}>{label(key)}<input value={value} onChange={e => update('ui', { ...draft.ui, [key]: e.target.value })}/></label>)}</div></section>{Object.entries(textFields).map(([group, keys]) => <section className="admin-panel" key={group}><h2>{group}</h2><div className="admin-fields">{keys.map(key => <label key={key}>{label(key)}{['letter', 'lastLetter', 'finalText', 'futureMessage'].includes(key) ? <textarea value={String(draft[key])} rows={key === 'letter' ? 15 : 5} onChange={e => update(key, e.target.value as never)}/> : <input value={String(draft[key])} onChange={e => update(key, e.target.value as never)}/>}</label>)}</div></section>)}</>}
    {tab === 'memories' && <><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Our little memory garden</h2><p>These are placeholders, not invented memories. Add only the moments you really share.</p></div><button className="primary-button" onClick={() => update('memories', [...draft.memories, { id: crypto.randomUUID(), title: 'A new little memory', date: '', description: '', note: '', image: '', flower: 'rose' }])}><Plus size={17}/> Add memory</button></div></section>{draft.memories.map(item => <section className="admin-panel" key={item.id}><div className="admin-panel-heading"><h2>{item.title || 'A little memory'}</h2><button className="icon-button" aria-label={`Delete ${item.title}`} onClick={() => { if (window.confirm(`Delete “${item.title}”?`)) update('memories', draft.memories.filter(m => m.id !== item.id)) }}><Trash2 size={18}/></button></div><div className="admin-fields"><label>Memory title<input value={item.title} onChange={e => editMemory(item.id, 'title', e.target.value)}/></label><label>Date (optional)<input type="date" value={item.date} onChange={e => editMemory(item.id, 'date', e.target.value)}/></label><label>Flower<select value={item.flower} onChange={e => editMemory(item.id, 'flower', e.target.value)}><option value="rose">Rose</option><option value="tulip">Tulip</option><option value="daisy">Daisy</option></select></label><label>Personal description<textarea rows={3} value={item.description} onChange={e => editMemory(item.id, 'description', e.target.value)}/></label><label>Romantic note<input value={item.note} onChange={e => editMemory(item.id, 'note', e.target.value)}/></label><label>Photo (optional)<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => { if (e.target.files?.[0]) void upload(e.target.files[0], 'memory', item.id) }}/></label>{item.image && <SiteImage className="admin-image-preview" src={item.image} alt={item.title}/>}</div></section>)}</>}
    {tab === 'gallery' && <><section className="admin-panel"><div className="admin-panel-heading"><div><h2>Our little love gallery</h2><p>Upload your own photos. The default illustrations are not photographs of you.</p></div><button className="primary-button" onClick={() => update('gallery', [...draft.gallery, { id: crypto.randomUUID(), image: '', caption: 'A new little moment', date: '', description: '', illustration: 'flowers' }])}><Plus size={17}/> Add photo</button></div></section>{draft.gallery.map(item => <section className="admin-panel" key={item.id}><div className="admin-panel-heading"><h2>{item.caption || 'A little moment'}</h2><button className="icon-button" aria-label={`Delete ${item.caption}`} onClick={() => { if (window.confirm(`Delete “${item.caption}”?`)) update('gallery', draft.gallery.filter(g => g.id !== item.id)) }}><Trash2 size={18}/></button></div><div className="admin-fields"><label>Caption<input value={item.caption} onChange={e => editGallery(item.id, 'caption', e.target.value)}/></label><label>Date (optional)<input type="date" value={item.date} onChange={e => editGallery(item.id, 'date', e.target.value)}/></label><label>Description<textarea value={item.description} rows={3} onChange={e => editGallery(item.id, 'description', e.target.value)}/></label><label>Photo<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => { if (e.target.files?.[0]) void upload(e.target.files[0], 'gallery', item.id) }}/></label>{item.image && <SiteImage className="admin-image-preview" src={item.image} alt={item.caption}/>}</div></section>)}</>}
    {tab === 'messages' && <>{(['roseMessages', 'compliments', 'promises'] as const).map(key => <section className="admin-panel" key={key}><div className="admin-panel-heading"><h2>{key === 'roseMessages' ? 'Little rose messages' : key === 'compliments' ? 'Things I adore about you' : 'Little promises'}</h2><button className="secondary-button" onClick={() => update(key, [...draft[key], 'A little message from my heart.'])}><Plus size={16}/> Add message</button></div><div className="admin-fields">{draft[key].map((text, index) => <div className="message-field" key={index}><label>Message {index + 1}<textarea rows={2} value={text} onChange={e => update(key, draft[key].map((item, i) => i === index ? e.target.value : item))}/></label><button className="icon-button" aria-label={`Delete message ${index + 1}`} onClick={() => update(key, draft[key].filter((_, i) => i !== index))}><Trash2 size={17}/></button></div>)}</div></section>)}</>}
    <div className="admin-bottom"><span><LockKeyhole size={14}/> Drafts are private until you publish.</span><button className="text-button" onClick={() => { if (window.confirm('Reset your draft to the original website content?')) setDraft(structuredClone(defaultContent)) }}>Reset to original <ArrowRight size={16}/></button></div>
  </div></main>
}

function HeartIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg> }
