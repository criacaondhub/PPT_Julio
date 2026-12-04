import { MotionConfig } from 'framer-motion'
import { SLIDES } from '@/components/sections'
import { Deck } from '@/components/ui/Deck'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Deck slides={SLIDES} />
    </MotionConfig>
  )
}
