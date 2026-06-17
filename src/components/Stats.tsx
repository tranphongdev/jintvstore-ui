import { useState, useEffect, useRef } from 'react'

interface CounterProps {
  endValue: number
  suffix?: string
  label: string
  description: string
}

function AnimatedCounter({ endValue, suffix = '', label, description }: CounterProps) {
  const [count, setCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasTriggered = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true

          let startTimestamp: number | null = null
          const duration = 2000 // 2 seconds animation duration

          const animate = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp
            const elapsed = timestamp - startTimestamp
            const progress = Math.min(elapsed / duration, 1)

            // Easing function for smoother numeric deceleration (easeOutExpo-like)
            const easeOutProgress = 1 - Math.pow(2, -10 * progress)
            const currentValue = Math.floor(easeOutProgress * endValue)

            setCount(currentValue)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(endValue) // Ensure we land exactly at endValue
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.1 }
    )

    const currentRef = containerRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [endValue])

  return (
    <div
      ref={containerRef}
      className='flex flex-col items-center justify-center p-8 bg-gray-bg border border-primary/5 rounded-2xl relative overflow-hidden group shadow-[0_8px_30px_rgba(17,16,56,0.02)] hover:shadow-[0_12px_45px_rgba(215,166,90,0.06)] hover:border-gold/20 transition-all duration-500'
    >
      {/* Dynamic Gold Accent Line */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-linear-to-r from-transparent via-gold to-transparent opacity-40 group-hover:w-full group-hover:opacity-100 transition-all duration-700' />

      {/* Large Counter Number */}
      <div className=' text-6xl md:text-7xl lg:text-8xl text-primary font-bold tracking-tight mb-2 flex items-baseline'>
        <span className='tabular-nums font-bold text-primary select-none'>{count}</span>
        <span className='text-gold text-4xl ml-1 font-bold'>{suffix}</span>
      </div>

      {/* Structured Label */}
      <div className=' text-lg md:text-xl text-primary tracking-wider font-semibold uppercase mb-1'>{label}</div>

      {/* Sub-description styling */}
      <div className='text-xs text-gray-text text-center max-w-[200px]'>{description}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section id='stats-section' className='bg-gray-bg/50 py-16 px-6 md:px-12 border-y border-primary/5'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8'>
          <AnimatedCounter
            endValue={240}
            suffix='+'
            label='BẢN THIẾT KẾ ĐỘC QUYỀN'
            description='Được chấp bút bởi các họa sĩ hàng đầu, mang phong cách sử thi hào hùng.'
          />
          <AnimatedCounter
            endValue={52}
            suffix=''
            label='ĐỐI TÁC HỢP TÁC'
            description='Liên minh phân phối toàn cầu, đem đến chất lượng thẻ bài kiểm định quốc tế.'
          />
          <AnimatedCounter
            endValue={999}
            suffix='★'
            label='ĐÁNH SỐ GIỚI HẠN'
            description='Mỗi thiết kế chỉ sản xuất đúng 999 bản in trên toàn cầu, không tái bản.'
          />
        </div>
      </div>
    </section>
  )
}
