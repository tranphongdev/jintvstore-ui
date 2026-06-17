export interface CardItem {
  id: string;
  name: string;
  rarity: 'Thường' | 'Hiếm' | 'Sử Thi' | 'Huyền Thoại';
  edition: string;
  price: number;
  imageUrl: string;
  power: number;
  defense: number;
  description: string;
  releaseYear: number;
}

export interface CartItem {
  card: CardItem;
  quantity: number;
}

export interface CardCustomization {
  id: string;
  hero: string;
  skin: string;
  tier: string;
  title: string;
  spell: string;
  badge: string;
  relationship: string;
  mastery: string;
  imageUrl: string;
}
