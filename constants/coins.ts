export interface CoinPackage {
  id: string;
  name: string;
  coins: number;
  priceUSD: number;
  priceEUR: number;
  priceCUP: number;
  bonus: number;
  popular?: boolean;
  icon: string;
}

export const coinPackages: CoinPackage[] = [
  {
    id: '1',
    name: 'Starter',
    coins: 100,
    priceUSD: 0.99,
    priceEUR: 0.89,
    priceCUP: 25,
    bonus: 0,
    icon: '🌟',
  },
  {
    id: '2',
    name: 'Basic',
    coins: 500,
    priceUSD: 4.99,
    priceEUR: 4.49,
    priceCUP: 125,
    bonus: 50,
    icon: '💎',
  },
  {
    id: '3',
    name: 'Popular',
    coins: 1200,
    priceUSD: 9.99,
    priceEUR: 8.99,
    priceCUP: 250,
    bonus: 200,
    popular: true,
    icon: '🔥',
  },
  {
    id: '4',
    name: 'Premium',
    coins: 2500,
    priceUSD: 19.99,
    priceEUR: 17.99,
    priceCUP: 500,
    bonus: 500,
    icon: '👑',
  },
  {
    id: '5',
    name: 'Elite',
    coins: 5500,
    priceUSD: 49.99,
    priceEUR: 44.99,
    priceCUP: 1250,
    bonus: 1500,
    icon: '💫',
  },
  {
    id: '6',
    name: 'Legend',
    coins: 12000,
    priceUSD: 99.99,
    priceEUR: 89.99,
    priceCUP: 2500,
    bonus: 4000,
    icon: '⚡',
  },
];