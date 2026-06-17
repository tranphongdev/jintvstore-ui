export default function Benefits() {
  const benefitsList = [
    'CHÍNH HÃNG 100%',
    'ÉP KIM HOLOGRAPHIC',
    'ĐÁNH SỐ GIỚI HẠN',
    'XÁC THỰC SỐ',
    'GIAO TOÀN QUỐC',
    'ĐỔI TRẢ 7 NGÀY'
  ]

  // Concatenate multiple times to create seamless overflow loops
  const marqueeItems = [...benefitsList, ...benefitsList, ...benefitsList, ...benefitsList]

  return (
    <div
      id='benefits-marquee-bar'
      className='w-full bg-primary py-4.5 border-y border-gold/30 overflow-hidden flex items-center relative'
    >
      {/* Absolute Side Gradients for fading fade-out effect */}
      <div className='absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-primary to-transparent z-10 pointer-events-none' />
      <div className='absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-primary to-transparent z-10 pointer-events-none' />

      {/* Sliding Marquee Rail */}
      <div className='flex whitespace-nowrap min-w-full'>
        <div
          className='flex gap-16 md:gap-24 items-center shrink-0 animate-[infinite-scroll_50s_linear_infinite]'
          style={{ animationDuration: '40s' }}
        >
          {marqueeItems.map((benefit, i) => (
            <div key={i} className='flex items-center gap-4 text-gray-bg select-none'>
              <span className=' text-lg md:text-xl font-bold tracking-widest uppercase'>{benefit}</span>
              <span className='text-gold text-lg md:text-xl select-none'>✦</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-\\[infinite-scroll_50s_linear_infinite\\] {
          animation: infinite-scroll 45s linear infinite;
        }
      `}</style>
    </div>
  )
}
