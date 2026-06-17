import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ShoppingBag, Trash2, X, Check, ChevronRight, CreditCard, ShieldCheck } from 'lucide-react'

// Component imports
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Auth from './pages/Auth'
import type { CardItem, CartItem } from './type'

function AppContent() {
  const navigate = useNavigate()
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutComplete, setCheckoutComplete] = useState(false)

  // Global auth state
  const [currentUser, setCurrentUser] = useState<{ fullname: string; email: string } | null>(null)

  // Load session from local storage on mount
  useEffect(() => {
    const userSession = localStorage.getItem('currentUser')
    if (userSession) {
      try {
        setCurrentUser(JSON.parse(userSession))
      } catch (err) {
        localStorage.removeItem('currentUser')
      }
    }
  }, [])

  const handleLoginSuccess = (user: { fullname: string; email: string }) => {
    setCurrentUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
    navigate('/')
  }

  // checkout form state
  const [customerInfo, setCustomerInfo] = useState({
    fullname: '',
    phone: '',
    address: '',
    paymentMethod: 'cod',
    notes: ''
  })

  // Prefill fullname when logged in and checkout opens
  useEffect(() => {
    if (currentUser && isCheckoutOpen) {
      setCustomerInfo((prev) => ({
        ...prev,
        fullname: currentUser.fullname
      }))
    }
  }, [currentUser, isCheckoutOpen])

  // Cart operations
  const handleAddToCart = (card: CardItem) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.card.id === card.id)
      if (existingProduct) {
        return prevCart.map((item) => (item.card.id === card.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prevCart, { card, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (cardId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.card.id === cardId) {
            const newQty = item.quantity + delta
            return { ...item, quantity: newQty }
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    })
  }

  const handleRemoveItem = (cardId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.card.id !== cardId))
  }

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.card.price * item.quantity, 0)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    })
      .format(price)
      .replace('₫', 'đ')
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setCustomerInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerInfo.fullname || !customerInfo.phone || !customerInfo.address) {
      alert('Vui lòng điền đầy đủ thông tin giao hàng!')
      return
    }

    setCheckoutComplete(true)
    setTimeout(() => {
      setCart([])
      setIsCheckoutOpen(false)
      setIsCartOpen(false)
      setCheckoutComplete(false)
      setCustomerInfo({
        fullname: '',
        phone: '',
        address: '',
        paymentMethod: 'cod',
        notes: ''
      })
    }, 4500)
  }

  return (
    <div className='min-h-screen bg-gray-bg relative text-primary select-none antialiased'>
      {/* Sticky Top Header component */}
      <Header cart={cart} onOpenCart={() => setIsCartOpen(true)} currentUser={currentUser} onLogout={handleLogout} />

      {/* Main Sections wrapped under shared view tracking */}
      <main className='relative'>
        <Routes>
          <Route path='/' element={<Home onAdd={handleAddToCart} />} />
          <Route path='/card/:id' element={<Detail onAdd={handleAddToCart} />} />
          <Route path='/auth' element={<Auth onLoginSuccess={handleLoginSuccess} />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* SLIDING USER CART DRAWER ELEMENT */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 bg-primary z-50 cursor-pointer'
              onClick={() => setIsCartOpen(false)}
            />

            {/* Slide-out cart container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 220 }}
              className='fixed top-0 right-0 bottom-0 w-full max-w-md bg-gray-bg border-l border-primary/10 shadow-2xl z-50 flex flex-col justify-between'
            >
              {/* Drawer Header block */}
              <div className='p-6 border-b border-primary/10 flex items-center justify-between'>
                <div className='flex items-center gap-2.5'>
                  <ShoppingBag className='w-5 h-5 text-gold' />
                  <span className='text-2xl tracking-wide text-primary'>GIỎ HÀNG THẺ CỦA BẠN</span>
                  <span className='bg-primary/5 text-primary text-xs font-bold px-2.5 py-0.5 rounded-full'>
                    {cart.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className='p-2 text-primary/60 hover:text-primary hover:bg-primary/5 rounded-full transition-colors cursor-pointer'
                  aria-label='Đóng giỏ'
                >
                  <X className='w-5 h-5' />
                </button>
              </div>

              {/* Drawer Scrollable Content block */}
              <div className='flex-1 overflow-y-auto p-6 space-y-6'>
                {cart.length === 0 ? (
                  <div className='h-full flex flex-col items-center justify-center text-center space-y-4 py-20'>
                    <div className='p-4 rounded-full bg-primary/5 text-primary/40'>
                      <ShoppingBag className='w-12 h-12' />
                    </div>
                    <h3 className=' text-2xl text-primary/60 tracking-wider'>GIỎ HÀNG ĐANG TRỐNG</h3>
                    <p className='text-xs text-gray-text max-w-[240px]'>
                      Hãy dạo quanh gian trưng bày sản phẩm và thêm những thẻ bài huyền thoại đầu tiên của bạn!
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className='mt-2 px-6 py-3 bg-primary text-gray-bg  text-sm font-bold tracking-widest rounded-lg hover:bg-gold hover:text-primary transition-all cursor-pointer'
                    >
                      MUA SẮM NGAY
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.card.id}
                      className='flex items-center gap-4 bg-gray-bg p-3 border border-primary/5 rounded-xl text-left hover:border-gold/30 transition-all duration-300'
                    >
                      {/* Thumbnail Card Artwork */}
                      <div className='w-16 h-20 bg-primary/95 rounded-lg overflow-hidden shrink-0 border border-gold/15 relative'>
                        <img src={item.card.imageUrl} alt={item.card.name} className='w-full h-full object-cover' />
                      </div>

                      {/* Info and Quantity Controller block */}
                      <div className='flex-1 min-w-0'>
                        <div className='text-[10px] text-gold font-bold uppercase tracking-widest'>
                          {item.card.rarity}
                        </div>
                        <h4 className='text-lg text-primary tracking-wide truncate mb-1'>{item.card.name}</h4>
                        <div className='text-xs font-bold text-primary/80'>{formatPrice(item.card.price)}</div>

                        {/* Qty count adjusting keys elements */}
                        <div className='flex items-center gap-3 mt-2'>
                          <div className='flex items-center border border-primary/10 rounded overflow-hidden h-7 bg-white'>
                            <button
                              onClick={() => handleUpdateQuantity(item.card.id, -1)}
                              className='px-2.5 hover:bg-primary/5 text-primary font-bold text-xs h-full cursor-pointer transition-colors'
                            >
                              -
                            </button>
                            <span className='px-2.5 text-xs font-bold select-none'>{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateQuantity(item.card.id, 1)}
                              className='px-2.5 hover:bg-primary/5 text-primary font-bold text-xs h-full cursor-pointer transition-colors'
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemoveItem(item.card.id)}
                            className='p-1 text-gray-text hover:text-red-500 rounded transition-colors cursor-pointer'
                            title='Xóa vật phẩm'
                          >
                            <Trash2 className='w-4 h-4' />
                          </button>
                        </div>
                      </div>

                      {/* Total line item price */}
                      <div className='text-right  text-base text-primary tracking-wide font-black pl-2'>
                        {formatPrice(item.card.price * item.quantity)}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer Checkout summary elements */}
              {cart.length > 0 && (
                <div className='p-6 border-t border-primary/10 bg-primary/2.5'>
                  <div className='space-y-3 mb-6'>
                    <div className='flex justify-between text-xs text-gray-text uppercase'>
                      <span>Tổng tiền hàng</span>
                      <span className='font-bold text-primary'>{formatPrice(calculateSubtotal())}</span>
                    </div>
                    <div className='flex justify-between text-xs text-gray-text uppercase'>
                      <span>Vận chuyển toàn quốc</span>
                      <span className='font-bold text-green-600'>MIỄN PHÍ</span>
                    </div>
                    <div className='border-t border-primary/10 pt-3 flex justify-between items-baseline'>
                      <span className='text-lg font-bold text-primary uppercase'>Tổng cộng:</span>
                      <span className='text-2xl font-black text-gold tracking-wide'>
                        {formatPrice(calculateSubtotal())}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (!currentUser) {
                        alert('Vui lòng đăng nhập tài khoản thành viên trước khi tiến hành thanh toán!')
                        setIsCartOpen(false)
                        navigate('/auth')
                      } else {
                        setIsCheckoutOpen(true)
                      }
                    }}
                    className='w-full py-4 bg-primary text-gray-bg hover:bg-gold hover:text-primary  text-lg font-bold tracking-widest rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300'
                  >
                    <span>TIẾN HÀNH THANH TOÁN</span>
                    <ChevronRight className='w-4 h-4' />
                  </motion.button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HIGH FIDELITY CHECKOUT MODAL WINDOW */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-md'>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 28 }}
              className='bg-gray-bg max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl relative'
            >
              {/* Close Checkout button */}
              <button
                onClick={() => !checkoutComplete && setIsCheckoutOpen(false)}
                className='absolute top-4 right-4 z-40 p-2 text-primary/60 hover:text-primary hover:bg-primary/5 rounded-full cursor-pointer disabled:opacity-50'
                disabled={checkoutComplete}
              >
                <X className='w-5 h-5' />
              </button>

              <div id='checkout-container-layout' className='grid grid-cols-1 md:grid-cols-12'>
                {/* Visual Check/Acknowledge Left Header (on md: screens) */}
                <div className='md:col-span-5 bg-primary p-8 text-left text-gray-bg flex flex-col justify-between border-r border-gold/15 relative'>
                  <div className='absolute inset-0 diagonal-pattern opacity-5 pointer-events-none' />

                  <div>
                    <span className='text-[10px] text-gold-light/60 font-bold uppercase tracking-widest'>
                      HÓA ĐƠN ĐẶT HÀNG
                    </span>
                    <h3 className=' text-3xl font-bold tracking-tight text-gray-bg mt-1 mb-6'>
                      THẺ BÀI SƯU TẦM JIN TV
                    </h3>

                    {/* Order mini review summary list */}
                    <div className='space-y-4 max-h-[180px] overflow-y-auto pr-2'>
                      {cart.map((item) => (
                        <div key={item.card.id} className='flex justify-between text-xs border-b border-white/5 pb-2'>
                          <span className='text-gray-card/80 font-medium truncate max-w-[130px]'>
                            {item.card.name} x{item.quantity}
                          </span>
                          <span className='text-gold-light font-bold'>
                            {formatPrice(item.card.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className='pt-6 border-t border-white/10 mt-6 text-left'>
                    <span className='text-xs text-gray-card/60 block uppercase'>Tổng tiền cần trả</span>
                    <span className=' text-2xl font-black text-gold tracking-wide'>
                      {formatPrice(calculateSubtotal())}
                    </span>
                  </div>
                </div>

                {/* Main Client info Form elements */}
                <div className='md:col-span-7 p-8 text-left'>
                  <AnimatePresence mode='wait'>
                    {checkoutComplete ? (
                      <motion.div
                        key='success'
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className='h-full flex flex-col items-center justify-center text-center py-12'
                      >
                        <div className='w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mb-6 border border-gold/30'>
                          <Check className='w-8 h-8 font-extrabold animate-bounce' />
                        </div>
                        <h4 className=' text-3xl text-primary tracking-wide'>XÁC THỰC THÀNH CÔNG!</h4>
                        <p className='text-xs text-gray-text max-w-[280px] leading-relaxed mt-2.5'>
                          Đơn hàng giao dịch đã được ghi nhận vào hệ thống. JIN TV Card Store sẽ gửi mã kiểm định và
                          thông tin vận chuyển trực tiếp qua số của bạn.
                        </p>

                        <div className='flex items-center gap-1.5 mt-6 border border-primary/10 bg-primary/5 px-4 py-2 rounded-lg text-primary text-[10px] font-semibold'>
                          <ShieldCheck className='w-4 h-4 text-gold' />
                          <span>HỆ THỐNG AN TOÀN TUYỆT ĐỐI</span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form key='form' onSubmit={handlePlaceOrder} className='space-y-5'>
                        <div className='flex items-center gap-2 mb-2'>
                          <CreditCard className='w-5 h-5 text-gold' />
                          <span className=' text-xl tracking-wide text-primary'>THÔNG TIN GIAO HÀNG</span>
                        </div>

                        {/* Fullname input */}
                        <div className='space-y-1'>
                          <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                            Họ và Tên người nhận *
                          </label>
                          <input
                            required
                            type='text'
                            name='fullname'
                            value={customerInfo.fullname}
                            onChange={handleFormChange}
                            placeholder='Ví dụ: Nguyễn Văn A'
                            className='w-full px-3 py-2.5 bg-white border border-primary/10 rounded-lg text-sm text-primary focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-medium'
                          />
                        </div>

                        {/* Phone input */}
                        <div className='space-y-1'>
                          <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                            Số điện thoại *
                          </label>
                          <input
                            required
                            type='tel'
                            name='phone'
                            value={customerInfo.phone}
                            onChange={handleFormChange}
                            placeholder='Ví dụ: 0987654321'
                            className='w-full px-3 py-2.5 bg-white border border-primary/10 rounded-lg text-sm text-primary focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'
                          />
                        </div>

                        {/* Address input */}
                        <div className='space-y-1'>
                          <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                            Địa chỉ nhận hàng toàn quốc *
                          </label>
                          <input
                            required
                            type='text'
                            name='address'
                            value={customerInfo.address}
                            onChange={handleFormChange}
                            placeholder='Số nhà, Tên đường, Quận, Thành Phố'
                            className='w-full px-3 py-2.5 bg-white border border-primary/10 rounded-lg text-sm text-primary focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'
                          />
                        </div>

                        {/* Payment Selector option */}
                        <div className='space-y-1'>
                          <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                            Phương thức thanh toán
                          </label>
                          <select
                            name='paymentMethod'
                            value={customerInfo.paymentMethod}
                            onChange={handleFormChange}
                            className='w-full px-3 py-2.5 bg-white border border-primary/10 rounded-lg text-sm text-primary focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold appearance-none'
                          >
                            <option value='cod'>Thanh toán khi nhận hàng (COD) - Khuyên Dùng</option>
                            <option value='bank'>Chuyển khoản Ngân hàng (Xác nhận nhanh)</option>
                          </select>
                        </div>

                        {/* Submit Order action buttons */}
                        <div className='pt-4 border-t border-primary/5 flex items-center gap-3'>
                          <motion.button
                            type='button'
                            onClick={() => setIsCheckoutOpen(false)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className='flex-1 py-3 bg-transparent text-primary hover:bg-primary/5 border border-primary/10  text-sm font-bold tracking-widest rounded-lg cursor-pointer transition-all'
                          >
                            HỦY
                          </motion.button>

                          <motion.button
                            type='submit'
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className='flex-2 py-3 bg-primary text-gray-bg hover:bg-gold hover:text-primary  text-sm font-bold tracking-widest rounded-lg cursor-pointer transition-all duration-300'
                          >
                            XÁC NHẬN ĐẶT HÀNG
                          </motion.button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
