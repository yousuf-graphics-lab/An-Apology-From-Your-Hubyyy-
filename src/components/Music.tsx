import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

export default function Music({ onLabel = 'Sound on', offLabel = 'Sound off' }: { onLabel?: string; offLabel?: string }) {
  const [playing, setPlaying] = useState(false)
  const context = useRef<AudioContext | null>(null)
  const gain = useRef<GainNode | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const index = useRef(0)
  const stop = () => { if (timer.current) clearInterval(timer.current); timer.current = null; if (gain.current && context.current) gain.current.gain.setTargetAtTime(0, context.current.currentTime, .3) }
  useEffect(() => () => { stop(); void context.current?.close() }, [])
  const toggle = async () => {
    if (playing) { stop(); setPlaying(false); return }
    if (!context.current) {
      const Audio = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Audio) return
      context.current = new Audio(); gain.current = context.current.createGain(); gain.current.gain.value = 0; gain.current.connect(context.current.destination)
    }
    await context.current.resume(); gain.current!.gain.setTargetAtTime(.12, context.current.currentTime, .6)
    const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66, 220, 261.63, 329.63, 392, 349.23, 329.63, 293.66, 261.63]
    const play = () => {
      if (!context.current || !gain.current) return
      const now = context.current.currentTime; const note = notes[index.current++ % notes.length]
      for (const [frequency, volume] of [[note, .34], [note * 2, .055], [note * 3, .015]]) {
        const oscillator = context.current.createOscillator(); const envelope = context.current.createGain()
        oscillator.type = 'sine'; oscillator.frequency.value = frequency; envelope.gain.setValueAtTime(0, now); envelope.gain.linearRampToValueAtTime(volume, now + .08); envelope.gain.exponentialRampToValueAtTime(.001, now + 3.3)
        oscillator.connect(envelope); envelope.connect(gain.current); oscillator.start(now); oscillator.stop(now + 3.4)
      }
    }
    play(); timer.current = setInterval(play, 1700); setPlaying(true)
  }
  return <button className="music-button" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Mute gentle music' : 'Play gentle music'}>{playing ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span>{playing ? onLabel : offLabel}</span></button>
}
