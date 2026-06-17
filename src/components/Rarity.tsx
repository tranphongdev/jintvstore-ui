import React from 'react'
import { motion } from 'motion/react'
import { ShieldAlert, Award, Flame, Sparkles } from 'lucide-react'

interface RarityCard {
  id: string
  name: string
  title: string
  badge: string
  stars: string
  borderColors: string
  glowColor: string
  icon: React.ReactNode
  bgGradient: string
  stats: { rate: string; count: string; effect: string }
  imageUrl: string
}

export default function Rarity() {
  const rarities: RarityCard[] = [
    {
      id: 'normal',
      name: 'Thường',
      title: 'COMMON CARD',
      badge: 'Tỉ Lệ Rớt: 65%',
      stars: '★★☆☆☆',
      borderColors: 'border-primary/10 group-hover:border-primary/30',
      glowColor: 'group-hover:shadow-[0_10px_30px_rgba(17,16,56,0.06)]',
      icon: <ShieldAlert className='w-5 h-5 text-primary/70' />,
      bgGradient: 'from-primary/5 to-transparent',
      stats: { rate: 'Cơ Bản', count: '120 Mẫu', effect: 'Không Hiệu Ứng' },
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rare',
      name: 'Hiếm',
      title: 'RARE CARD',
      badge: 'Tỉ Lệ Rớt: 25%',
      stars: '★★★☆☆',
      borderColors: 'border-primary/15 group-hover:border-gold/40',
      glowColor: 'group-hover:shadow-[0_15px_35px_rgba(215,166,90,0.15)]',
      icon: <Award className='w-5 h-5 text-gold' />,
      bgGradient: 'from-gold/5 to-transparent',
      stats: { rate: 'Phủ Kim Sơ Cấp', count: '80 Mẫu', effect: 'Phản Quang Vàng' },
      imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'epic',
      name: 'Sử Thi',
      title: 'EPIC CARD',
      badge: 'Tỉ Lệ Rớt: 8.5%',
      stars: '★★★★☆',
      borderColors: 'border-primary/20 group-hover:border-gold/60',
      glowColor: 'group-hover:shadow-[0_20px_45px_rgba(215,166,90,0.25)]',
      icon: <Flame className='w-5 h-5 text-gold-light' />,
      bgGradient: 'from-gold-light/10 to-transparent',
      stats: { rate: 'Ép Kim & Vân 3D', count: '30 Mẫu', effect: 'Hologram Đa Góc' },
      imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'legendary',
      name: 'Huyền Thoại',
      title: 'LEGENDARY CARD',
      badge: 'Tỉ Lệ Rớt: 1.5%',
      stars: '★★★★★',
      borderColors: 'border-primary/25 group-hover:border-gold',
      glowColor: 'group-hover:shadow-[0_25px_50px_rgba(215,166,90,0.4)]',
      icon: <Sparkles className='w-5 h-5 text-gold animate-bounce' />,
      bgGradient: 'from-gold/20 to-transparent',
      stats: { rate: 'Phủ Khảm Kim Cương', count: '10 Mẫu', effect: 'Rainbow Sparkle #/99' },
      imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80'
    }
  ]

  return (
    <section id='rarity-section' className='py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden'>
      {/* Title block */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className='text-center max-w-3xl mx-auto mb-16'
      >
        <span className=' text-sm font-bold text-gold tracking-widest uppercase block mb-3'>PHÂN PHỐI MINH BẠCH</span>
        <h2 className=' text-4xl sm:text-5xl md:text-6xl text-primary font-bold tracking-tight uppercase leading-[0.9] mb-4'>
          HỆ THỐNG ĐỘ HIẾM THẺ BÀI
        </h2>
        <div className='w-20 h-0.5 bg-gold mx-auto mb-6' />
        <p className='text-sm md:text-base text-gray-text'>
          Độ khan hiếm là giá trị cốt lõi của JIN TV Card. Chúng tôi cam kết tỉ lệ rớt chính xác trên mỗi pack thẻ bài
          và số hiệu kiểm định được khắc chìm tinh tế.
        </p>
      </motion.div>

      {/* Grid containing 4 cards horizontally */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {rarities.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: index * 0.12 }}
            whileHover={{ y: -8 }}
            className={`group flex flex-col bg-gray-bg rounded-2xl border ${item.borderColors} ${item.glowColor} transition-all duration-500 ease-cubic overflow-hidden shadow-sm`}
          >
            {/* Card Visual Artwork */}
            <div className='relative aspect-4/3 w-full overflow-hidden bg-primary/95'>
              <img
                src={item.imageUrl}
                alt={item.name}
                className='w-full h-full object-cover object-center grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105'
                referrerPolicy='no-referrer'
              />
              <div className='absolute inset-0 bg-linear-to-t from-gray-bg via-transparent to-transparent z-10' />

              {/* Rarity label over artwork */}
              <div className='absolute top-4 left-4 z-20 bg-primary/90 text-gray-bg border border-gold/20 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest'>
                {item.badge}
              </div>
            </div>

            {/* Card Context Content */}
            <div className='p-6 flex-1 flex flex-col justify-between text-left relative z-20'>
              {/* Header */}
              <div className='mb-4'>
                <div className='flex items-center justify-between mb-1'>
                  <h3 className=' text-2xl tracking-wide text-primary transition-colors group-hover:text-gold'>
                    {item.name}
                  </h3>
                  {item.icon}
                </div>
                <div className='text-[10px] text-gray-text font-semibold uppercase tracking-widest'>
                  {item.stars} · {item.title}
                </div>
              </div>

              {/* Spec lines inside a structured card box */}
              <div className='space-y-2 border-t border-primary/5 pt-4'>
                <div className='flex justify-between items-center text-xs'>
                  <span className='text-gray-text'>Kỹ thuật in</span>
                  <span className='font-medium text-primary text-right'>{item.stats.rate}</span>
                </div>
                <div className='flex justify-between items-center text-xs'>
                  <span className='text-gray-text'>Quy mô xuất</span>
                  <span className='font-medium text-primary text-right'>{item.stats.count}</span>
                </div>
                <div className='flex justify-between items-center text-xs'>
                  <span className='text-gray-text'>Hologram</span>
                  <span className='font-medium text-gold text-right'>{item.stats.effect}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
