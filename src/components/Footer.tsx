import { ShieldCheck, Heart } from 'lucide-react'

export default function Footer() {
  const columnLinks = {
    shopping: {
      title: 'MUA SẮM',
      links: [
        { label: 'Thẻ bài Huyền Thoại', href: '#products-section' },
        { label: 'Thẻ bài Sử Thi', href: '#products-section' },
        { label: 'Thẻ bài Hiếm & Thường', href: '#products-section' },
        { label: 'Mystery Box 2026', href: '#mystery-box-section' }
      ]
    },
    support: {
      title: 'HỖ TRỢ',
      links: [
        { label: 'Hướng dẫn thanh toán', href: '#' },
        { label: 'Chính sách đổi trả 7 ngày', href: '#rarity-section' },
        { label: 'Kiểm định số hiệu thẻ', href: '#' },
        { label: 'Đăng ký ký gửi mở thẻ', href: '#' }
      ]
    },
    follow: {
      title: 'THEO DÕI',
      links: [
        { label: 'Kênh YouTube JIN TV', href: 'https://youtube.com', external: true },
        { label: 'Cộng đồng Discord Sưu Tầm', href: 'https://discord.com', external: true },
        { label: 'Trưng bày ảnh Instagram', href: 'https://instagram.com', external: true },
        { label: 'Fanpage Facebook chính thức', href: 'https://facebook.com', external: true }
      ]
    }
  }

  return (
    <footer
      id='site-footer'
      className='bg-primary text-gray-bg pt-20 pb-12 border-t border-gold/20 overflow-hidden relative'
    >
      {/* Decorative vector grid pattern */}
      <div className='absolute inset-x-0 bottom-0 h-44 diagonal-pattern opacity-5 pointer-events-none' />

      <div className='max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-gray-bg/10 relative z-10'>
        {/* Leftmost Brand Column */}
        <div className='md:col-span-4 flex flex-col items-start text-left'>
          <a href='#' className=' text-3xl tracking-widest text-gray-bg mb-4'>
            JIN <span className='text-gold italic'>TV</span> CARD STORE
          </a>
          <p className='text-xs md:text-sm text-gray-card/60 leading-relaxed mb-6 max-w-sm'>
            Thương hiệu phân phối thẻ bài sưu tầm đỉnh cao đầu tiên và duy nhất tại Việt Nam sở hữu tác quyền minh họa
            độc quyền từ các thần tướng cổ đại lẫy lừng.
          </p>
          <div className='flex items-center gap-2 border border-gold/20 bg-gold/5 px-4 py-2 rounded-lg text-gold text-xs font-semibold'>
            <ShieldCheck className='w-4 h-4' />
            <span>NHÀ PHÂN PHỐI ĐƯỢC ỦY QUYỀN HỢP PHÁP</span>
          </div>
        </div>

        {/* 3 Columns: MUA SẮM, HỖ TRỢ, THEO DÕI */}
        <div className='md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left'>
          {/* Shopping Column */}
          <div>
            <h4 className=' text-lg tracking-wider text-gold font-bold mb-6 uppercase'>{columnLinks.shopping.title}</h4>
            <ul className='space-y-4'>
              {columnLinks.shopping.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className='text-xs md:text-sm text-gray-card/80 hover:text-gold block transition-all duration-300 transform hover:translate-x-1'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className=' text-lg tracking-wider text-gold font-bold mb-6 uppercase'>{columnLinks.support.title}</h4>
            <ul className='space-y-4'>
              {columnLinks.support.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className='text-xs md:text-sm text-gray-card/80 hover:text-gold block transition-all duration-300 transform hover:translate-x-1'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Column with Translator constraints */}
          <div>
            <h4 className=' text-lg tracking-wider text-gold font-bold mb-6 uppercase'>{columnLinks.follow.title}</h4>
            <ul className='space-y-4'>
              {columnLinks.follow.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className='text-xs md:text-sm text-gray-card/80 hover:text-gold block transition-all duration-300 transform hover:translate-x-1'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom copyright elements */}
      <div className='max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-card/40 z-10 relative'>
        <div className='text-center sm:text-left'>
          © {new Date().getFullYear()} JIN TV Card Store. All Rights Reserved. Thiết kế thương hiệu lấy cảm hứng từ JIN
          TV.
        </div>
        <div className='flex items-center gap-1.5 justify-center'>
          <span>Chế tác với</span>
          <Heart className='w-3.5 h-3.5 text-gold fill-gold' />
          <span>cho Cộng Đồng Nhà Sưu Tầm Thẻ Bài Việt Nam</span>
        </div>
      </div>

      {/* Styled block injects translate micro hover action as requested */}
      <style>{`
        #site-footer a:hover {
          color: var(--color-gold) !important;
          transform: translateX(4px);
        }
      `}</style>
    </footer>
  )
}
