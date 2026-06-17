import { motion } from 'motion/react'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Benefits from '../components/Benefits'
import Rarity from '../components/Rarity'
import FeaturedCards from '../components/FeaturedCards'
import MysteryBox from '../components/MysteryBox'
import type { CardItem } from '../type'

interface HomeProps {
  onAdd: (card: CardItem) => void
}

export default function Home({ onAdd }: HomeProps) {
  // Global scrolling Section Reveal Animation
  const revealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    }
  }

  return (
    <>
      {/* HERO SECTION */}
      <Hero />

      {/* STATS SECTION */}
      <motion.div
        variants={revealVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: '-100px' }}
      >
        <Stats />
      </motion.div>

      {/* BENEFITS MARQUEE BAR */}
      <Benefits />

      {/* CARD RARITY SECTION */}
      <motion.div
        variants={revealVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: '-100px' }}
      >
        <Rarity />
      </motion.div>

      {/* FEATURED CARDS GRID */}
      <motion.div
        variants={revealVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: '-100px' }}
      >
        <FeaturedCards onAdd={onAdd} />
      </motion.div>

      {/* MYSTERY BOX SECTION */}
      <motion.div
        variants={revealVariants}
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, margin: '-100px' }}
      >
        <MysteryBox />
      </motion.div>
    </>
  )
}
