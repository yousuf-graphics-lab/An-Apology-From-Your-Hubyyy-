import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import { RoseIcon } from './Decorations'

export default function Envelope({ onOpen, compact = false, label = 'For Samiya', instruction, paper = 'A little love, just for you.' }: { onOpen: () => void; compact?: boolean; label?: string; instruction?: string; paper?: string }) {
  const reduceMotion = useReducedMotion()
  return <motion.button className={`envelope-button ${compact ? 'envelope-compact' : ''}`} onClick={onOpen} aria-label={`Open the envelope addressed to ${label}`} aria-haspopup="dialog" initial={false} animate="rest" whileHover={reduceMotion ? undefined : 'active'} whileFocus={reduceMotion ? undefined : 'active'} whileTap={reduceMotion ? undefined : 'pressed'}>
    <motion.div className="envelope" variants={{ rest: { rotate: -6, y: 0, scale: 1 }, active: { rotate: -3, y: -8, scale: 1 }, pressed: { rotate: -3, y: -5, scale: .98 } }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 19 }}>
      <div className="envelope-back"/>
      <div className="envelope-paper"><RoseIcon size={30}/><span>{paper}</span></div>
      <div className="envelope-flap"/>
      <div className="envelope-front"/>
      <div className="envelope-seal"><Heart size={19} strokeWidth={1.3}/></div>
      <span className="envelope-name">{label}</span>
    </motion.div>
    <span className="envelope-instruction">{instruction || (compact ? 'A little more love inside' : 'Sealed with a little love')} <ArrowRight size={15}/></span>
  </motion.button>
}
