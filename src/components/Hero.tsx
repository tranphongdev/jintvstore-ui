import { motion } from 'motion/react'
import HeroCardStack from './HeroCardStack'

export default function Hero() {
  return (
    <section
      id='hero-section'
      className='relative min-h-[90vh] pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex items-center overflow-hidden'
    >
      {/* Background Decorative Ambient Radial Glows */}
      <div className='absolute top-1/4 right-0 w-96 h-96 rounded-full bg-gold/10 filter blur-[90px] -z-10 pointer-events-none' />
      <div className='absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-primary/5 filter blur-[80px] -z-10 pointer-events-none' />

      <div className='w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center'>
        {/* Left column - CTA copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className='lg:col-span-6 flex flex-col items-start text-left z-10'
        >
          {/* Badge: "BỘ SƯU TẬP 2026" */}
          <div className='flex items-center gap-3 mb-6'>
            <span className='w-8 h-px bg-gold' />
            <span className='text-xs md:text-sm font-bold tracking-widest text-gold uppercase'>
              BỘ SƯU TẬP 2026
            </span>
          </div>

          {/* Heading */}
          <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-[80px] text-primary font-extrabold mb-6 max-w-[700px]'>
            JinTV Store
            <span className='text-gold italic ml-3 inline-block font-bold'>Nâng Tầm</span> <br />
            Đam Mê
          </h1>

          {/* Description */}
          <p className='text-base md:text-lg text-gray-text max-w-[480px] leading-relaxed mb-10'>
            Tạo nên bộ sưu tập của riêng bạn!
          </p>

          {/* 2 CTA Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16'>
            {/* CTA 1: Xem danh sách thẻ */}
            <motion.a
              href='#products-section'
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className='bg-gold text-primary text-center text-sm font-bold tracking-widest px-8 py-4.5 rounded-sm transition-all duration-300 flex items-center justify-center cursor-pointer uppercase'
            >
              XEM DANH SÁCH THẺ
            </motion.a>

            {/* CTA 2: Mua ngay */}
            <motion.a
              href='#mystery-box-section'
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className='bg-transparent text-primary text-center text-sm font-bold tracking-widest px-8 py-4.5 rounded-sm border border-primary/10 hover:border-primary/30 transition-all duration-300 flex items-center justify-center cursor-pointer uppercase'
            >
              MUA NGAY
            </motion.a>
          </div>

          {/* Stats Block */}
          <div className='flex gap-10 w-full'>
            <div>
              <div className='font-bebas text-4xl sm:text-5xl font-bold text-primary tracking-wide leading-none'>
                240+
              </div>
              <div className='text-[10px] text-gray-text font-bold tracking-wider uppercase mt-2'>
                MẪU THẺ
              </div>
            </div>
            <div>
              <div className='font-bebas text-4xl sm:text-5xl font-bold text-primary tracking-wide leading-none'>
                52
              </div>
              <div className='text-[10px] text-gray-text font-bold tracking-wider uppercase mt-2'>TƯỚNG</div>
            </div>
            <div>
              <div className='font-bebas text-4xl sm:text-5xl font-bold text-primary tracking-wide leading-none'>
                999
              </div>
              <div className='text-[10px] text-gray-text font-bold tracking-wider uppercase mt-2'>
                BẢN HUYỀN THOẠI
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column - Stacked animated cards */}
        <div className='lg:col-span-6 flex items-center justify-center relative'>
          <div className='w-full max-w-[500px]'>
            <HeroCardStack />
          </div>
        </div>
      </div>
    </section>
  )
}
