import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Plus, Check, ShoppingBag, Eye, Heart } from 'lucide-react'
import type { CardItem } from '../type'
import { PREMIUM_PRODUCTS_DATA } from '../constants/gameData'

interface FeaturedCardsProps {
  onAdd: (card: CardItem) => void
}

type RarityFilter = 'Tất Cả' | 'Huyền Thoại' | 'Sử Thi' | 'Hiếm' | 'Thường'

export default function FeaturedCards({ onAdd }: FeaturedCardsProps) {
  const [selectedFilter, setSelectedFilter] = useState<RarityFilter>('Tất Cả')
  const [favorites, setFavorites] = useState<string[]>([])
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null)

  // Filter products
  const filteredProducts = PREMIUM_PRODUCTS_DATA.filter((product) => {
    if (selectedFilter === 'Tất Cả') return true
    return product.rarity === selectedFilter
  })

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  const handleAddToCartClick = (product: CardItem, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onAdd(product)

    // Feedback effect trigger for visual click confirmation
    setAddedAnimationId(product.id)
    setTimeout(() => {
      setAddedAnimationId(null)
    }, 1500)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    })
      .format(price)
      .replace('₫', 'đ')
  }

  const getRarityBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'Huyền Thoại':
        return 'bg-gold text-primary border-gold-light'
      case 'Sử Thi':
        return 'bg-primary text-gray-bg border-gold/40'
      case 'Hiếm':
        return 'bg-primary/10 text-primary border-primary/20'
      default:
        return 'bg-primary/5 text-primary/70 border-primary/10'
    }
  }

  return (
    <section
      id='products-section'
      className='py-24 bg-gray-bg px-6 md:px-12 max-w-7xl mx-auto overflow-hidden text-left'
    >
      {/* Title Header Block */}
      <div className='flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6'>
        <div className='text-left max-w-2xl'>
          <span className=' text-sm font-bold text-gold tracking-widest uppercase block mb-3'>SẢN PHẨM TRƯNG BÀY</span>
          <h2 className=' text-4xl sm:text-5xl md:text-6xl text-primary font-bold tracking-tight uppercase leading-[0.9]'>
            BỘ SƯU TẬP THẺ
          </h2>
          <div className='w-16 h-0.5 bg-gold mt-4 mb-3' />
        </div>

        {/* Filter Tab Controllers */}
        <div className='flex flex-wrap gap-2 pt-2 border-b border-primary/5 pb-2'>
          {(['Tất Cả', 'Huyền Thoại', 'Sử Thi', 'Hiếm', 'Thường'] as RarityFilter[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={` text-base tracking-widest px-4 py-2 border rounded-md cursor-pointer transition-all duration-300 ${
                selectedFilter === filter
                  ? 'bg-primary text-gray-bg border-primary shadow-sm'
                  : 'bg-transparent text-primary/60 border-primary/10 hover:border-gold hover:text-gold'
              }`}
            >
              {filter.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of high fidelity products responsive perfectly */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
        {filteredProducts.map((product) => {
          const isFavorited = favorites.includes(product.id)
          const isJustAdded = addedAnimationId === product.id

          return (
            <div
              key={product.id}
              className='group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-400 border border-primary/5 flex flex-col justify-between'
            >
              {/* Product Artwork click links to detail */}
              <Link
                to={`/card/${product.id}`}
                className='relative w-full aspect-4/5 bg-primary/95 overflow-hidden cursor-pointer block'
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className='w-full h-full object-cover object-center scale-100 group-hover:scale-108 transition-transform duration-500 ease-cubic'
                  referrerPolicy='no-referrer'
                />

                {/* Aesthetic Holographic Sparky Underlay */}
                <div className='absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent opacity-80 z-10' />

                {/* Floating Meta Details (Top of the Card) */}
                <div className='absolute top-4 left-4 right-4 flex items-center justify-between z-20'>
                  <span
                    className={`text-[9px] font-bold px-2 py-1 rounded-sm tracking-widest uppercase border ${getRarityBadgeColor(
                      product.rarity
                    )}`}
                  >
                    {product.rarity}
                  </span>

                  {/* Favorite Toggle Button */}
                  <motion.button
                    onClick={(e) => toggleFavorite(product.id, e)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.85 }}
                    className='p-2 rounded-full backdrop-blur-md bg-primary/30 text-white/90 hover:text-gold border border-white/10 hover:bg-primary/60 cursor-pointer'
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-gold text-gold' : ''}`} />
                  </motion.button>
                </div>

                {/* Floating View card info toggle overlay */}
                <span
                  className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 p-4 bg-gray-bg/95 text-primary rounded-full opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 md:duration-400 ease-cubic shadow-xl hover:bg-gold hover:text-primary'
                  aria-label='Chi tiết thẻ'
                >
                  <Eye className='w-5 h-5' />
                </span>

                {/* Micro Action Button - "Slide from Bottom" (+) requested element (hidden on mobile, visible on desktop) */}
                <div className='hidden md:block absolute left-0 right-0 bottom-0 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-cubic'>
                  <button
                    onClick={(e) => handleAddToCartClick(product, e)}
                    className='w-full py-4.5 bg-gold hover:bg-primary text-primary hover:text-gray-bg  text-base font-bold tracking-widest flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer border-t border-gold-light/20'
                  >
                    {isJustAdded ? (
                      <>
                        <Check className='w-4 h-4 animate-bounce' />
                        <span>ĐÃ THÊM THẺ</span>
                      </>
                    ) : (
                      <>
                        <Plus className='w-4 h-4' />
                        <span>THÊM VÀO GIỎ HÀNG</span>
                      </>
                    )}
                  </button>
                </div>
              </Link>

              {/* Data Detail Content Layer */}
              <div className='p-5 flex-1 flex flex-col justify-between text-left'>
                <div>
                  <div className='text-[10px] text-gray-text font-bold mb-1'>{product.edition}</div>
                  <Link
                    to={`/card/${product.id}`}
                    className=' text-xl text-primary font-bold tracking-wide group-hover:text-gold transition-colors line-clamp-1 block'
                  >
                    {product.name}
                  </Link>
                  <p className='text-xs text-gray-text mt-1.5 line-clamp-2 h-8 leading-relaxed'>
                    {product.description}
                  </p>
                </div>

                <div>
                  <div className='flex items-center justify-between mt-4 pt-4 border-t border-primary/5'>
                    <div className=' text-lg md:text-xl text-primary font-extrabold tracking-wider'>
                      {formatPrice(product.price)}
                    </div>
                    <div className='text-[10px] text-gray-text flex items-center gap-2'>
                      <span className='bg-primary/5 px-2 py-0.5 rounded font-bold text-primary'>
                        ATK {product.power}
                      </span>
                    </div>
                  </div>

                  {/* Tactile, thumb-friendly direct Action Button for mobile layout */}
                  <div className='mt-4 md:hidden'>
                    <button
                      onClick={(e) => handleAddToCartClick(product, e)}
                      className={`w-full py-3 rounded-xl  text-sm font-bold tracking-widest flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer border ${
                        isJustAdded
                          ? 'bg-primary text-gold border-gold/40 shadow-inner'
                          : 'bg-gold text-primary border-transparent shadow-[0_4px_12px_rgba(212,163,89,0.15)] hover:bg-primary hover:text-gray-bg'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className='w-4 h-4 text-gold animate-pulse' />
                          <span>ĐÃ THÊM VÀO GIỎ</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className='w-4 h-4 animate-pulse' />
                          <span>MUA THẺ NGAY</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
