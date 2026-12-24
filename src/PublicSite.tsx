import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Flower2, Heart, Menu, MoveUpRight, X } from 'lucide-react'
import type { Memory, SiteContent } from './data'
import { Botanical, FlowerArt, GalleryArt, Petals, RoseIcon, Sparkle } from './components/Decorations'
import Envelope from './components/Envelope'
import Modal from './components/Modal'
import Music from './components/Music'
import SiteImage from './components/SiteImage'

const softEase = [0.22, 1, 0.36, 1] as const
const heroEntrance = { hidden: { opacity: .8, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: softEase } } }

function SectionLabel({ children }: { children: React.ReactNode }) { return <p className="section-label"><span/>{children}<span/></p> }
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: .88, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: reduce ? 0 : .75, delay: reduce ? 0 : Math.min(delay, .3), ease: softEase }}>{children}</motion.div>
}

const bouquet = '/images/bouquet-photo.webp'
const rosePositions = [{ x: 24, y: 19 }, { x: 45, y: 23 }, { x: 69, y: 33 }, { x: 42, y: 41 }, { x: 75, y: 51 }]

export default function PublicSite({ content: c, loading }: { content: SiteContent; loading: boolean }) {
  const [menu, setMenu] = useState(false)
  const [letter, setLetter] = useState<'first' | 'last' | null>(null)
  const [opened, setOpened] = useState(false)
  const [bouquetOpen, setBouquetOpen] = useState(false)
  const [blooming, setBlooming] = useState(false)
  const [rose, setRose] = useState<number | null>(null)
  const [memory, setMemory] = useState<Memory | null>(null)
  const [compliment, setCompliment] = useState<number | null>(null)
  const [gallery, setGallery] = useState<number | null>(null)
  const [hug, setHug] = useState(false)
  const letterTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const bouquetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reduceMotion = useReducedMotion()
  const closeLetter = useCallback(() => { if (letterTimer.current) clearTimeout(letterTimer.current); setLetter(null) }, [])
  const closeMemory = useCallback(() => setMemory(null), [])
  const closeGallery = useCallback(() => setGallery(null), [])
  const closeHug = useCallback(() => setHug(false), [])
  useEffect(() => () => { if (letterTimer.current) clearTimeout(letterTimer.current); if (bouquetTimer.current) clearTimeout(bouquetTimer.current) }, [])
  useEffect(() => {
    if (!menu) return
    const dismiss = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', dismiss)
    return () => window.removeEventListener('keydown', dismiss)
  }, [menu])
  useEffect(() => {
    if (gallery === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setGallery(i => i === null ? null : (i + 1) % c.gallery.length)
      if (e.key === 'ArrowLeft') setGallery(i => i === null ? null : (i - 1 + c.gallery.length) % c.gallery.length)
    }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [gallery, c.gallery.length])
  const go = (id: string) => {
    setMenu(false)
    const target = document.getElementById(id)
    if (!target) return
    const header = document.querySelector<HTMLElement>('.site-header')?.offsetHeight || 0
    const banner = document.querySelector<HTMLElement>('.preview-banner')?.offsetHeight || 0
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - header - banner - 15), behavior: reduceMotion ? 'auto' : 'smooth' })
  }
  const openLetter = (which: 'first' | 'last') => {
    if (letterTimer.current) clearTimeout(letterTimer.current)
    setLetter(which); setOpened(false)
    if (reduceMotion) setOpened(true)
    else letterTimer.current = setTimeout(() => setOpened(true), 340)
  }
  const openBouquet = () => {
    if (bouquetOpen) { setRose(i => c.roseMessages.length ? (i === null ? 0 : (i + 1) % c.roseMessages.length) : null); return }
    if (blooming) return
    if (reduceMotion) { setBouquetOpen(true); return }
    setBlooming(true)
    bouquetTimer.current = setTimeout(() => { setBouquetOpen(true); setBlooming(false) }, 480)
  }
  const futureMemory: Memory = { id: 'future', title: c.futureTitle, date: '', description: c.futureMessage, note: c.ui.futureNote, image: '', flower: 'rose', special: true }
  const galleryItem = gallery === null ? null : c.gallery[gallery]
  const roseMessage = rose !== null && c.roseMessages.length ? c.roseMessages[rose % c.roseMessages.length] : null
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="A little world for Samiya, home"><RoseIcon size={35}/><span>{c.ui.brandTitle}<span>{c.ui.brandSubtitle}</span></span></a>
      <nav id="main-navigation" className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        <a href="#letter" onClick={() => setMenu(false)}>{c.ui.navLetter}</a><a href="#flowers" onClick={() => setMenu(false)}>{c.ui.navFlowers}</a><a href="#memories" onClick={() => setMenu(false)}>{c.ui.navMemories}</a><a href="#promises" onClick={() => setMenu(false)}>{c.ui.navPromises}</a>
      </nav>
      <div className="header-actions"><Music onLabel={c.ui.soundOn} offLabel={c.ui.soundOff}/><button className="menu-button icon-button" aria-expanded={menu} aria-controls="main-navigation" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={23}/> : <Menu size={23}/>}</button></div>
    </header>
    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-wash"/><Petals count={10}/><Botanical className="hero-botanical"/>
        <div className="hero-inner">
          <motion.div className="hero-copy" initial={reduceMotion ? false : 'hidden'} animate="visible" transition={{ staggerChildren: .085, delayChildren: .08 }}>
            <motion.p className="hero-eyebrow" variants={heroEntrance}><span/>{c.heroEyebrow}<span/></motion.p>
            <motion.h1 id="hero-title" variants={heroEntrance}>{c.heroTitle}<br/><em>{c.heroName}</em><span className="hero-title-dot">.</span></motion.h1>
            <motion.p className="hero-intro" variants={heroEntrance}>{c.heroIntro}</motion.p>
            <motion.p className="hero-credit" variants={heroEntrance}>{c.heroCredit}</motion.p>
            <motion.button className="primary-button hero-button" variants={heroEntrance} onClick={() => openLetter('first')} aria-label={c.heroButton} aria-haspopup="dialog">{c.heroButton.endsWith('♡') ? c.heroButton.slice(0, -1).trimEnd() : c.heroButton} <Heart size={18} strokeWidth={1.5} aria-hidden="true"/><ArrowRight size={19} aria-hidden="true"/></motion.button>
            <motion.p className="hero-footnote" variants={heroEntrance}>{c.heroFootnote}</motion.p>
          </motion.div>
          <div className="hero-art">
            <div className="hero-halo"/><div className="hero-arch"/><img className="hero-bouquet" src={bouquet} alt="A luxurious bouquet of red and pink roses, white flowers, and baby's breath wrapped in blush paper and tied with a satin ribbon" fetchPriority="high"/>
            <div className="hero-handwriting">{c.ui.heroHandwriting} <svg viewBox="0 0 90 65" fill="none" aria-hidden="true"><path d="M4 4c49 0 63 14 56 33-4 10-16 10-19 5-4-7 7-15 18-7 13 9 15 18 14 26m-8-8 8 8 7-10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></div>
            <Sparkle className="hero-sparkle one" size={28}/><Sparkle className="hero-sparkle two" size={18}/><Sparkle className="hero-sparkle three" size={15}/>
            <span className="hero-art-caption">{c.ui.heroArtCaption}</span>
          </div>
        </div>
        <div className="hero-bottom"><span>{c.ui.heroBottomLeft}</span><button onClick={() => go('letter')} aria-label="Scroll to the letter"><span>{c.ui.heroScroll}</span><ArrowDown size={17}/></button><span>{c.ui.heroBottomRight} <Heart size={13}/></span></div>
      </section>

      <section className="letter-section section" id="letter" aria-labelledby="letter-title">
        <div className="section-inner letter-layout"><Reveal className="letter-visual"><div className="letter-orbit"/><Envelope onOpen={() => openLetter('first')} label={c.ui.letterEnvelopeName} instruction={c.ui.letterEnvelopeInstruction} paper={c.ui.letterEnvelopePaper}/><span className="letter-note">{c.ui.letterNote}</span><Sparkle className="letter-sparkle" size={22}/></Reveal><Reveal className="letter-copy" delay={.15}><SectionLabel>{c.letterEyebrow}</SectionLabel><h2 id="letter-title">{c.letterHeading}</h2><p>{c.letterDescription}</p><button className="text-button" onClick={() => openLetter('first')}>{c.ui.letterRead} <ArrowRight size={18}/></button></Reveal></div>
      </section>

      <section className="bouquet-section section" id="flowers" aria-labelledby="bouquet-title">
        <Petals count={bouquetOpen ? 14 : 7}/>
        <div className="section-inner bouquet-layout">
          <Reveal className="bouquet-copy"><SectionLabel>{c.bouquetEyebrow}</SectionLabel><h2 id="bouquet-title">{c.bouquetHeading}</h2><p>{c.bouquetDescription}</p><button className="primary-button" onClick={openBouquet} disabled={blooming || (bouquetOpen && !c.roseMessages.length)} aria-busy={blooming}>{blooming ? c.ui.bouquetBlooming : bouquetOpen ? c.ui.bouquetOpenButton : c.bouquetButton}<Flower2 size={19}/></button><AnimatePresence>{bouquetOpen && <motion.p className="bouquet-note" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .6, ease: softEase }}><span aria-hidden="true">“</span>{c.bouquetNote}<span aria-hidden="true">”</span></motion.p>}</AnimatePresence></Reveal>
          <Reveal className="bouquet-visual">
            <div className="bouquet-glow"/>
            <motion.div className={`bouquet-stage ${bouquetOpen ? 'is-open' : ''} ${blooming ? 'is-blooming' : ''}`} animate={blooming && !reduceMotion ? { rotate: [0, -2, 2, 0], scale: [1, 1.035, 1] } : { rotate: 0, scale: 1 }} transition={{ duration: .6, ease: softEase }}>
              <img className="bouquet-image bouquet-image-closed" src="/images/bouquet-closed.webp" alt={bouquetOpen ? '' : 'A closed bouquet wrapped in blush paper and tied with a satin ribbon'} aria-hidden={bouquetOpen || undefined} loading="lazy"/>
              <img className="bouquet-image bouquet-image-open" src={bouquet} alt={bouquetOpen ? 'A beautiful bouquet of roses and white flowers wrapped in blush paper' : ''} aria-hidden={!bouquetOpen || undefined} loading="lazy"/>
              <div className="bouquet-ribbon" aria-hidden={bouquetOpen || undefined}><span>{c.ui.bouquetRibbon}</span><Heart size={17}/></div>
              {bouquetOpen && rosePositions.slice(0, c.roseMessages.length).map((position, index) => <motion.button key={index} className={`rose-hotspot rose-${index} ${rose === index ? 'is-selected' : ''}`} style={{ left: `${position.x}%`, top: `${position.y}%` }} initial={reduceMotion ? false : { opacity: 0, scale: .75 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduceMotion ? 0 : .22 + index * .07, duration: .4, ease: softEase }} onClick={() => setRose(index)} aria-label={`Pick rose ${index + 1}`} aria-pressed={rose === index}><Sparkle size={19}/></motion.button>)}
            </motion.div>
            <AnimatePresence mode="wait">{roseMessage !== null && <motion.div className="rose-message" key={rose} role="status" initial={{ opacity: 0, y: 12, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: .98 }} transition={{ duration: reduceMotion ? 0 : .3, ease: softEase }}><Heart size={18}/><span>{roseMessage}</span><button onClick={() => setRose(null)} aria-label="Close rose message"><X size={17}/></button></motion.div>}</AnimatePresence>
            <span className="bouquet-caption">{bouquetOpen ? c.ui.bouquetCaptionOpen : c.ui.bouquetCaptionClosed}</span>
          </Reveal>
        </div>
      </section>

      <section className="garden-section section" id="memories" aria-labelledby="garden-title">
        <div className="section-inner"><Reveal className="section-heading"><SectionLabel>{c.gardenEyebrow}</SectionLabel><h2 id="garden-title">{c.gardenHeading}</h2><p>{c.gardenDescription}</p></Reveal>
          <div className="memory-garden">{c.memories.map((item, index) => <Reveal key={item.id} delay={index * .065}><button className={`memory-flower memory-${index % 3}`} onClick={() => setMemory(item)} aria-label={`${c.ui.memoryAction}: ${item.title}`} aria-haspopup="dialog"><FlowerArt type={item.flower}/><span className="memory-flower-title">{item.title}</span>{item.note && <span className="memory-card-note">{item.note}</span>}<small>{c.ui.memoryAction} <ArrowUpRight size={13}/></small></button></Reveal>)}</div>
          <Reveal className="future-memory"><button onClick={() => setMemory(futureMemory)} aria-haspopup="dialog"><Sparkle size={23}/><span>{c.futureTitle}</span><ArrowRight size={20}/></button></Reveal>
        </div>
      </section>

      <section className="adore-section section" id="adore" aria-labelledby="adore-title">
        <div className="section-inner"><Reveal className="section-heading"><SectionLabel>{c.adoreEyebrow}</SectionLabel><h2 id="adore-title">{c.adoreHeading}</h2><p>{c.adoreDescription}</p></Reveal>
          <div className="adore-grid">{c.compliments.map((text, index) => <Reveal key={index} delay={index * .045}><button className={`adore-card ${compliment === index ? 'is-revealed' : ''}`} onClick={() => setCompliment(compliment === index ? null : index)} aria-expanded={compliment === index} aria-controls={`adore-note-${index}`}><span className="adore-number">{String(index + 1).padStart(2, '0')}</span><span className="adore-mark" aria-hidden="true"><Sparkle size={25}/></span><span className="adore-card-text">{text}</span><span className="adore-card-action" id={`adore-note-${index}`}><span>{compliment === index ? c.ui.adoreRevealed : c.ui.adoreAction}</span><ArrowUpRight size={14}/></span></button></Reveal>)}</div>
          <Reveal><p className="adore-footer">{c.adoreFooter}</p></Reveal>
        </div>
      </section>

      <section className="gallery-section section" id="gallery" aria-labelledby="gallery-title"><div className="section-inner"><Reveal className="section-heading"><SectionLabel>{c.galleryEyebrow}</SectionLabel><h2 id="gallery-title">{c.galleryHeading}</h2><p>{c.galleryDescription}</p></Reveal><div className="gallery-grid">{c.gallery.map((item, index) => <Reveal key={item.id} delay={index * .08}><button className="gallery-card" onClick={() => setGallery(index)} aria-label={`Open ${item.caption}`}><div className="gallery-image">{item.image ? <SiteImage src={item.image} alt={item.caption} loading="lazy"/> : <GalleryArt type={item.illustration}/>}<span className="gallery-expand"><MoveUpRight size={20}/></span></div><div className="gallery-caption"><span>{item.caption}</span><small>{item.date || c.ui.galleryPlaceholderDate}</small></div></button></Reveal>)}</div></div></section>

      <section className="promise-section section" id="promises" aria-labelledby="promise-title"><div className="section-inner"><Reveal className="section-heading"><SectionLabel>{c.promiseEyebrow}</SectionLabel><h2 id="promise-title">{c.promiseHeading}</h2><p>{c.promiseDescription}</p></Reveal><div className="promise-grid">{c.promises.map((promise, index) => <Reveal key={index} delay={index * .05}><article className="promise-card"><span className="promise-icon"><RoseIcon size={28}/></span><span className="promise-number">0{index + 1}</span><p>{promise}</p></article></Reveal>)}</div></div></section>

      <section className="last-section section" id="last-letter" aria-labelledby="last-title"><Botanical className="last-botanical"/><div className="section-inner"><Reveal className="section-heading"><SectionLabel>{c.lastEyebrow}</SectionLabel><h2 id="last-title">{c.lastHeading}</h2><p>{c.lastDescription}</p></Reveal><Reveal><Envelope compact onOpen={() => openLetter('last')} label={c.ui.lastEnvelopeName} instruction={c.ui.lastEnvelopeInstruction} paper={c.ui.letterEnvelopePaper}/></Reveal><button className="text-button" onClick={() => openLetter('last')}>{c.lastButton}<ArrowRight size={18}/></button></div></section>

      <section className="final-section" id="forever" aria-labelledby="final-title"><div className="final-background"/><Petals count={8} dark/><div className="final-inner"><Reveal><Sparkle size={31}/><p className="final-eyebrow">{c.ui.finalEyebrow}</p><h2 id="final-title">{c.finalHeading}</h2><p className="final-subheading">{c.finalSubheading}</p><p className="final-text">{c.finalText}</p><p className="final-signature">{c.finalSignature}</p><button className="primary-button final-button" onClick={() => setHug(true)}>{c.finalButton}<Heart size={19}/></button><p className="final-optional">{c.ui.finalOptional}</p></Reveal></div><img className="final-bouquet" src={bouquet} alt="The bouquet, one more time, just for you" loading="lazy"/></section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#home"><RoseIcon size={30}/><span>{c.ui.brandTitle}<span>{c.ui.brandSubtitle}</span></span></a><p>{c.footer} <Heart size={14}/></p><button onClick={() => go('home')}>{c.ui.footerBack} <ArrowUpRight size={16}/></button></footer>
    {loading && <span className="sr-only" role="status">Loading your little world...</span>}
    <AnimatePresence mode="wait">
      {letter && <Modal key="letter" onClose={closeLetter} label={letter === 'first' ? 'A letter from my heart' : 'One last little letter'} className="letter-modal"><div className={`letter-open-envelope ${opened ? 'opened' : ''}`}><div className="letter-open-flap"/><RoseIcon size={29}/><span className="letter-open-name">{letter === 'first' ? c.ui.letterEnvelopeName : c.ui.lastEnvelopeName}</span></div><motion.div className="handwritten-paper" initial={reduceMotion ? false : { opacity: 0, y: 30, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: reduceMotion ? 0 : .4, duration: .65, ease: softEase }}><p className="paper-eyebrow">{c.ui.paperEyebrow}</p><div className="handwritten-text">{(letter === 'first' ? c.letter : c.lastLetter).split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div><Heart className="letter-heart" size={25} strokeWidth={1}/>{letter === 'first' && <button className="text-button" onClick={() => { closeLetter(); setTimeout(() => go('flowers'), reduceMotion ? 0 : 330) }}>{c.letterButton}<ArrowRight size={18}/></button>}</motion.div></Modal>}
      {memory && <Modal key="memory" onClose={closeMemory} label={memory.title} className="memory-modal"><FlowerArt type={memory.flower}/><p className="section-label">{memory.special ? c.ui.futureLabel : c.ui.memoryLabel}</p><h2>{memory.title}</h2>{memory.date && <p className="memory-date">{new Date(memory.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>}{memory.image && <SiteImage className="memory-photo" src={memory.image} alt={memory.title}/>}<p>{memory.description}</p><p className="memory-note">{memory.note}</p><button className="text-button" onClick={closeMemory}>{c.ui.memoryClose} <Heart size={17}/></button></Modal>}
      {galleryItem && <Modal key="gallery" onClose={closeGallery} label={galleryItem.caption} className="gallery-modal"><div className="lightbox-image">{galleryItem.image ? <SiteImage src={galleryItem.image} alt={galleryItem.caption}/> : <GalleryArt type={galleryItem.illustration}/>}</div><div className="lightbox-caption"><button className="icon-button" aria-label="Previous photo" onClick={() => setGallery(i => i === null ? null : (i - 1 + c.gallery.length) % c.gallery.length)}><ChevronLeft/></button><div><h2>{galleryItem.caption}</h2>{galleryItem.date && <p>{galleryItem.date}</p>}{galleryItem.description && <p>{galleryItem.description}</p>}</div><button className="icon-button" aria-label="Next photo" onClick={() => setGallery(i => i === null ? null : (i + 1) % c.gallery.length)}><ChevronRight/></button></div></Modal>}
      {hug && <Modal key="hug" onClose={closeHug} label="A little hug" className="hug-modal"><motion.div className="hug-heart" initial={reduceMotion ? false : { scale: .65, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 150, damping: 14 }}><Heart size={80} fill="currentColor" strokeWidth={.7}/></motion.div><Sparkle className="hug-sparkle" size={30}/><h2>{c.hugMessage}</h2><p>{c.ui.hugThanks}</p><button className="text-button" onClick={closeHug}>{c.ui.hugClose} <Check size={17}/></button></Modal>}
    </AnimatePresence>
  </>
}
