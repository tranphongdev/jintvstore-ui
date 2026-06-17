import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ShieldCheck, User, Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react'

interface AuthProps {
  onLoginSuccess: (user: { fullname: string; email: string }) => void
}

type AuthTab = 'login' | 'register'

export default function Auth({ onLoginSuccess }: AuthProps) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<AuthTab>('login')

  // Form fields
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // UI state
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleTabChange = (tab: AuthTab) => {
    setActiveTab(tab)
    setErrorMsg('')
    setSuccessMsg('')
  }

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!email || !password) {
      setErrorMsg('Vui lòng điền đầy đủ các thông tin bắt buộc.')
      return
    }

    // Email/phone basic format check
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const isPhoneValid = /^[0-9]{9,11}$/.test(email)
    if (!isEmailValid && !isPhoneValid) {
      setErrorMsg('Email hoặc Số điện thoại không đúng định dạng.')
      return
    }

    // Load registered users
    const registeredUsersStr = localStorage.getItem('registeredUsers')
    const registeredUsers = registeredUsersStr ? JSON.parse(registeredUsersStr) : []

    if (activeTab === 'login') {
      // Login flow
      const matchedUser = registeredUsers.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )

      if (matchedUser) {
        // Set session
        localStorage.setItem(
          'currentUser',
          JSON.stringify({
            fullname: matchedUser.fullname,
            email: matchedUser.email
          })
        )

        setSuccessMsg('Đăng nhập thành công! Đang chuyển hướng...')
        onLoginSuccess({ fullname: matchedUser.fullname, email: matchedUser.email })

        setTimeout(() => {
          navigate('/')
        }, 1500)
      } else {
        setErrorMsg('Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại!')
      }
    } else {
      // Register flow
      if (!fullname) {
        setErrorMsg('Vui lòng điền Họ và tên.')
        return
      }

      if (password.length < 6) {
        setErrorMsg('Mật khẩu phải chứa ít nhất 6 ký tự.')
        return
      }

      if (password !== confirmPassword) {
        setErrorMsg('Mật khẩu nhập lại không khớp.')
        return
      }

      // Check if user already exists
      const userExists = registeredUsers.some((u: any) => u.email.toLowerCase() === email.toLowerCase())

      if (userExists) {
        setErrorMsg('Email hoặc Số điện thoại này đã được đăng ký tài khoản.')
        return
      }

      // Save user
      const newUser = { fullname, email, password }
      registeredUsers.push(newUser)
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))

      setSuccessMsg('Đăng ký tài khoản thành công! Đang tự động đăng nhập...')

      // Set session
      localStorage.setItem('currentUser', JSON.stringify({ fullname, email }))
      onLoginSuccess({ fullname, email })

      setTimeout(() => {
        navigate('/')
      }, 1500)
    }
  }

  return (
    <div className='min-h-[90vh] py-16 bg-gray-bg px-4 flex items-center justify-center text-left'>
      <div className='bg-white max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-12 min-h-[580px] border border-primary/5'>
        {/* LEFT COLUMN: VISUAL BRAND PANEL (Desktop only) */}
        <div className='hidden md:flex md:col-span-5 bg-[#0B0A26] p-8 text-left text-gray-bg flex-col justify-between border-r border-[#1D1B4D] relative select-none overflow-hidden'>
          {/* Decorative Background grid & glow */}
          <div className='absolute inset-x-0 top-0 h-48 bg-linear-to-b from-[#1E1A5B]/30 to-transparent blur-3xl pointer-events-none' />
          <div className='absolute inset-0 bg-[radial-gradient(#1E1A5B_1px,transparent_1px)] bg-size-[16px_16px] opacity-20 pointer-events-none' />
          <div className='absolute inset-2 border border-gold/10 rounded-2xl pointer-events-none z-10' />

          <div>
            <span className='text-[10px] text-gold-light/60 font-bold uppercase tracking-widest flex items-center gap-1 mb-4 z-20 relative'>
              <Sparkles className='w-3 h-3 text-gold' />
              <span>ĐẶC QUYỀN THÀNH VIÊN</span>
            </span>
            <h3 className=' text-3xl md:text-4xl font-bold tracking-tight text-white mt-1 mb-8 z-20 relative leading-[1.1]'>
              HỘI VIÊN <br />
              <span className='text-gold'>JIN TV CARD STORE</span>
            </h3>

            {/* List of benefits */}
            <div className='space-y-6 z-20 relative text-xs'>
              <div className='flex gap-3 items-start'>
                <div className='p-2 rounded-lg bg-gold/10 text-gold border border-gold/25 shrink-0'>
                  <ShieldCheck className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-bold text-gray-bg uppercase tracking-wide mb-1'>Lưu trữ cấu hình</h4>
                  <p className='text-gray-card/65 leading-relaxed'>
                    Lưu lại danh sách các thẻ bài được cá nhân hóa thiết kế riêng của bạn.
                  </p>
                </div>
              </div>

              <div className='flex gap-3 items-start'>
                <div className='p-2 rounded-lg bg-gold/10 text-gold border border-gold/25 shrink-0'>
                  <Sparkles className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-bold text-gray-bg uppercase tracking-wide mb-1'>Xếp Hạng Sưu Tập</h4>
                  <p className='text-gray-card/65 leading-relaxed'>
                    Tích lũy ATK/DEF điểm thẻ bài, tranh tài cao thấp bảng xếp hạng collectors.
                  </p>
                </div>
              </div>

              <div className='flex gap-3 items-start'>
                <div className='p-2 rounded-lg bg-gold/10 text-gold border border-gold/25 shrink-0'>
                  <ArrowRight className='w-4 h-4' />
                </div>
                <div>
                  <h4 className='font-bold text-gray-bg uppercase tracking-wide mb-1'>Thông báo Ưu đãi</h4>
                  <p className='text-gray-card/65 leading-relaxed'>
                    Nhận sớm các thông tin ra mắt thẻ SSS, Tuyệt Sắc giới hạn siêu hiếm.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='pt-6 border-t border-white/10 mt-6 text-left z-20 relative'>
            <span className='text-[10px] text-gray-card/40 block uppercase'>JinTV Card Collector System v1.2</span>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE AUTH FORMS */}
        <div className='md:col-span-7 p-6 sm:p-10 flex flex-col justify-between h-full'>
          <div>
            {/* Form Tabs Controller */}
            <div className='flex border-b border-primary/5 pb-1 mb-8 gap-6'>
              <button
                onClick={() => handleTabChange('login')}
                className={` text-lg md:text-xl tracking-widest pb-2 cursor-pointer relative transition-all duration-300 ${
                  activeTab === 'login' ? 'text-primary font-bold' : 'text-primary/40 hover:text-primary/70'
                }`}
              >
                ĐĂNG NHẬP
                {activeTab === 'login' && (
                  <motion.div layoutId='auth-tab-underline' className='absolute bottom-0 inset-x-0 h-0.5 bg-gold' />
                )}
              </button>
              <button
                onClick={() => handleTabChange('register')}
                className={` text-lg md:text-xl tracking-widest pb-2 cursor-pointer relative transition-all duration-300 ${
                  activeTab === 'register' ? 'text-primary font-bold' : 'text-primary/40 hover:text-primary/70'
                }`}
              >
                ĐĂNG KÝ
                {activeTab === 'register' && (
                  <motion.div layoutId='auth-tab-underline' className='absolute bottom-0 inset-x-0 h-0.5 bg-gold' />
                )}
              </button>
            </div>

            {/* Response Alerts */}
            <AnimatePresence mode='wait'>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className='bg-red-50 border border-red-200 text-red-600 rounded-xl p-3.5 text-xs font-semibold mb-5'
                >
                  {errorMsg}
                </motion.div>
              )}
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className='bg-green-50 border border-green-200 text-green-700 rounded-xl p-3.5 text-xs font-semibold mb-5'
                >
                  {successMsg}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dynamic Form Chassis */}
            <form onSubmit={handleSubmit} className='space-y-4.5'>
              {/* Fullname field (Register only) */}
              {activeTab === 'register' && (
                <div className='space-y-1.5'>
                  <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                    Họ và Tên
                  </label>
                  <div className='relative'>
                    <span className='absolute inset-y-0 left-0 pl-3.5 flex items-center text-primary/30'>
                      <User className='w-4.5 h-4.5' />
                    </span>
                    <input
                      required
                      type='text'
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      placeholder='Nguyễn Văn A'
                      className='w-full pl-10 pr-3.5 py-3.5 bg-gray-50 border border-primary/10 rounded-xl text-xs sm:text-sm text-primary focus:border-gold focus:outline-none transition-all focus:bg-white font-medium'
                    />
                  </div>
                </div>
              )}

              {/* Email / Phone field */}
              <div className='space-y-1.5'>
                <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                  Email hoặc Số điện thoại
                </label>
                <div className='relative'>
                  <span className='absolute inset-y-0 left-0 pl-3.5 flex items-center text-primary/30'>
                    <Mail className='w-4.5 h-4.5' />
                  </span>
                  <input
                    required
                    type='text'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='example@gmail.com hoặc 0987654321'
                    className='w-full pl-10 pr-3.5 py-3.5 bg-gray-50 border border-primary/10 rounded-xl text-xs sm:text-sm text-primary focus:border-gold focus:outline-none transition-all focus:bg-white font-medium'
                  />
                </div>
              </div>

              {/* Password field */}
              <div className='space-y-1.5'>
                <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>Mật khẩu</label>
                <div className='relative'>
                  <span className='absolute inset-y-0 left-0 pl-3.5 flex items-center text-primary/30'>
                    <Lock className='w-4.5 h-4.5' />
                  </span>
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder='Mật khẩu (tối thiểu 6 ký tự)'
                    className='w-full pl-10 pr-10 py-3.5 bg-gray-50 border border-primary/10 rounded-xl text-xs sm:text-sm text-primary focus:border-gold focus:outline-none transition-all focus:bg-white font-medium'
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute inset-y-0 right-0 pr-3.5 flex items-center text-primary/45 hover:text-primary transition-colors cursor-pointer'
                  >
                    {showPassword ? <EyeOff className='w-4.5 h-4.5' /> : <Eye className='w-4.5 h-4.5' />}
                  </button>
                </div>
              </div>

              {/* Confirm Password field (Register only) */}
              {activeTab === 'register' && (
                <div className='space-y-1.5'>
                  <label className='text-[10px] text-gray-text font-bold uppercase tracking-wider block'>
                    Xác nhận Mật khẩu
                  </label>
                  <div className='relative'>
                    <span className='absolute inset-y-0 left-0 pl-3.5 flex items-center text-primary/30'>
                      <Lock className='w-4.5 h-4.5' />
                    </span>
                    <input
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder='Nhập lại mật khẩu'
                      className='w-full pl-10 pr-3.5 py-3.5 bg-gray-50 border border-primary/10 rounded-xl text-xs sm:text-sm text-primary focus:border-gold focus:outline-none transition-all focus:bg-white font-medium'
                    />
                  </div>
                </div>
              )}

              {/* Extras checkbox layout */}
              {activeTab === 'login' && (
                <div className='flex items-center justify-between text-xs pt-1'>
                  <label className='flex items-center gap-2 text-primary/70 cursor-pointer select-none'>
                    <input
                      type='checkbox'
                      className='w-4 h-4 accent-gold border-primary/10 rounded focus:ring-0 cursor-pointer'
                    />
                    <span>Ghi nhớ đăng nhập</span>
                  </label>
                  <a href='#' className='text-gold font-bold hover:underline'>
                    Quên mật khẩu?
                  </a>
                </div>
              )}

              {/* Submit Action Button */}
              <div className='pt-5'>
                <motion.button
                  type='submit'
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className='w-full py-4 bg-primary text-gray-bg hover:bg-gold hover:text-primary  text-base font-bold tracking-widest rounded-xl cursor-pointer transition-all duration-300 shadow-lg'
                >
                  {activeTab === 'login' ? 'ĐĂNG NHẬP NGAY' : 'ĐĂNG KÝ THÀNH VIÊN'}
                </motion.button>
              </div>
            </form>
          </div>

          <div className='mt-8 text-center text-xs text-gray-text'>
            Bằng việc tiếp tục, bạn đồng ý với các{' '}
            <a href='#' className='underline hover:text-primary'>
              Điều khoản sử dụng
            </a>{' '}
            và{' '}
            <a href='#' className='underline hover:text-primary'>
              Chính sách bảo mật
            </a>{' '}
            của JinTV Store.
          </div>
        </div>
      </div>
    </div>
  )
}
