
export interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  imageUrl: string;
  category: '活动' | '新闻' | '公告';
}

export interface Product {
  id: number;
  name: string;
  points: number;
  imageUrl: string;
  category: string;
  tags?: string[];
  images?: string[]; // Support multiple images
  description?: string;
}

export interface Dealer {
  id: number;
  name: string;
  address: string;
  city: string;
  distance: number;
  phone: string;
  rating: number;
  serviceHours: string;
  tags: string[];
  lat?: number;
  lng?: number;
}

export interface VehicleStats {
  month: string;
  mileage: number;
  fuelConsumption: number;
}

export interface VehicleSpecs {
  power: string;
  torque: string;
  seats: string;
}

export interface VehicleModel {
  id: string;
  name: string;
  series: '欧胜' | '聚星' | '新得意' | 'Daily';
  type: '客车' | '厢式车' | '卡车';
  priceRange: string;
  imageUrl: string;
  features: string[];
  specs: VehicleSpecs;
}

export interface Activity {
  id: number;
  title: string;
  date: string;
  location: string;
  status: 'recruiting' | 'ongoing' | 'ended';
  imageUrl: string;
  spots: number;
  joined: number;
  tags: string[];
  description?: string;
}

export interface Banner {
  id: number;
  imageUrl: string;
  linkUrl: string;
  title: string;
  order: number;
}

export interface DbConfig {
  host: string;
  port: string;
  username: string;
  password?: string;
  database: string;
  type: 'MySQL' | 'PostgreSQL' | 'Oracle' | 'SQLServer';
}
