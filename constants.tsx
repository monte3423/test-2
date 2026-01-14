
import React from 'react';
import { Coffee, UtensilsCrossed, Leaf, Heart } from 'lucide-react';
import { MenuItem, GalleryItem } from './types';

export const COLORS = {
  primaryBg: '#F5F1E8',
  accentBrown: '#6F4E37', // Medium Dark Coffee
  lightBrown: '#8B4513', // Saddle Brown
  darkChocolate: '#3E2723',
  cream: '#FAF3E0',
};

// Mock SSH Public Key for the "Developer" or "Signature" section
export const SSH_PUBLIC_KEY = "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABgQC7qR3p8X8m7/zX7+X3...brownie-cafe-admin@production";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    title: "Фирменный Брауни",
    description: "Насыщенный шоколадный десерт с тающей сердцевиной и морской солью.",
    price: "350 ₽",
    image: "https://picsum.photos/seed/brownie-dessert/600/400",
    category: 'dessert'
  },
  {
    id: 2,
    title: "Капучино Ореховый",
    description: "Ароматный кофе с нежной пенкой и натуральным фундучным сиропом.",
    price: "280 ₽",
    image: "https://picsum.photos/seed/coffee-latte/600/400",
    category: 'coffee'
  },
  {
    id: 3,
    title: "Завтрак 'Утро в Брауни'",
    description: "Яйца пашот на цельнозерновом тосте с авокадо и слабосоленой семгой.",
    price: "540 ₽",
    image: "https://picsum.photos/seed/breakfast-toast/600/400",
    category: 'breakfast'
  },
  {
    id: 4,
    title: "Черничный Чизкейк",
    description: "Классический сливочный чизкейк с прослойкой из свежей лесной черники.",
    price: "390 ₽",
    image: "https://picsum.photos/seed/cheesecake/600/400",
    category: 'dessert'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, image: "https://picsum.photos/seed/cafe-int-1/800/600", alt: "Интерьер кафе" },
  { id: 2, image: "https://picsum.photos/seed/cafe-int-2/800/600", alt: "Уютный уголок" },
  { id: 3, image: "https://picsum.photos/seed/cooking-1/800/600", alt: "Процесс приготовления" },
  { id: 4, image: "https://picsum.photos/seed/pastry-1/800/600", alt: "Свежая выпечка" },
  { id: 5, image: "https://picsum.photos/seed/latte-art-1/800/600", alt: "Кофе арт" },
  { id: 6, image: "https://picsum.photos/seed/cafe-view-1/800/600", alt: "Вид на кафе" }
];

export const FEATURES = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Натуральные продукты",
    description: "Используем только фермерские ингредиенты высшего качества."
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8" />,
    title: "Домашняя выпечка",
    description: "Каждое утро выпекаем хлеб и десерты по авторским рецептам."
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Уютная атмосфера",
    description: "Тихое место для встреч, работы или отдыха за чашкой кофе."
  }
];
