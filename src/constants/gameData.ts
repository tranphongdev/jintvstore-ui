import type { CardItem } from '../type'

export interface HeroSkin {
  id: string
  hero: string
  skinName: string
  tier: string
  imageUrl: string
}

export const GAME_HEROES = [
  { name: 'Airi', defaultSkin: 'Bích Hải Thánh Nữ' },
  { name: 'Nakroth', defaultSkin: 'Thứ Nguyên Vệ Thần' },
  { name: 'Capheny', defaultSkin: 'Càn Nguyên' },
  { name: 'Triệu Vân', defaultSkin: 'Kỵ Sĩ Rồng' },
  { name: 'Valhein', defaultSkin: 'Vũ Khí Tối Thượng' },
  { name: 'Florentino', defaultSkin: 'Giám Sát Tinh Hệ' }
]

export const HERO_Skins: HeroSkin[] = [
  {
    id: 'nakroth_tnvt',
    hero: 'Nakroth',
    skinName: 'Thứ Nguyên Vệ Thần',
    tier: 'SSS',
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE1CVCZD5VKZP3ZMN4VCNA.png'
  },
  {
    id: 'nakroth_sv',
    hero: 'Nakroth',
    skinName: 'Siêu Việt',
    tier: 'SS',
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE4NP2YB2G125ZYQAWZVGC.png'
  },
  {
    id: 'capheny_cn',
    hero: 'Capheny',
    skinName: 'Càn Nguyên',
    tier: 'SSS',
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE1CVP13NXJYA5PKK81ETZ.png'
  },
  {
    id: 'capheny_tnvt',
    hero: 'Capheny',
    skinName: 'Thứ Nguyên Vệ Thần',
    tier: 'SSS',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'airi_bhtn',
    hero: 'Airi',
    skinName: 'Bích Hải Thánh Nữ',
    tier: 'Tuyệt Sắc',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'airi_ty',
    hero: 'Airi',
    skinName: 'Tây Thi',
    tier: 'SS',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'trieuvan_ksr',
    hero: 'Triệu Vân',
    skinName: 'Kỵ Sĩ Rồng',
    tier: 'Hữu Hạn',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'valhein_vkt',
    hero: 'Valhein',
    skinName: 'Vũ Khí Tối Thượng',
    tier: 'SS',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'florentino_gst',
    hero: 'Florentino',
    skinName: 'Giám Sát Tinh Hệ',
    tier: 'S+',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80'
  }
]

// 9 Premium Collectible Cards data
export const PREMIUM_PRODUCTS_DATA: CardItem[] = [
  {
    id: '00',
    name: 'RANK ĐẸP',
    rarity: 'Huyền Thoại',
    edition: 'Sưu tập Huyền Thoại #001/999',
    price: 500000,
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE1CVP13NXJYA5PKK81ETZ.png',
    power: 9999,
    defense: 9500,
    description:
      'Sẽ ra sao nếu Liên Quân mobile cưỡi theo làn sóng "bo góc"? Các fan chiến thuật nay có thể đem bên mình những vị tướng được yêu thích mọi lúc thông qua những tấm thẻ cực chất?',
    releaseYear: 2026
  },
  {
    id: '01',
    name: 'TRIỆU VÂN (THE DRAGON RIDER)',
    rarity: 'Huyền Thoại',
    edition: 'Limited Collection #077/999',
    price: 350000,
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE1CVP13NXJYA5PKK81ETZ.png',
    power: 9999,
    defense: 8500,
    description: 'Thần tướng khởi kỵ vạn trượng, một thương phá thương hải, phủ nhám kim cương đa sắc ánh xanh.',
    releaseYear: 2026
  },
  {
    id: '02',
    name: 'QUAN VŨ (GOD OF WARRIORS)',
    rarity: 'Huyền Thoại',
    edition: 'Limited Collection #001/999',
    price: 420000,
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE1CVCZD5VKZP3ZMN4VCNA.png',
    power: 9999,
    defense: 9200,
    description: 'Khí phách ngút trời, Thanh Long Đao dẹp loạn vạn hùng binh, khảm ép kim Rainbow cực phẩm.',
    releaseYear: 2026
  },
  {
    id: '03',
    name: 'LÃ BỐ (THE UNSTOPPABLE OVERLORD)',
    rarity: 'Sử Thi',
    edition: 'Limited Collection #812/999',
    price: 280000,
    imageUrl: 'https://jintvstore.com/storage/hero/01KTHE4NP2YB2G125ZYQAWZVGC.png',
    power: 9800,
    defense: 7500,
    description: 'Chiến thần đệ nhất tam quốc, Phương Thiên Họa Kích vô song, hiệu ứng Holograph chìm độc bản.',
    releaseYear: 2026
  },
  {
    id: '04',
    name: 'GIA CÁT LƯỢNG (THE STAR COMMANDER)',
    rarity: 'Huyền Thoại',
    edition: 'Limited Collection #222/999',
    price: 390000,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    power: 9500,
    defense: 9900,
    description: 'Kỳ môn độn giáp, bát trận tinh đồ điều khiển càn khôn, thẻ phủ gương xám sang trọng.',
    releaseYear: 2026
  },
  {
    id: '05',
    name: 'CHU DU (THE CRIMSON ADMIRAL)',
    rarity: 'Hiếm',
    edition: 'Limited Collection #188/999',
    price: 195000,
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    power: 8400,
    defense: 8100,
    description: 'Hỏa thiêu liên hoàn xích bích, chưởng quản giang phong tinh vân phi vụ kỳ bí.',
    releaseYear: 2026
  },
  {
    id: '06',
    name: 'TÀO THÁO (THE HERO OF CHAOS)',
    rarity: 'Sử Thi',
    edition: 'Limited Collection #456/999',
    price: 290000,
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    power: 9100,
    defense: 8900,
    description: 'Hùng tài vĩ lược, thống thế ngàn quân, kỹ thuật ép nhũ sần vàng quý tộc.',
    releaseYear: 2026
  },
  {
    id: '07',
    name: 'TÔN QUYỀN (THE EMBLEMATIC SOVEREIGN)',
    rarity: 'Hiếm',
    edition: 'Limited Collection #399/999',
    price: 180000,
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
    power: 8200,
    defense: 8500,
    description: 'Tử khí đông lai, gìn giữ cơ nghiệp vững chãi ngàn năm bờ sông xích tu.',
    releaseYear: 2026
  },
  {
    id: '08',
    name: 'ĐIÊU THUYỀEN (THE MOONLIGHT ESSENCE)',
    rarity: 'Thường',
    edition: 'Standard Edition',
    price: 95000,
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    power: 7000,
    defense: 6500,
    description: 'Bế nguyệt nguyệt khuyết, vẻ đẹp làm điên đảo anh hùng hào kiệt xưa.',
    releaseYear: 2026
  }
]
