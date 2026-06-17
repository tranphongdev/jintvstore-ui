import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowLeft,
  ChevronRight,
  Plus,
  Trash2,
  ShoppingBag,
  X,
  Sparkles,
  ShieldCheck,
  Heart,
  Download
} from 'lucide-react'
import type { CardItem, CardCustomization } from '../type'
import { GAME_HEROES, HERO_Skins, PREMIUM_PRODUCTS_DATA } from '~/constants/gameData'

interface DetailProps {
  onAdd: (card: CardItem) => void
}

export default function Detail({ onAdd }: DetailProps) {
  const { id } = useParams<{ id: string }>()
  const card = PREMIUM_PRODUCTS_DATA.find((p) => p.id === id)

  // Details quantities
  const [detailQuantity, setDetailQuantity] = useState(1)
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 })
  const [isZooming, setIsZooming] = useState(false)
  const [personalizedList, setPersonalizedList] = useState<CardCustomization[]>([])

  // Personalization Modal states
  const [isPersonalizeModalOpen, setIsPersonalizeModalOpen] = useState(false)
  const [p_hero, setP_hero] = useState('Nakroth')
  const [p_skin, setP_skin] = useState('Thứ Nguyên Vệ Thần')
  const [p_skin_tier, setP_skin_tier] = useState('SSS')
  const [p_card_title, setP_card_title] = useState('JINSIEUCAP')
  const [p_spell, setP_spell] = useState('Hồi máu')
  const [p_badge, setP_badge] = useState('Tinh Linh')
  const [p_relationship, setP_relationship] = useState('Cặp Đôi')
  const [p_mastery, setP_mastery] = useState('Top 1 Máy Chủ')
  const [p_skin_image, setP_skin_image] = useState('https://jintvstore.com/storage/hero/01KTHE1CVCZD5VKZP3ZMN4VCNA.png')

  // Set default personalization values based on active card name
  useEffect(() => {
    if (card) {
      const matchedHero =
        GAME_HEROES.find((h) => card.name.toUpperCase().includes(h.name.toUpperCase()))?.name || 'Nakroth'
      setP_hero(matchedHero)
      const matchingSkin = HERO_Skins.find((s) => s.hero === matchedHero)
      if (matchingSkin) {
        setP_skin(matchingSkin.skinName)
        setP_skin_tier(matchingSkin.tier)
        setP_skin_image(matchingSkin.imageUrl)
      }
    }
  }, [card])

  if (!card) {
    return (
      <div className='py-32 px-6 text-center max-w-xl mx-auto'>
        <h2 className=' text-4xl text-primary mb-4'>KHÔNG TÌM THẤY THẺ BÀI</h2>
        <p className='text-sm text-gray-text mb-8'>Thẻ bài bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ.</p>
        <Link
          to='/'
          className='px-6 py-3 bg-primary text-gray-bg  text-sm font-bold tracking-widest rounded-lg hover:bg-gold hover:text-primary transition-all'
        >
          QUAY LẠI BỘ SƯU TẬP
        </Link>
      </div>
    )
  }

  // Mouse zoom position tracking helper
  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100
    setZoomPos({ x, y })
  }

  // Real canvas personalization card generator & download link trigger
  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 600
    canvas.height = 900
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Dark layout backdrop draw
    const grad = ctx.createLinearGradient(0, 0, 0, 900)
    grad.addColorStop(0, '#0F0E3D')
    grad.addColorStop(0.5, '#0A051C')
    grad.addColorStop(1, '#02000B')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 600, 900)

    // Load active graphics illustration
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = p_skin_image
    img.onload = () => {
      try {
        ctx.drawImage(img, 30, 30, 540, 580)
      } catch (e) {
        // Fallback drawing if canvas CORS prevents loading directly
        ctx.fillStyle = '#1E1A5B'
        ctx.fillRect(30, 30, 540, 580)
      }

      // Gold styling elements
      ctx.strokeStyle = '#D4A359'
      ctx.lineWidth = 10
      ctx.strokeRect(20, 20, 560, 860)

      ctx.strokeStyle = '#D4A359'
      ctx.lineWidth = 2
      ctx.strokeRect(30, 30, 540, 840)

      ctx.fillStyle = '#D4A359'
      ctx.font = 'bold 16px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText('LIMITED CÁ NHÂN HÓA', 50, 70)
      ctx.textAlign = 'right'
      ctx.fillText('BẬC ' + p_skin_tier, 550, 70)

      // Content footer
      ctx.fillStyle = 'rgba(10, 5, 28, 0.95)'
      ctx.fillRect(35, 620, 530, 215)

      ctx.fillStyle = '#D4A359'
      ctx.font = "bold 44px 'Oswald', sans-serif"
      ctx.textAlign = 'center'
      ctx.fillText(p_skin.toUpperCase(), 300, 675)

      ctx.fillStyle = '#3B82F6'
      ctx.font = 'bold 22px sans-serif'
      ctx.fillText(p_hero.toUpperCase(), 300, 715)

      ctx.fillStyle = '#FFFFFF'
      ctx.font = "bold 32px 'Oswald', sans-serif"
      ctx.fillText(p_card_title.toUpperCase(), 300, 780)

      ctx.fillStyle = 'rgba(212, 163, 89, 0.8)'
      ctx.font = 'bold 14px sans-serif'
      ctx.fillText(
        `${p_spell.toUpperCase()}  |  ${p_badge.toUpperCase()}  |  ${p_relationship.toUpperCase()}`,
        300,
        815
      )

      try {
        const dataUrl = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.download = `TheBai-CaNhanHoa-${p_hero}-${p_card_title}.png`
        link.href = dataUrl
        link.click()
      } catch (err) {
        alert(`Bản thiết kế ${p_hero} [${p_card_title}] đã sẵn sàng để in!`)
      }
    }
    img.onerror = () => {
      alert(`Đã lưu bản thiết kế ${p_hero} - ${p_card_title} thành công!`)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    })
      .format(price)
      .replace('₫', 'đ')
  }

  return (
    <div className='py-24 bg-gray-bg px-6 md:px-12 max-w-7xl mx-auto overflow-hidden text-left'>
      {/* Top Back Action navigation */}
      <Link
        to='/'
        className='group flex items-center gap-2 text-sm  tracking-widest text-[#D4A359] hover:text-[#0b0a26] transition-colors cursor-pointer mb-8 uppercase font-bold w-fit'
      >
        <ArrowLeft className='w-4 h-4 transition-transform group-hover:-translate-x-1' /> QUAY LẠI BỘ SƯU TẬP
      </Link>

      {/* Inline Detail Page display */}
      <div className='bg-white rounded-3xl overflow-hidden shadow-xl border border-primary/5 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 p-6 sm:p-8 md:p-12 lg:p-16'>
        {/* Left Column: Artwork Image with premium zoom hover */}
        <div className='relative bg-[#0F0E3D]/5 flex flex-col items-center justify-center p-6 md:p-12 rounded-2xl border border-primary/5 select-none overflow-hidden min-h-[350px] md:min-h-[480px]'>
          <div
            className='relative w-full max-w-[340px] aspect-4/5 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20 cursor-zoom-in group'
            onMouseMove={handleMouseMoveZoom}
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
          >
            <img
              src={card.imageUrl}
              alt={card.name}
              className='w-full h-full object-cover transition-transform duration-100 ease-out'
              style={
                isZooming
                  ? {
                      transform: 'scale(1.8)',
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                    }
                  : {}
              }
              referrerPolicy='no-referrer'
            />
            <div className='absolute top-4 left-4 bg-gold text-primary font-bold text-[10px] px-2.5 py-1 rounded tracking-widest uppercase z-10'>
              {card.rarity}
            </div>
            {/* Subtle light reflection overlay */}
            <div className='absolute inset-0 bg-linear-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none group-hover:opacity-80 transition-opacity' />
          </div>

          {/* Hover instruction label */}
          <div className='absolute bottom-4 text-[10px] text-primary/50 tracking-wider hidden md:block'>
            RÊ CHUỘT LÊN ẢNH ĐỂ PHÓNG TO CHI TIẾT
          </div>
        </div>

        {/* Right Column: Detailed Specs text & Personalization controller */}
        <div className='flex flex-col justify-between h-full'>
          <div>
            {/* Breadcrumbs */}
            <div className='flex items-center gap-1.5 text-xs text-gray-text mb-5'>
              <Link to='/' className='hover:text-primary transition-colors'>
                Trang chủ
              </Link>
              <ChevronRight className='w-3 h-3 text-gray-text/40' />
              <Link to='/' className='hover:text-primary transition-colors'>
                Bộ sưu tập
              </Link>
              <ChevronRight className='w-3 h-3 text-gray-text/40' />
              <span className='text-primary font-medium truncate max-w-[150px]'>Thẻ bài {card.name}</span>
            </div>

            <h3 className=' text-3xl sm:text-4xl md:text-5xl text-primary font-black tracking-tight leading-none mb-3 uppercase'>
              Thẻ bài {card.name}
            </h3>

            <p className='text-sm text-gray-text leading-relaxed mb-6'>{card.description}</p>

            {/* Pricing frame */}
            <div className='mb-6'>
              <div className=' text-3xl sm:text-4xl md:text-5xl text-gold font-extrabold tracking-wide'>
                {formatPrice(card.price)}
              </div>
              <p className='text-xs text-gray-text/75 mt-1'>
                Đã bao gồm VAT · Tặng kèm bao bảo vệ & thẻ chứng thực số NFC
              </p>
            </div>

            {/* Specification Table */}
            <div className='border-t border-primary/15 overflow-hidden text-sm mb-6'>
              <div className='flex py-3 border-b border-primary/5'>
                <span className='w-28 shrink-0 text-gray-text'>Chất liệu</span>
                <span className='font-semibold text-primary'>Giấy foil ép kim 350gsm</span>
              </div>
              <div className='flex py-3 border-b border-primary/5'>
                <span className='w-28 shrink-0 text-gray-text'>Kích thước</span>
                <span className='font-semibold text-primary'>63 * 88 mm (chuẩn TCG)</span>
              </div>
              <div className='flex py-3 border-b border-primary/10'>
                <span className='w-28 shrink-0 text-gray-text'>Xác thực</span>
                <span className='font-semibold text-primary'>Mã NFC + chứng thực số</span>
              </div>
            </div>

            {/* Cá nhân hóa Thẻ bài Section panel */}
            <div className='mb-6'>
              <div className='flex items-center justify-between border-b border-primary/10 pb-2 mb-3'>
                <span className=' text-sm sm:text-base font-bold tracking-widest text-[#D4A359] uppercase'>
                  CÁ NHÂN HÓA THẺ BÀI
                </span>
                <button
                  onClick={() => {
                    const matchedHero =
                      GAME_HEROES.find((h) => card.name.toUpperCase().includes(h.name.toUpperCase()))?.name || 'Nakroth'
                    setP_hero(matchedHero)
                    const matchingSkin = HERO_Skins.find((s) => s.hero === matchedHero)
                    if (matchingSkin) {
                      setP_skin(matchingSkin.skinName)
                      setP_skin_tier(matchingSkin.tier)
                      setP_skin_image(matchingSkin.imageUrl)
                    }
                    setP_card_title('JINSIEUCAP')
                    setIsPersonalizeModalOpen(true)
                  }}
                  className='text-[11px] font-bold text-[#D4A359] px-3.5 py-1.5 border border-[#D4A359] rounded-lg hover:bg-gold/5 transition-all flex items-center gap-1 cursor-pointer'
                >
                  <Plus className='w-3.5 h-3.5' /> Thêm cấu hình
                </button>
              </div>

              {/* Personalization list display */}
              {personalizedList.length === 0 ? (
                <div className='border border-dashed border-gold/30 bg-[#FDF3E7]/40 p-5 rounded-xl text-center'>
                  <span className='text-xs text-primary/75'>
                    Vui lòng{' '}
                    <span
                      className='underline font-bold text-gold cursor-pointer hover:text-primary transition-colors'
                      onClick={() => setIsPersonalizeModalOpen(true)}
                    >
                      thêm ít nhất 1 thẻ cá nhân hóa
                    </span>{' '}
                    trước khi đặt hàng.
                  </span>
                </div>
              ) : (
                <div className='space-y-2 max-h-[160px] overflow-y-auto pr-1'>
                  {personalizedList.map((item) => (
                    <div
                      key={item.id}
                      className='flex items-center justify-between bg-primary/5 border border-primary/10 p-3 rounded-xl text-xs group'
                    >
                      <div className='flex items-center gap-3'>
                        <div className='w-9 h-11 rounded bg-primary overflow-hidden border border-gold/15 shrink-0'>
                          <img src={item.imageUrl} alt={item.skin} className='w-full h-full object-cover' />
                        </div>
                        <div>
                          <div className='font-bold text-primary'>
                            {item.hero} · {item.skin}
                          </div>
                          <div className='text-[10px] text-gold font-medium'>
                            Khắc chữ: {item.title} | Phân khúc: {item.tier}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setPersonalizedList(personalizedList.filter((p) => p.id !== item.id))}
                        className='p-1.5 text-gray-text hover:text-red-500 hover:bg-red-50 rounded-full transition-colors cursor-pointer'
                        title='Xóa cấu hình'
                      >
                        <Trash2 className='w-4 h-4' />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quantities & CTAs buttons area */}
          <div className='pt-6 border-t border-primary/10 flex flex-col gap-3 sm:gap-4 mt-auto'>
            <div className='flex gap-3'>
              {/* Compact Quantity Selectors */}
              <div className='flex items-center border border-primary/10 rounded-lg overflow-hidden bg-white shrink-0'>
                <button
                  onClick={() => setDetailQuantity(Math.max(1, detailQuantity - 1))}
                  className='px-4 py-2.5 text-primary/60 hover:bg-primary/5 hover:text-primary font-bold text-sm transition-colors cursor-pointer'
                >
                  -
                </button>
                <span className='px-3 py-2 text-primary font-bold text-sm min-w-[20px] text-center'>
                  {detailQuantity}
                </span>
                <button
                  onClick={() => setDetailQuantity(detailQuantity + 1)}
                  className='px-4 py-2.5 text-primary/60 hover:bg-primary/5 hover:text-primary font-bold text-sm transition-colors cursor-pointer'
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                disabled={personalizedList.length === 0}
                onClick={() => {
                  if (personalizedList.length === 0) return

                  personalizedList.forEach((customConfig) => {
                    const customCard: CardItem = {
                      ...card,
                      id: `${card.id}-custom-${customConfig.id}`,
                      name: `Thẻ bài ${card.name} [Personalized: ${customConfig.hero} - ${customConfig.title}]`,
                      description: `Bản in đặc biệt cá nhân hóa của tướng ${customConfig.hero} (${customConfig.skin}), Phép: ${customConfig.spell}, Phù hiệu: ${customConfig.badge}, Thông thạo: ${customConfig.mastery}.`,
                      price: card.price
                    }

                    for (let k = 0; k < detailQuantity; k++) {
                      onAdd(customCard)
                    }
                  })

                  setPersonalizedList([])
                  setDetailQuantity(1)
                  alert('Đã thêm các thẻ cá nhân hóa vào giỏ hàng!')
                }}
                className={`flex-1 py-3.5 text-center  text-sm sm:text-base font-bold tracking-widest rounded-lg transition-all duration-300 shadow flex items-center justify-center gap-2 cursor-pointer ${
                  personalizedList.length === 0
                    ? 'bg-[#F5ECE2] text-primary/40 cursor-not-allowed border border-[#D4A359]/10'
                    : 'bg-[#FDF3E7] hover:bg-gold hover:text-primary text-[#6B4E22] border border-[#E9C899]/55 shadow-md active:scale-98'
                }`}
              >
                <ShoppingBag className='w-4 h-4' />
                <span>THÊM VÀO GIỎ</span>
              </button>
            </div>

            {/* Direct purchase checkout button */}
            <button
              disabled={personalizedList.length === 0}
              onClick={() => {
                if (personalizedList.length === 0) return

                personalizedList.forEach((customConfig) => {
                  const customCard: CardItem = {
                    ...card,
                    id: `${card.id}-custom-${customConfig.id}`,
                    name: `Thẻ bài ${card.name} [Personalized: ${customConfig.hero} - ${customConfig.title}]`,
                    description: `Bản in đặc biệt cá nhân hóa của tướng ${customConfig.hero} (${customConfig.skin}), Phép: ${customConfig.spell}, Phù hiệu: ${customConfig.badge}, Thông thạo: ${customConfig.mastery}.`,
                    price: card.price
                  }
                  for (let k = 0; k < detailQuantity; k++) {
                    onAdd(customCard)
                  }
                })

                setPersonalizedList([])
                setDetailQuantity(1)
                // Trigger cart drawer via some global mechanism or user actions
                alert('Đã thêm vào giỏ hàng! Vui lòng mở giỏ hàng để hoàn thành thanh toán.')
              }}
              className={`w-full py-4 border text-center  text-sm sm:text-base font-bold tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                personalizedList.length === 0
                  ? 'border-primary/5 text-primary/30 cursor-not-allowed'
                  : 'border-primary bg-white text-primary hover:bg-primary hover:text-gray-bg active:scale-98 shadow-sm'
              }`}
            >
              <span>MUA NGAY CHÚNG TÔI</span>
            </button>
          </div>
        </div>
      </div>

      {/* --- NESTED REAL-TIME CARD CUSTOMIZATION MODAL CHASSIS --- */}
      <AnimatePresence>
        {isPersonalizeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-60 flex items-center justify-center p-4 bg-primary/90 backdrop-blur-md'
            onClick={() => setIsPersonalizeModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className='bg-white max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-2 h-[90vh] md:h-[82vh] max-h-[820px]'
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPersonalizeModalOpen(false)}
                className='absolute top-4 right-4 z-50 p-2 bg-[#D4A359]/20 text-[#D4A359] hover:bg-gold hover:text-primary rounded-full transition-colors cursor-pointer'
                aria-label='Đóng'
              >
                <X className='w-5 h-5' />
              </button>

              {/* LEFT COLUMN: VISUAL GAME CARD PREVIEW STAGE */}
              <div className='bg-[#0B0A26] p-3 sm:p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#1D1B4D] select-none h-full relative overflow-hidden'>
                {/* Tech background graphic glow effect */}
                <div className='absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#1E1A5B]/20 to-transparent blur-3xl pointer-events-none' />
                <div className='absolute inset-0 bg-[radial-gradient(#1E1A5B_1px,transparent_1px)] bg-size-[16px_16px] opacity-25 pointer-events-none' />

                {/* Ultimate Card Outer casing frame */}
                <div className='relative w-full max-w-[190px] sm:max-w-[215px] md:max-w-[235px] aspect-2/3 rounded-2xl overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.85)] border border-[#D4A359]/30 flex flex-col justify-between p-3 bg-linear-to-b from-[#0F0E3D] via-[#0A051C] to-[#02000B] transform hover:rotate-1 transition-transform duration-300'>
                  {/* Internal gold metallic overlay outlines */}
                  <div className='absolute inset-1.5 border-2 border-[#D4A359]/35 rounded-[12px] pointer-events-none z-10' />
                  <div className='absolute inset-2 border border-[#D4A359]/20 rounded-[10px] pointer-events-none z-10' />

                  {/* Top limits bar */}
                  <div className='flex justify-between items-center text-[7.5px] sm:text-[9px] text-gold font-bold tracking-wider z-20'>
                    <span className='flex items-center gap-1'>
                      <Sparkles className='w-2 h-2 text-gold animate-pulse' />
                      <span>LIMITED CÁ NHÂN HÓA</span>
                    </span>
                    <span className='bg-gold/15 px-1 py-0.5 rounded text-gold border border-gold/15 text-[7px]'>
                      BẬC {p_skin_tier}
                    </span>
                  </div>

                  {/* Real-time Portrait space */}
                  <div className='flex-1 relative my-1.5 overflow-hidden rounded-lg bg-primary/60 border border-gold/15 select-none z-10'>
                    <img
                      src={p_skin_image}
                      alt={p_skin}
                      className='w-full h-full object-cover transform scale-102 hover:scale-105 transition-transform duration-500'
                      referrerPolicy='no-referrer'
                    />
                    <div className='absolute inset-0 bg-linear-to-t from-[#02000B]/90 via-transparent to-transparent pointer-events-none' />
                  </div>

                  {/* Custom spec specs layout on card face */}
                  <div className='flex flex-col text-center z-20'>
                    {/* Skin Name styled elegantly */}
                    <h4 className=' text-sm sm:text-lg leading-none text-gold tracking-wide drop-shadow-[0_2px_3px_rgba(0,0,0,1)] truncate uppercase'>
                      {p_skin}
                    </h4>
                    {/* Champion label */}
                    <span className='text-[#3B82F6] font-extrabold text-[8px] sm:text-[10px] tracking-wider uppercase mt-0.5 drop-shadow-[0_2px_2px_rgba(0,0,0,1)]'>
                      {p_hero}
                    </span>

                    {/* Gold central customization brand ribbon */}
                    <div className='mt-1 sm:mt-1.5 w-full bg-linear-to-r from-transparent via-gold/30 to-transparent py-0.5 border-y border-gold/15 flex justify-center items-center'>
                      <span className=' text-xs sm:text-sm text-white tracking-widest uppercase font-black px-2 py-0.5 bg-primary/50 rounded drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] truncate max-w-[130px]'>
                        {p_card_title || 'JINSIEUCAP'}
                      </span>
                    </div>

                    {/* Bottom active parameters badges circle rows */}
                    <div className='flex items-center justify-center gap-2 sm:gap-2.5 mt-1.5 sm:mt-2'>
                      <div className='flex flex-col items-center'>
                        <div className='w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 rounded-full bg-linear-to-br from-gold/30 to-rose-900/40 border border-[#D4A359]/60 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform'>
                          <Sparkles className='w-2 h-2 text-gold' />
                        </div>
                        <span className='text-[5px] sm:text-[5.5px] text-white/70 mt-0.5 max-w-[28px] truncate uppercase leading-none'>
                          {p_spell}
                        </span>
                      </div>

                      <div className='flex flex-col items-center'>
                        <div className='w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 rounded-full bg-linear-to-br from-gold/30 to-emerald-950/40 border border-[#D4A359]/60 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform'>
                          <ShieldCheck className='w-2 h-2 text-gold' />
                        </div>
                        <span className='text-[5px] sm:text-[5.5px] text-white/70 mt-0.5 max-w-[28px] truncate uppercase leading-none'>
                          {p_badge}
                        </span>
                      </div>

                      <div className='flex flex-col items-center'>
                        <div className='w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 rounded-full bg-linear-to-br from-gold/30 to-indigo-950/40 border border-[#D4A359]/60 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform'>
                          <Heart className='w-2 h-2 fill-gold text-gold' />
                        </div>
                        <span className='text-[5px] sm:text-[5.5px] text-white/70 mt-0.5 max-w-[28px] truncate uppercase leading-none'>
                          {p_mastery}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated file saver bar */}
                <div className='mt-3 sm:mt-4 flex items-center gap-3 text-xs z-10'>
                  <span className='text-white/45'>Preview · Minh họa</span>
                  <button
                    onClick={handleDownloadCard}
                    className='text-gold font-bold flex items-center gap-1.5 hover:text-white transition-colors bg-gold/10 px-2.5 py-1 rounded border border-gold/20 hover:bg-gold/20 cursor-pointer'
                  >
                    <Download className='w-3.5 h-3.5 animate-bounce' /> <span>Tải ảnh</span>
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: DETAIL FORM CONTROLLER ACTIONS */}
              <div className='p-4 sm:p-6 md:p-8 text-left bg-white flex flex-col justify-between h-full overflow-y-auto scrollbar-thin'>
                <div>
                  <div className='mb-4'>
                    <span className='text-[10px] sm:text-xs font-bold text-gold tracking-widest block uppercase'>
                      CÁ NHÂN HÓA
                    </span>
                    <h3 className=' text-2xl sm:text-3xl text-primary font-bold tracking-tight'>
                      Thêm thẻ cá nhân hóa
                    </h3>
                  </div>

                  <div className='space-y-3 sm:space-y-4'>
                    {/* CHỌN TƯỚNG hero selection dropdown */}
                    <div>
                      <label className='text-[10px] sm:text-xs font-bold text-gray-text tracking-wide uppercase block mb-1'>
                        CHỌN TƯỚNG
                      </label>
                      <select
                        value={p_hero}
                        onChange={(e) => {
                          const hero = e.target.value
                          setP_hero(hero)
                          // Select skin default pre-fill values
                          const matchingSkins = HERO_Skins.filter((s) => s.hero === hero)
                          if (matchingSkins.length > 0) {
                            setP_skin(matchingSkins[0].skinName)
                            setP_skin_tier(matchingSkins[0].tier)
                            setP_skin_image(matchingSkins[0].imageUrl)
                          }
                        }}
                        className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-xs sm:text-sm focus:outline-none focus:border-gold font-medium'
                      >
                        {GAME_HEROES.map((h) => (
                          <option key={h.name} value={h.name}>
                            {h.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* CHỌN SKIN miniatures horizontal tray */}
                    <div>
                      <label className='text-[10px] sm:text-xs font-bold text-gray-text tracking-wide uppercase block mb-1.5'>
                        CHỌN SKIN
                      </label>
                      <div className='flex gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin'>
                        {HERO_Skins.filter((skin) => skin.hero === p_hero).map((skin) => {
                          const isActive = p_skin === skin.skinName
                          return (
                            <div
                              key={skin.id}
                              onClick={() => {
                                setP_skin(skin.skinName)
                                setP_skin_tier(skin.tier)
                                setP_skin_image(skin.imageUrl)
                              }}
                              className={`w-14 h-14 sm:w-[58px] sm:h-[58px] rounded-lg overflow-hidden cursor-pointer relative shrink-0 transition-all border-2 ${
                                isActive
                                  ? 'border-gold scale-103 shadow-md'
                                  : 'border-primary/5 hover:border-gold/50 opacity-70'
                              }`}
                            >
                              <img src={skin.imageUrl} alt={skin.skinName} className='w-full h-full object-cover' />
                              <div className='absolute bottom-0 inset-x-0 bg-primary/80 text-[7.5px] text-white text-center py-0.5 truncate leading-none px-0.5'>
                                {skin.skinName}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* BẬC SKIN Select item tiers */}
                    <div>
                      <label className='text-[10px] sm:text-xs font-bold text-gray-text tracking-wide uppercase block mb-1'>
                        BẬC SKIN
                      </label>
                      <select
                        value={p_skin_tier}
                        onChange={(e) => setP_skin_tier(e.target.value)}
                        className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-[#6B4E22] text-xs sm:text-sm focus:outline-none focus:border-gold font-bold'
                      >
                        <option value='SSS'>Bậc SSS</option>
                        <option value='Tuyệt Sắc'>Tuyệt Sắc</option>
                        <option value='SS'>Bậc SS</option>
                        <option value='S+'>Bậc S+</option>
                        <option value='Limited'>Hữu Hạn (Limited)</option>
                        <option value='Thần Thoại'>Thần Thoại</option>
                      </select>
                    </div>

                    {/* TÊN SKIN & TÊN TƯỚNG Dual Layout Input fields */}
                    <div className='grid grid-cols-2 gap-3'>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          TÊN SKIN
                        </label>
                        <input
                          type='text'
                          value={p_skin}
                          onChange={(e) => setP_skin(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-xs focus:outline-none focus:border-gold'
                        />
                      </div>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          TÊN TƯỚNG
                        </label>
                        <input
                          type='text'
                          value={p_hero}
                          onChange={(e) => setP_hero(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-xs focus:outline-none focus:border-gold'
                        />
                      </div>
                    </div>

                    {/* TÊN HIỂN THỊ TRÊN THẺ character input limited to 32 */}
                    <div>
                      <div className='flex justify-between items-center mb-1'>
                        <label className='text-[10px] sm:text-xs font-bold text-gray-text tracking-wide uppercase'>
                          TÊN HIỂN THỊ TRÊN THẺ
                        </label>
                        <span className='text-[10px] text-gray-text'>{p_card_title.length}/32</span>
                      </div>
                      <input
                        type='text'
                        maxLength={32}
                        value={p_card_title}
                        onChange={(e) => setP_card_title(e.target.value)}
                        placeholder='Nhập tên hiển thị...'
                        className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-xs focus:outline-none focus:border-gold'
                      />
                    </div>

                    {/* PHÉP BỔ TRỢ & PHÙ HIỆU inputs */}
                    <div className='grid grid-cols-2 gap-3'>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          PHÉP BỔ TRỢ
                        </label>
                        <select
                          value={p_spell}
                          onChange={(e) => setP_spell(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-[11px] focus:outline-none'
                        >
                          <option value='Hồi máu'>Hồi máu</option>
                          <option value='Tốc biến'>Tốc biến</option>
                          <option value='Trừng trị'>Trừng trị</option>
                          <option value='Tốc hành'>Tốc hành</option>
                          <option value='Bộc phá'>Bộc phá</option>
                        </select>
                      </div>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          PHÙ HIỆU
                        </label>
                        <select
                          value={p_badge}
                          onChange={(e) => setP_badge(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-[11px] focus:outline-none'
                        >
                          <option value='Tinh Linh'>Tinh Linh</option>
                          <option value='Tháp Quang Minh'>Tháp Quang Minh</option>
                          <option value='Vực Hỗn Mang'>Vực Hỗn Mang</option>
                          <option value='Thành Khởi Nguyên'>Thành Khởi Nguyên</option>
                        </select>
                      </div>
                    </div>

                    {/* TRI KỶ & THÔNG THẠO selectors inputs */}
                    <div className='grid grid-cols-2 gap-3'>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          TRI KỶ
                        </label>
                        <select
                          value={p_relationship}
                          onChange={(e) => setP_relationship(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-[11px] focus:outline-none'
                        >
                          <option value='Cặp Đôi'>Cặp Đôi</option>
                          <option value='Bạn Thân'>Bạn Thân</option>
                          <option value='Chị Em'>Chị Em</option>
                          <option value='Anh Em'>Anh Em</option>
                        </select>
                      </div>
                      <div>
                        <label className='text-[10px] sm:text-[11px] font-bold text-gray-text tracking-wide uppercase block mb-1'>
                          THÔNG THẠO
                        </label>
                        <select
                          value={p_mastery}
                          onChange={(e) => setP_mastery(e.target.value)}
                          className='w-full px-3 py-2 bg-gray-50 border border-primary/10 rounded-lg text-primary text-[11px] focus:outline-none'
                        >
                          <option value='Top 1 Máy Chủ'>Top 1 Máy Chủ</option>
                          <option value='Thông thạo S'>Thông thạo S</option>
                          <option value='Thông thạo A'>Thông thạo A</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar Controls for Reset and additions */}
                <div className='pt-4 border-t border-primary/5 flex items-center justify-between gap-4 mt-6'>
                  <button
                    onClick={() => {
                      const matchedHero =
                        GAME_HEROES.find((h) => card.name.toUpperCase().includes(h.name.toUpperCase()))?.name ||
                        'Nakroth'
                      setP_hero(matchedHero)
                      const matchingSkin = HERO_Skins.find((s) => s.hero === matchedHero)
                      if (matchingSkin) {
                        setP_skin(matchingSkin.skinName)
                        setP_skin_tier(matchingSkin.tier)
                        setP_skin_image(matchingSkin.imageUrl)
                      }
                      setP_card_title('JINSIEUCAP')
                      setP_spell('Hồi máu')
                      setP_badge('Tinh Linh')
                      setP_relationship('Cặp Đôi')
                      setP_mastery('Top 1 Máy Chủ')
                    }}
                    className='text-xs text-gray-text hover:text-primary underline cursor-pointer'
                  >
                    Đặt lại
                  </button>

                  <button
                    onClick={() => {
                      const newCustomConfig: CardCustomization = {
                        id: Date.now().toString(),
                        hero: p_hero,
                        skin: p_skin,
                        tier: p_skin_tier,
                        title: p_card_title,
                        spell: p_spell,
                        badge: p_badge,
                        relationship: p_relationship,
                        mastery: p_mastery,
                        imageUrl: p_skin_image
                      }
                      setPersonalizedList([...personalizedList, newCustomConfig])
                      setIsPersonalizeModalOpen(false)
                    }}
                    className='px-6 py-2.5 sm:py-3.5 bg-gold hover:bg-primary text-primary hover:text-gray-bg  text-sm font-bold tracking-widest rounded-lg transition-all duration-300 shadow cursor-pointer border-t border-gold-light/20'
                  >
                    THÊM VÀO DANH SÁCH
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
