import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import type { CartItem } from '../type'

interface HeaderProps {
  cart: CartItem[]
  onOpenCart: () => void
  currentUser: { fullname: string; email: string } | null
  onLogout: () => void
}

export default function Header({ cart, onOpenCart, currentUser, onLogout }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        id='site-header'
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-in-out ${
          isScrolled
            ? 'h-20 bg-gray-bg/95 backdrop-blur-md shadow-[0_4px_30px_rgba(17,16,56,0.06)] border-b border-primary/5'
            : 'h-24 bg-gray-bg/40 backdrop-blur-xs'
        }`}
      >
        <div className='max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between'>
          {/* Logo element */}
          <div className='flex items-center'>
            <Link to='/' id='brand-logo' className='flex items-center gap-2 group'>
              <span className=' text-3xl md:text-4xl tracking-wider text-primary flex items-center'>
                JIN <span className='text-gold italic ml-1'>TV</span>
              </span>
              <span className='hidden sm:inline-block text-[10px] tracking-widest font-semibold text-primary/60 border border-primary/20 px-2 py-0.5 rounded-full uppercase'>
                Card Store
              </span>
            </Link>
          </div>

          {/* Menu Center (Desktop) */}
          <nav id='desktop-nav' className='hidden md:flex items-center gap-10'>
            <a
              href='/#hero-section'
              className='text-sm font-semibold text-primary hover:text-gold transition-colors duration-300 relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gold hover:after:w-full after:transition-all after:duration-300'
            >
              CỬA HÀNG
            </a>
            <a
              href='/#rarity-section'
              className='text-sm font-semibold text-primary hover:text-gold transition-colors duration-300 relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gold hover:after:w-full after:transition-all after:duration-300'
            >
              ĐỘ HIẾM
            </a>
            <a
              href='/#products-section'
              className='text-sm font-semibold text-primary hover:text-gold transition-colors duration-300 relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gold hover:after:w-full after:transition-all after:duration-300'
            >
              SẢN PHẨM TRƯNG BÀY
            </a>
            <a
              href='/#mystery-box-section'
              className='text-sm font-semibold text-primary hover:text-gold transition-colors duration-300 relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gold hover:after:w-full after:transition-all after:duration-300'
            >
              HỘP BÍ ẨN
            </a>
          </nav>

          {/* User Controls & Cart */}
          <div className='flex items-center gap-4'>
            {/* User Session status */}
            {currentUser ? (
              <div className='relative hidden sm:block' id='user-profile-menu'>
                <motion.button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className='flex items-center gap-2 p-1.5 px-3 bg-primary/5 border border-primary/15 rounded-full text-primary cursor-pointer hover:bg-gold/5 hover:border-gold transition-colors duration-300'
                >
                  <span className='w-5.5 h-5.5 rounded-full bg-gold/15 flex items-center justify-center font-bold text-[10px] uppercase text-gold border border-gold/20'>
                    {currentUser.fullname.charAt(0)}
                  </span>
                  <span className='text-[11px] font-bold tracking-wide truncate max-w-[88px]'>
                    {currentUser.fullname.split(' ')[0].toUpperCase()}
                  </span>
                </motion.button>

                {/* Profile Dropdown menu */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <>
                      {/* Close backdrop */}
                      <div className='fixed inset-0 z-10 cursor-default' onClick={() => setIsUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className='absolute right-0 mt-2.5 w-48 bg-white border border-primary/10 rounded-xl shadow-xl z-20 py-2.5 text-left overflow-hidden'
                      >
                        <div className='px-4 py-2 border-b border-primary/5 mb-1.5'>
                          <div className='text-[9px] text-gray-text font-bold uppercase tracking-widest mb-0.5'>
                            HỘI VIÊN
                          </div>
                          <div className='text-xs font-bold text-primary truncate'>{currentUser.fullname}</div>
                        </div>
                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false)
                            onLogout()
                          }}
                          className='w-full text-left px-4 py-2 text-xs text-red-500 hover:bg-red-50 font-bold cursor-pointer transition-colors'
                        >
                          Đăng xuất tài khoản
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to='/auth'
                className='hidden sm:flex items-center gap-1  text-xs tracking-widest font-bold text-primary hover:text-gold border border-primary/10 hover:border-gold/30 rounded-full px-4.5 py-2.5 hover:bg-gold/5 transition-all duration-300'
              >
                ĐĂNG NHẬP
              </Link>
            )}

            {/* Shopping Cart Trigger */}
            <motion.button
              id='cart-trigger-btn'
              onClick={onOpenCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='relative p-3 rounded-full border border-primary/10 hover:border-gold hover:bg-gold/5 text-primary hover:text-gold transition-all duration-300 cursor-pointer'
              aria-label='Xem giỏ hàng'
            >
              <ShoppingBag className='w-5 h-5' />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className='absolute -top-1 -right-1 bg-gold text-primary  text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-gray-bg shadow-sm'
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className='md:hidden p-3 rounded-full border border-primary/10 text-primary hover:border-gold hover:text-gold cursor-pointer transition-colors'
              aria-label='Menu'
            >
              {mobileMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className='fixed top-24 left-0 right-0 z-40 bg-gray-bg border-b border-primary/10 px-6 py-8 shadow-2xl flex flex-col gap-6 md:hidden'
          >
            <nav className='flex flex-col gap-5'>
              <a
                href='/#hero-section'
                onClick={() => setMobileMenuOpen(false)}
                className=' text-2xl text-primary hover:text-gold tracking-wide transition-colors flex items-center justify-between border-b border-primary/5 pb-2'
              >
                <span>CỬA HÀNG TRANG CHỦ</span>
                <ArrowRight className='w-4 h-4 text-gold' />
              </a>
              <a
                href='/#rarity-section'
                onClick={() => setMobileMenuOpen(false)}
                className=' text-2xl text-primary hover:text-gold tracking-wide transition-colors flex items-center justify-between border-b border-primary/5 pb-2'
              >
                <span>CÁC ĐỘ HIẾM THẺ</span>
                <ArrowRight className='w-4 h-4 text-gold' />
              </a>
              <a
                href='/#products-section'
                onClick={() => setMobileMenuOpen(false)}
                className=' text-2xl text-primary hover:text-gold tracking-wide transition-colors flex items-center justify-between border-b border-primary/5 pb-2'
              >
                <span>SẢN PHẨM TRƯNG BÀY</span>
                <ArrowRight className='w-4 h-4 text-gold' />
              </a>
              <a
                href='/#mystery-box-section'
                onClick={() => setMobileMenuOpen(false)}
                className=' text-2xl text-primary hover:text-gold tracking-wide transition-colors flex items-center justify-between border-b border-primary/5 pb-2'
              >
                <span>HỘP BÍ ẨN 2026</span>
                <ArrowRight className='w-4 h-4 text-gold' />
              </a>
            </nav>

            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenCart()
              }}
              className='w-full bg-primary text-gray-bg py-4 rounded-lg  tracking-wider hover:bg-gold hover:text-primary transition-all duration-300'
            >
              XEM GIỎ HÀNG THẺ ({totalItems})
            </button>

            {/* Mobile login trigger */}
            {currentUser ? (
              <div className='flex flex-col gap-3 mt-1'>
                <div className='text-xs font-bold text-primary/60 text-center'>
                  Đang đăng nhập: <span className='text-gold font-extrabold'>{currentUser.fullname}</span>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onLogout()
                  }}
                  className='w-full bg-red-50 hover:bg-red-100 text-red-500 py-4 rounded-lg  tracking-wider text-sm font-bold transition-all cursor-pointer border border-red-200'
                >
                  ĐĂNG XUẤT TÀI KHOẢN
                </button>
              </div>
            ) : (
              <Link
                to='/auth'
                onClick={() => setMobileMenuOpen(false)}
                className='w-full bg-gold hover:bg-primary text-primary hover:text-gray-bg py-4 rounded-lg  tracking-wider text-sm font-bold text-center block transition-all duration-300'
              >
                ĐĂNG NHẬP THÀNH VIÊN
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
