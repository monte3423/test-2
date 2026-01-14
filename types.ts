
export interface MenuItem {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  category: 'coffee' | 'dessert' | 'breakfast';
}

export interface GalleryItem {
  id: number;
  image: string;
  alt: string;
}

export interface BookingData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}
