import React, { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

export default function HeroCardStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [entranceCompleted, setEntranceCompleted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile view dynamically for layout and size scaling
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Motion values for smooth 3D mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth spring physics for parallax tracking
  const springConfig = { damping: 25, stiffness: 120, mass: 1 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  // Map normalized coordinates [-0.5, 0.5] to degrees [-4, 4] for X and [-8, 8] for Y as requested
  // rotateX is driven by mouseY * 4, rotateY is driven by mouseX * 8
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [6, -6]) // driven by mouseY
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]) // driven by mouseX

  // Track mouse coordinates inside container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isMobile) return
    const rect = containerRef.current.getBoundingClientRect()
    // Normalized coordinates (-0.5 to 0.5)
    const normX = (e.clientX - rect.left) / rect.width - 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(normX)
    mouseY.set(normY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setHoveredIndex(null)
  }

  useEffect(() => {
    // Enable interactive states 1 second after mount (after entrance finishes)
    const timer = setTimeout(() => {
      setEntranceCompleted(true)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  const cardImages = [
    {
      id: 0,
      url: 'https://jintvstore.com/storage/hero/01KTHE1CVP13NXJYA5PKK81ETZ.png',
      name: 'Trieu Van Legendary Card',
      baseRotation: -12,
      floatingDelay: 0
    },
    {
      id: 1,
      url: 'https://jintvstore.com/storage/hero/01KTHE1CVCZD5VKZP3ZMN4VCNA.png',
      name: 'Guan Yu Legendary Card',
      baseRotation: 0,
      floatingDelay: 0.8
    },
    {
      id: 2,
      url: 'https://jintvstore.com/storage/hero/01KTHE4NP2YB2G125ZYQAWZVGC.png',
      name: 'Lu Bu Epic Card',
      baseRotation: 12,
      floatingDelay: 1.6
    }
  ]

  // Mobile tap cycle support
  const handleCardTap = (index: number, e: React.MouseEvent | React.TouchEvent) => {
    if (!entranceCompleted) return
    e.stopPropagation()
    if (hoveredIndex === index) {
      // Tap again to close focus
      setHoveredIndex(null)
    } else {
      setHoveredIndex(index)
    }
  }

  return (
    <div
      className='relative w-full h-[440px] sm:h-[540px] md:h-[620px] flex items-center justify-center select-none'
      style={{ perspective: 1000 }}
      onClick={() => isMobile && setHoveredIndex(null)}
    >
      {/* Parallax Wrapper Container */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className='relative w-full max-w-[480px] sm:max-w-[550px] h-full flex items-center justify-center cursor-pointer will-change-transform'
        style={{
          rotateX: isMobile ? 0 : tiltX,
          rotateY: isMobile ? 0 : tiltY,
          transformStyle: 'preserve-3d'
        }}
        id='hero-cards-deck'
      >
        {cardImages.map((card, i) => {
          // Compute state checks
          const isTargeted = hoveredIndex === i
          const isNothingHovered = hoveredIndex === null

          // Compute Z-Index
          let zIndex = 10
          if (i === 1) zIndex = 20 // Center is on top by default
          if (!isNothingHovered) {
            zIndex = isTargeted ? 40 : 10
          }

          // Compute Translation offset parameters
          // Mobile scaling: make cards wider and keep translations proportional
          const cardWidthClass = 'w-[190px] sm:w-[260px] md:w-[300px] lg:w-[320px]'

          // Tight translation offsets to prevent viewport overflow completely while looking gorgeous
          const translationOffset = isMobile ? 60 : 130

          // Entrance states
          const entranceInitial =
            i === 1
              ? { opacity: 0, scale: 0.7, y: 50, x: 0, rotate: 0 }
              : i === 0
                ? { opacity: 0, scale: 0.9, x: isMobile ? -150 : -300, y: 0, rotate: -25 }
                : { opacity: 0, scale: 0.9, x: isMobile ? 150 : 300, y: 0, rotate: 25 }

          const entranceAnimate =
            i === 1
              ? { opacity: 1, scale: 1, y: 0, x: 0, rotate: 0 }
              : i === 0
                ? { opacity: 1, scale: 1, x: 0, y: 0, rotate: -12 }
                : { opacity: 1, scale: 1, x: 0, y: 0, rotate: 12 }

          const standardRotation = card.baseRotation
          const standardTranslateX = i === 0 ? -translationOffset : i === 2 ? translationOffset : 0

          return (
            <motion.div
              key={card.id}
              initial={entranceInitial}
              animate={
                !entranceCompleted
                  ? entranceAnimate
                  : {
                      // Once loaded, we bind to our active interactive state
                      opacity: isTargeted ? 1 : isNothingHovered ? 1 : 0.4,
                      x: isTargeted
                        ? standardTranslateX * (isMobile ? 0.2 : 0.4)
                        : isNothingHovered
                          ? standardTranslateX
                          : standardTranslateX * 0.9,
                      y: isTargeted ? (isMobile ? -25 : -35) : 0,
                      rotate: isTargeted
                        ? 0 // level off rotation when hovering/focusing
                        : isNothingHovered
                          ? standardRotation
                          : standardRotation * 0.8,
                      scale: isTargeted
                        ? isMobile
                          ? 1.05
                          : 1.08 // scale on hover/focus
                        : isNothingHovered
                          ? 1
                          : 0.92 // scale down others
                    }
              }
              transition={{
                type: 'spring',
                damping: 24,
                stiffness: 110,
                mass: 0.9,
                delay: !entranceCompleted ? i * 0.15 : 0 // stagger 0.15s initially
              }}
              className={`absolute ${cardWidthClass} aspect-2/3 rounded-2xl will-change-transform shadow-[0_10px_35px_rgba(0,0,0,0.12)] bg-transparent`}
              style={{
                zIndex: zIndex,
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={() => !isMobile && entranceCompleted && setHoveredIndex(i)}
              onMouseLeave={() => !isMobile && entranceCompleted && setHoveredIndex(null)}
              onClick={(e) => handleCardTap(i, e)}
            >
              {/* Float Animation Wrapper */}
              <motion.div
                animate={
                  isTargeted
                    ? { y: 0 } // disable float on active hover targeting
                    : {
                        y: [0, -10, 0] // float translateY: 0px -> -10px -> 0px
                      }
                }
                transition={
                  isTargeted
                    ? {}
                    : {
                        duration: 4,
                        repeat: Infinity,
                        repeatType: 'loop',
                        ease: 'easeInOut',
                        delay: card.floatingDelay
                      }
                }
                className='w-full h-full relative rounded-2xl overflow-hidden transition-all duration-500 ease-cubic'
                style={{
                  filter: isTargeted
                    ? 'grayscale(0%) brightness(1.1) contrast(1.05) drop-shadow(0 20px 45px rgba(17,16,56,.2))'
                    : isNothingHovered
                      ? i === 1
                        ? 'grayscale(0%) brightness(1) drop-shadow(0 10px 25px rgba(17,16,56,.1))'
                        : 'grayscale(100%) brightness(0.9) drop-shadow(0 6px 15px rgba(0,0,0,.06))'
                      : 'grayscale(100%) brightness(0.6) drop-shadow(0 4px 10px rgba(0,0,0,.03))',
                  transitionProperty: 'filter, transform',
                  transitionDuration: '500ms',
                  transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)'
                }}
              >
                {/* Gold Shining Overlay on Hover */}
                <div
                  className={`absolute inset-0 z-30 pointer-events-none rounded-2xl bg-linear-to-tr from-transparent via-gold-light/15 to-transparent transition-opacity duration-500 ${
                    isTargeted ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Highly Realistic 3D Trading Card Face */}
                <div className='w-full h-full bg-primary/95 border-2 border-gold/30 hover:border-gold rounded-2xl flex flex-col p-1.5 sm:p-2.5 relative'>
                  {/* Holographic sparkle effect under-layer */}
                  {isTargeted && (
                    <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent mix-blend-overlay z-10' />
                  )}

                  {/* Top bar */}
                  <div className='flex justify-between items-center text-[8px] sm:text-[10px] text-gold font-bold tracking-wider z-20'>
                    <span>LIMITED</span>
                    <span>#{(i + 1) * 99}/999</span>
                  </div>

                  {/* Actual Card Artwork Image */}
                  <div className='flex-1 relative my-1.5 sm:my-2 overflow-hidden rounded-lg bg-primary border border-gold/15 select-none z-10'>
                    <img
                      src={card.url}
                      alt={card.name}
                      className='w-full h-full object-cover object-center pointer-events-none'
                    />

                    {/* Shimmer overlay */}
                    <div className='absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent z-10' />
                  </div>

                  {/* Bottom details inside the card */}
                  <div className='text-left z-20'>
                    <span className='inline-block text-[7px] sm:text-[9px] bg-gold text-primary font-bold px-1 sm:px-1.5 py-0.5 rounded-sm tracking-widest uppercase mb-0.5 sm:mb-1'>
                      {i === 2 ? 'SỬ THI' : 'HUYỀN THOẠI'}
                    </span>
                    <h4 className=' text-sm sm:text-lg leading-tight text-white tracking-wide'>
                      {i === 0 ? 'TRIỆU VÂN' : i === 1 ? 'QUAN VŨ' : 'LÃ BỐ'}
                    </h4>
                    <p className='text-[7px] sm:text-[9px] text-gray-card/60'>PHONG THẦN ĐẤU TRƯỜNG</p>
                  </div>

                  {/* Attack / Def stats block */}
                  <div className='absolute bottom-1.5 sm:bottom-2.5 right-1.5 sm:right-2.5 bg-gold text-primary font-bold text-[7px] sm:text-[9px] px-1 sm:px-1.5 py-0.5 rounded-l flex items-center gap-1 z-20'>
                    <span>ATK {i === 2 ? '9000' : '9999'}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
