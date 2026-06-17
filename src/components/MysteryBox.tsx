import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Gift, Sparkles, AlertCircle, ShoppingBag, Check } from 'lucide-react'

export default function MysteryBox() {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleBuyBox = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
      }, 5000)
    }, 1500)
  }

  return (
    <section
      id='mystery-box-section'
      className='relative py-24 px-6 md:px-12 max-w-7xl mx-auto rounded-3xl overflow-hidden border border-gold/20 shadow-[0_15px_60px_rgba(215,166,90,0.04)] my-12'
    >
      {/* Slow sliding diagonal pattern requested */}
      <div className='absolute inset-0 diagonal-pattern -z-20 pointer-events-none' />

      {/* Modern gradient tint overlay for luxury look */}
      <div className='absolute inset-0 bg-linear-to-r from-gray-bg/95 via-gray-bg/70 to-transparent -z-10 pointer-events-none' />

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
        {/* Left Column: Heading, Description, CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className='lg:col-span-7 text-left flex flex-col items-start'
        >
          {/* Badge */}
          <div className='inline-flex items-center gap-1.5 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6'>
            <Gift className='w-4 h-4 text-gold' />
            <span className=' text-sm font-bold tracking-wider text-primary'>MỞ HỘP BÍ ẨN 2026</span>
          </div>

          <h2 className=' text-4xl sm:text-5xl md:text-6xl text-primary font-bold tracking-tight uppercase leading-[0.9] mb-6'>
            MYSTERY BOX: TRẬN ĐẤU CƠ HOÀNG
          </h2>

          <p className='text-sm md:text-base text-gray-text leading-relaxed mb-6 max-w-[580px]'>
            Khởi đầu cuộc hành trình sưu tập thẻ bài huyền thoại với hộp bí ẩn đặc biệt. Mỗi hộp chứa ngẫu nhiên{' '}
            <strong className='text-primary font-semibold'>5 Pack thẻ bài cao cấp</strong>, với tỉ lệ trúng các dòng thẻ{' '}
            <strong className='text-gold font-semibold'>Sử Thi và Huyền Thoại tăng 300%</strong>
            so với mua lẻ thông thường.
          </p>

          {/* List of guarantee properties */}
          <div className='grid grid-cols-2 gap-4 mb-10 w-full max-w-[480px]'>
            <div className='flex items-start gap-2'>
              <span className='text-gold font-bold'>1.</span>
              <span className='text-xs text-primary font-medium'>Cam kết có ít nhất 1 thẻ HIẾM+ trong mỗi hộp</span>
            </div>
            <div className='flex items-start gap-2'>
              <span className='text-gold font-bold'>2.</span>
              <span className='text-xs text-primary font-medium'>Tỷ lệ mở được Thẻ Thần Tướng Lắp Ghép</span>
            </div>
            <div className='flex items-start gap-2'>
              <span className='text-gold font-bold'>3.</span>
              <span className='text-xs text-primary font-medium'>Được đánh số chứng thực chống hàng giả</span>
            </div>
            <div className='flex items-start gap-2'>
              <span className='text-gold font-bold'>4.</span>
              <span className='text-xs text-primary font-medium'>Gói hàng niêm phong sáp JIN TV độc quyền</span>
            </div>
          </div>

          {/* Special CTA button with interactive scale on hover/tap */}
          <div className='relative'>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleBuyBox}
              disabled={loading || success}
              className='px-10 py-5 bg-primary text-gray-bg hover:bg-gold hover:text-primary transition-all duration-300  text-lg font-bold tracking-widest rounded-lg flex items-center gap-3 cursor-pointer shadow-lg disabled:opacity-75 disabled:cursor-not-allowed'
            >
              {loading ? (
                <span>ĐANG KHỞI TẠO ĐƠN HÀNG...</span>
              ) : success ? (
                <>
                  <Check className='w-5 h-5 text-gold-light' />
                  <span>ĐẶT MUA BOX THÀNH CÔNG!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className='w-5 h-5 text-gold' />
                  <span>ĐẶT MUA MYSTERY BOX · 1.250.000đ</span>
                </>
              )}
            </motion.button>

            <div className='flex items-center gap-1.5 mt-3 text-[11px] text-gray-text'>
              <AlertCircle className='w-3.5 h-3.5' />
              <span>Chỉ còn lại đúng 42 hộp cuối trong đợt mở bán năm nay</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Placeholder image or a gorgeous animated mystery box chest graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className='lg:col-span-5 flex justify-center items-center'
        >
          {/* Animated Box Framing */}
          <div className='relative w-full max-w-[340px] aspect-square rounded-2xl border border-gold/30 bg-primary/95 flex flex-col items-center justify-center p-8 overflow-hidden shadow-[0_15px_40px_rgba(215,166,90,0.15)] group'>
            {/* Ambient gold glow in box background */}
            <div className='absolute inset-0 bg-radial-gradient from-gold/10 to-transparent opacity-80 group-hover:from-gold/20 transition-all duration-500' />

            {/* Custom glowing floating sparkles */}
            <Sparkles className='absolute top-10 right-10 text-gold w-6 h-6 animate-pulse' />
            <Sparkles className='absolute bottom-12 left-8 text-gold-light w-4 h-4 animate-bounce' />

            {/* Simulated 3D Graphic Box Chest container */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 1, -1, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              whileHover={{ scale: 1.05 }}
              className='relative z-10 w-44 h-44 flex items-center justify-center bg-linear-to-br from-gold/20 to-transparent rounded-full border border-gold/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer'
            >
              <Gift className='w-24 h-24 text-gold drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)] group-hover:scale-110 transition-transform duration-500' />
            </motion.div>

            {/* Metadata overlay details for the digital box */}
            <div className='mt-8 text-center z-10'>
              <span className=' text-lg text-gold font-bold tracking-widest block uppercase mb-1'>
                JIN TV MYSTERY CHEST
              </span>
              <span className='text-[10px] text-gray-card/60 uppercase'>BÚT TÍCH KHẮC CHÌM · ĐỘ HIẾM ★★★★☆</span>
            </div>

            {/* Top right Limited overlay banner */}
            <div className='absolute top-0 right-0 bg-gold text-primary  text-xs font-bold py-1 px-4 rotate-45 translate-x-3 translate-y-3 shadow-md'>
              HOT
            </div>
          </div>
        </motion.div>
      </div>

      {/* Success notification popup */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className='fixed bottom-6 right-6 z-50 max-w-sm bg-primary border-2 border-gold text-gray-bg p-5 rounded-xl shadow-2xl flex items-start gap-4'
          >
            <div className='p-2.5 bg-gold/10 rounded-lg text-gold'>
              <Gift className='w-5 h-5' />
            </div>
            <div>
              <h4 className=' text-lg tracking-wide text-gold'>ĐƠN HÀNG THÀNH CÔNG!</h4>
              <p className='text-xs text-gray-card/80 mt-1'>
                Mystery Box của bạn đã được thêm vào hóa đơn thanh toán. Nhân viên JIN TV sẽ liên hệ xác thực sớm nhất!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
