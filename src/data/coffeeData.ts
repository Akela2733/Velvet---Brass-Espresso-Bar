export interface CoffeeItem {
  id: string;
  name: string;
  category: 'espresso' | 'milk' | 'cold' | 'beans';
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  shortDesc: string;
  origin: string;
  roastLevel: string;
  notes: string[];
  image: string;
  topDownImage: string;
  calories: string;
  volume: string;
}

export const COFFEE_ITEMS: CoffeeItem[] = [
  {
    id: 'americano',
    name: 'Classic Americano',
    category: 'espresso',
    price: 3.50,
    rating: 4.9,
    reviewsCount: 128,
    description: 'Double shot of high-altitude Ethiopian Yirgacheffe espresso diluted with hot filtered water, revealing vibrant citrus and floral jasmin notes.',
    shortDesc: '100% Arabica, Double Shot, 240 ml cup',
    origin: 'Yirgacheffe, Ethiopia',
    roastLevel: 'Medium Light',
    notes: ['Bergamot', 'Jasmine', 'Honey Crisp'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    topDownImage: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    calories: '15 kcal',
    volume: '240 ml',
  },
  {
    id: 'cappuccino',
    name: 'Velvet Café Latte',
    category: 'milk',
    price: 4.20,
    rating: 5.0,
    reviewsCount: 240,
    description: 'Equal parts single-origin espresso, steamed micro-foam oat milk, and rich crema topped with hand-poured rosette art in a signature black copper rim porcelain cup.',
    shortDesc: 'Espresso 40%, Micro-foam Milk 60%, 280 ml',
    origin: 'Antioquia, Colombia',
    roastLevel: 'Medium Roast',
    notes: ['Dark Chocolate', 'Toasted Hazelnut', 'Caramel'],
    image: '/cafe_latte_doodle.jpg',
    topDownImage: '/cafe_latte_doodle.jpg',
    calories: '120 kcal',
    volume: '280 ml',
  },
  {
    id: 'cortado',
    name: 'Copper Cortado',
    category: 'espresso',
    price: 4.00,
    rating: 4.8,
    reviewsCount: 96,
    description: '1:1 ratio of rich ristretto espresso cut with textured warm milk in a heavy rock glass to reduce acidity while preserving intense roast character.',
    shortDesc: 'Double Ristretto + Equal Microfoam, 120 ml',
    origin: 'Huehuetenango, Guatemala',
    roastLevel: 'Dark Roast',
    notes: ['Cocoa Nib', 'Smokey Oak', 'Molasses'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    topDownImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    calories: '75 kcal',
    volume: '120 ml',
  },
  {
    id: 'mocha-velvet',
    name: 'Artisan Mocha Velvet',
    category: 'milk',
    price: 4.80,
    rating: 4.9,
    reviewsCount: 184,
    description: 'Single-origin espresso blended with 72% Valrhona dark chocolate ganache, steamed velvet milk, and dusted with raw Ecuadorian cacao powder.',
    shortDesc: '72% Valrhona Dark Chocolate, Espresso, 320 ml',
    origin: 'Tarrazú, Costa Rica',
    roastLevel: 'Medium Dark',
    notes: ['Dark Cocoa', 'Black Cherry', 'Vanilla Bean'],
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
    topDownImage: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    calories: '210 kcal',
    volume: '320 ml',
  },
  {
    id: 'caramel-macchiato',
    name: 'Smoked Caramel Macchiato',
    category: 'milk',
    price: 4.60,
    rating: 4.7,
    reviewsCount: 152,
    description: 'Steamed milk marked with fresh espresso and drizzled with house-made copper sea-salt caramel sauce.',
    shortDesc: 'Sea Salt Caramel, Vanilla Bean, Espresso, 300 ml',
    origin: 'Sidama, Ethiopia',
    roastLevel: 'Medium Roast',
    notes: ['Salted Butterscotch', 'Toasted Almond', 'Cinnamon'],
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
    topDownImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    calories: '180 kcal',
    volume: '300 ml',
  },
  {
    id: 'nitro-cold-brew',
    name: 'Kyoto Nitro Cold Brew',
    category: 'cold',
    price: 4.90,
    rating: 5.0,
    reviewsCount: 210,
    description: '24-hour slow drip cold brew infused with nitrogen for a cascade of silky micro-bubbles and a natural creamy mouthfeel without dairy.',
    shortDesc: '24h Slow Drip, Nitrogen Cascade, 350 ml',
    origin: 'Sumatra Mandheling',
    roastLevel: 'Full City Roast',
    notes: ['Dark Spice', 'Sweet Cedar', 'Pipe Tobacco'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    topDownImage: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    calories: '5 kcal',
    volume: '350 ml',
  }
];
