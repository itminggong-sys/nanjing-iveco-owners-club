import React, { createContext, useContext, useState, useEffect } from 'react';
import { NewsItem, VehicleModel, Product, Dealer, Activity, Banner, DbConfig } from '../types';

interface UserVehicle {
    id: number;
    userId: number;
    plateNumber: string;
    modelName: string;
    mileage: number;
    purchaseDate: string;
}

interface UserInfo {
  id: number;
  username: string;
  role: string;
  points: number;
  vehicle?: UserVehicle | null;
}

interface Order {
    id: number;
    userId: number;
    username?: string;
    productId: number;
    productName: string;
    productImage: string;
    totalPoints: number;
    status: 'pending' | 'completed' | 'cancelled';
    createdAt: string;
}

interface DataContextType {
  news: NewsItem[];
  vehicles: VehicleModel[];
  products: Product[];
  dealers: Dealer[];
  activities: Activity[];
  banners: Banner[];
  adminCredentials: { username: string; password: string };
  dbConfig: DbConfig;
  isLoading: boolean;
  isUsingApi: boolean;
  addNews: (item: Omit<NewsItem, 'id'>) => Promise<void>;
  updateNews: (item: NewsItem) => Promise<void>;
  deleteNews: (id: number) => Promise<void>;
  updateVehicle: (item: VehicleModel) => Promise<void>;
  addProduct: (item: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (item: Product) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  addDealer: (item: Omit<Dealer, 'id' | 'distance'>) => Promise<void>;
  updateDealer: (item: Dealer) => Promise<void>;
  deleteDealer: (id: number) => Promise<void>;
  addActivity: (item: Omit<Activity, 'id' | 'spots' | 'joined'>) => Promise<void>;
  updateActivity: (item: Activity) => Promise<void>;
  deleteActivity: (id: number) => Promise<void>;
  addBanner: (item: Omit<Banner, 'id'>) => Promise<void>;
  updateBanner: (item: Banner) => Promise<void>;
  deleteBanner: (id: number) => Promise<void>;
  updateAdminCredentials: (username: string, password: string) => void;
  updateDbConfig: (config: DbConfig) => void;
  resetData: () => void;
  login: (username: string, password: string) => Promise<any>;
  register: (username: string, password: string, email: string) => Promise<any>;
  user: UserInfo | null;
  logout: () => void;
  updateUserVehicle: (userId: number, vehicleData: any) => Promise<void>;
  deleteUser: (userId: number) => Promise<void>;
  getUsers: () => Promise<UserInfo[]>;
  createOrder: (orderData: any) => Promise<void>;
  getUserOrders: (userId: number) => Promise<Order[]>;
  getAllOrders: () => Promise<Order[]>;
  updateOrderStatus: (id: number, status: string) => Promise<void>;
  updateUser: (id: number, userData: any) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- API CLIENT ---
// Determines if we should call the backend or fallback to local
const API_BASE = '/api';

const INITIAL_BANNERS: Banner[] = [
  { id: 1, title: '全新聚星 上市发布', imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1920&auto=format&fit=crop', linkUrl: '/vehicles', order: 1 },
  { id: 2, title: '车主关怀季 免费检测', imageUrl: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1920&auto=format&fit=crop', linkUrl: '/services', order: 2 },
  { id: 3, title: '积分商城 新品上架', imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1920&auto=format&fit=crop', linkUrl: '/mall', order: 3 },
];

const INITIAL_NEWS: NewsItem[] = [
  {
    id: 1,
    title: '全新依维柯聚星系列上市发布会圆满落幕',
    date: '2023-10-15',
    summary: '定义未来轻客新标准，智能科技赋能高效物流，邀您共鉴星光璀璨时刻。',
    category: '新闻',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: '依维柯斩获“年度最佳商用车”等多项行业大奖',
    date: '2023-11-05',
    summary: '凭借卓越的可靠性和用户口碑，依维柯品牌在年度商用车盛典中大放异彩。',
    category: '新闻',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: '关于2024年会员积分体系升级的公告',
    date: '2023-11-20',
    summary: '为了提供更优质的服务，我们将对会员积分获取与兑换规则进行优化升级，新增多项权益。',
    category: '公告',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: '【回顾】依维柯智慧工厂开放日精彩瞬间',
    date: '2023-12-05',
    summary: '百余名车主代表亲临现场，感受世界级制造工艺，见证品质诞生全过程。',
    category: '活动',
    imageUrl: 'https://images.unsplash.com/photo-1565514020176-db93883a48e7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    title: '绿色物流新选择，依维柯新能源车型交付仪式',
    date: '2023-12-12',
    summary: '助力城市绿色配送，依维柯向物流合作伙伴交付首批纯电动物流车。',
    category: '新闻',
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    title: '2024年度十佳服务站名单公示',
    date: '2024-01-10',
    summary: '根据客户满意度、维修质量及响应速度等多维度评选，年度十佳服务商名单出炉。',
    category: '公告',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7,
    title: '【回顾】“寻找最美货运人”颁奖典礼现场报道',
    date: '2024-02-15',
    summary: '致敬每一位奔波在路上的奋斗者，他们的故事感动了在场的所有人。',
    category: '活动',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800'
  },
  {
    id: 8,
    title: '关于车机系统 OTA 升级的通知',
    date: '2024-04-05',
    summary: '新版本优化了导航精准度和语音交互体验，请各位车主在车辆静止状态下进行更新。',
    category: '公告',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  }
];

const INITIAL_DEALERS: Dealer[] = [
    { id: 1, name: '南京依维柯汽车销售服务有限公司', address: '南京市玄武区玄武大道699号', city: '南京', distance: 2.5, phone: '025-85431234', rating: 4.8, serviceHours: '08:30-17:30', tags: ['4S店', '24h救援'], lat: 32.08, lng: 118.82 },
    { id: 2, name: '江苏苏舜依维柯专营店', address: '南京市秦淮区大明路188号', city: '南京', distance: 5.1, phone: '025-52608888', rating: 4.6, serviceHours: '09:00-18:00', tags: ['4S店', '钣金喷漆'], lat: 32.01, lng: 118.80 },
    { id: 3, name: '南京绅华依维柯旗舰店', address: '南京市栖霞区红山路99号', city: '南京', distance: 8.3, phone: '025-85559999', rating: 4.9, serviceHours: '08:30-19:00', tags: ['旗舰店', 'VIP休息室'], lat: 32.10, lng: 118.81 },
    { id: 4, name: '苏州依维柯汽车销售有限公司', address: '苏州市吴中区木渎镇', city: '苏州', distance: 152.0, phone: '0512-68886666', rating: 4.7, serviceHours: '09:00-17:30', tags: ['维修站'], lat: 31.27, lng: 120.52 },
    { id: 5, name: '无锡东方依维柯', address: '无锡市新吴区金城东路', city: '无锡', distance: 138.7, phone: '0510-82107777', rating: 4.5, serviceHours: '08:30-17:00', tags: ['快修'], lat: 31.55, lng: 120.35 },
];

const INITIAL_ACTIVITIES: Activity[] = [
    {
      id: 1,
      title: '2024 春季车主自驾游·探秘川西',
      date: '2024-04-20',
      location: '四川·成都出发',
      status: 'recruiting',
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800',
      spots: 50,
      joined: 32,
      tags: ['自驾游', '摄影', '亲子']
    },
    {
      id: 2,
      title: '车辆养护大讲堂·夏季用车专场',
      date: '2024-05-15',
      location: '线上直播',
      status: 'recruiting',
      imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800',
      spots: 500,
      joined: 120,
      tags: ['讲座', '保养', '互动抽奖']
    },
    {
      id: 3,
      title: '“依路有你” 车主家庭日·上海站',
      date: '2024-03-20',
      location: '上海·迪士尼',
      status: 'ended',
      imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800',
      spots: 30,
      joined: 30,
      tags: ['亲子', '聚会']
    },
    {
        id: 4,
        title: '全新聚星赛道体验营·北京站',
        date: '2024-05-01',
        location: '北京·金港赛车场',
        status: 'ongoing',
        imageUrl: 'https://images.unsplash.com/photo-1533107862459-7e9a4167a5f6?q=80&w=800',
        spots: 30,
        joined: 28,
        tags: ['试驾', '竞技']
    },
];

const INITIAL_VEHICLES: VehicleModel[] = [
  {
    id: 'oushen-bus',
    name: '依维柯·欧胜 客车',
    series: '欧胜',
    type: '客车',
    priceRange: '15.99万起',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb2be79a1c74?q=80&w=1200&auto=format&fit=crop',
    features: ['F1C 3.0T 发动机', '8AT 手自一体变速箱', 'ADAS 智能驾驶辅助'],
    specs: { power: '125kW', torque: '400N·m', seats: '5-9座' }
  },
  {
    id: 'juxing-mpv',
    name: '依维柯·聚星 MPV',
    series: '聚星',
    type: '客车',
    priceRange: '13.68万起',
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1200&auto=format&fit=crop',
    features: ['上汽π 2.0T 发动机', '9AT 变速箱', 'i-body 智能座舱'],
    specs: { power: '110kW', torque: '375N·m', seats: '5-9座' }
  },
  {
    id: 'oushen-cargo',
    name: '依维柯·欧胜 厢式车',
    series: '欧胜',
    type: '厢式车',
    priceRange: '14.59万起',
    imageUrl: 'https://images.unsplash.com/photo-1615828804362-e64e32080a2d?q=80&w=1200&auto=format&fit=crop',
    features: ['超大装载空间 (16.7m³)', '270° 后开门', '非承载式车身'],
    specs: { power: '107kW', torque: '350N·m', seats: '3座' }
  },
  {
    id: 'xindeyi-truck',
    name: '新得意 卡车',
    series: '新得意',
    type: '卡车',
    priceRange: '11.58万起',
    imageUrl: 'https://images.unsplash.com/photo-1586191582156-ed0b46e0dd90?q=80&w=1200&auto=format&fit=crop',
    features: ['SOFIM 经典动力', '加强型底盘', '低货台设计'],
    specs: { power: '90kW', torque: '285N·m', seats: '3座' }
  },
  {
    id: 'daily-chassis',
    name: 'New Daily 专用底盘',
    series: 'Daily',
    type: '卡车',
    priceRange: '30.00万起',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop',
    features: ['进口依维柯技术', 'Hi-Matic 8AT', '后空气悬挂'],
    specs: { power: '132kW', torque: '430N·m', seats: '3座' }
  }
];

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: '依维柯定制保温杯', points: 2000, imageUrl: 'https://images.unsplash.com/photo-1602143407151-011141950038?auto=format&fit=crop&q=80&w=300&h=300', tags: ['热销'], category: '品牌周边' },
  { id: 2, name: '全合成机油保养套餐', points: 15000, imageUrl: 'https://images.unsplash.com/photo-1616423664038-48b488f7823e?auto=format&fit=crop&q=80&w=300&h=300', tags: ['超值'], category: '维修保养' },
  { id: 3, name: '车载空气净化器', points: 5000, imageUrl: 'https://images.unsplash.com/photo-1585776245865-b92df54c6b25?auto=format&fit=crop&q=80&w=300&h=300', category: '数码家电' },
  { id: 4, name: '户外露营帐篷', points: 8000, imageUrl: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=300&h=300', category: '户外生活' },
  { id: 5, name: '高清行车记录仪', points: 6500, imageUrl: 'https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=300&h=300', category: '数码家电' },
  { id: 6, name: '定制雨伞', points: 1200, imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=300&h=300', category: '品牌周边' },
  { id: 7, name: '燃油添加剂 (6瓶装)', points: 1800, imageUrl: 'https://images.unsplash.com/photo-1626143542261-2479e00eb816?auto=format&fit=crop&q=80&w=300&h=300', category: '维修保养' },
  { id: 8, name: '人体工学舒适腰靠', points: 2500, imageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=300&h=300', category: '车品配件' },
];

const INITIAL_DB_CONFIG: DbConfig = {
    host: '127.0.0.1',
    port: '3306',
    username: 'root',
    database: 'iveco_owners_club',
    type: 'MySQL'
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [vehicles, setVehicles] = useState<VehicleModel[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [adminCredentials, setCredentials] = useState({ username: 'admin', password: 'admin' });
  const [dbConfig, setDbConfig] = useState<DbConfig>(INITIAL_DB_CONFIG);
  const [user, setUser] = useState<any>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isUsingApi, setIsUsingApi] = useState(false);

  // Initial Load Strategy: Try API -> Fail -> Use LocalStorage/Constants
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Try to fetch health check
        const health = await fetch(`${API_BASE}/health`).then(r => r.json()).catch(() => null);
        
        if (health && health.status === 'ok') {
            setIsUsingApi(true);
            console.log('Backend connected. Fetching data from API...');
            
            const safeFetch = async (url: string, fallback: any): Promise<any> => {
                try {
                    const res = await fetch(url);
                    if (!res.ok) {
                        console.warn(`Fetch failed for ${url}: ${res.status} ${res.statusText}`);
                        return fallback;
                    }
                    const data = await res.json();
                    if (!Array.isArray(data)) {
                         console.warn(`API returned non-array for ${url}:`, data);
                         return fallback;
                    }
                    return data;
                } catch (e) {
                    console.error(`Error fetching ${url}:`, e);
                    return fallback;
                }
            };

            const [newsData, vehiclesData, productsData, dealersData, activitiesData, bannersData] = await Promise.all([
                safeFetch(`${API_BASE}/news`, INITIAL_NEWS),
                safeFetch(`${API_BASE}/vehicles`, INITIAL_VEHICLES),
                safeFetch(`${API_BASE}/products`, INITIAL_PRODUCTS),
                safeFetch(`${API_BASE}/dealers`, INITIAL_DEALERS),
                safeFetch(`${API_BASE}/activities`, INITIAL_ACTIVITIES),
                safeFetch(`${API_BASE}/banners`, INITIAL_BANNERS)
            ]);

            setNews(newsData);
            setVehicles(vehiclesData);
            setProducts(productsData);
            setDealers(dealersData);
            setActivities(activitiesData);
            setBanners(bannersData);
        } else {
            throw new Error('API not available');
        }
      } catch (err) {
        console.warn('Backend API not reachable. Falling back to local data.', err);
        setIsUsingApi(false);
        loadFromLocalStorage();
      } finally {
        setIsLoading(false);
      }
    };

    const loadFromLocalStorage = () => {
        const storedNews = localStorage.getItem('iveco_news');
        const storedVehicles = localStorage.getItem('iveco_vehicles');
        const storedProducts = localStorage.getItem('iveco_products');
        const storedDealers = localStorage.getItem('iveco_dealers');
        const storedActivities = localStorage.getItem('iveco_activities');
        const storedBanners = localStorage.getItem('iveco_banners');
        const storedUser = localStorage.getItem('iveco_user');
        
        setNews(storedNews ? JSON.parse(storedNews) : INITIAL_NEWS);
        setVehicles(storedVehicles ? JSON.parse(storedVehicles) : INITIAL_VEHICLES);
        setProducts(storedProducts ? JSON.parse(storedProducts) : INITIAL_PRODUCTS);
        setDealers(storedDealers ? JSON.parse(storedDealers) : INITIAL_DEALERS);
        setActivities(storedActivities ? JSON.parse(storedActivities) : INITIAL_ACTIVITIES);
        setBanners(storedBanners ? JSON.parse(storedBanners) : INITIAL_BANNERS);
        if(storedUser) setUser(JSON.parse(storedUser));
    };

    fetchData();
  }, []);

  // Sync to local storage only if NOT using API (for seamless offline demo experience)
  useEffect(() => {
    if (!isLoading && !isUsingApi) {
      localStorage.setItem('iveco_news', JSON.stringify(news));
      localStorage.setItem('iveco_vehicles', JSON.stringify(vehicles));
      localStorage.setItem('iveco_products', JSON.stringify(products));
      localStorage.setItem('iveco_dealers', JSON.stringify(dealers));
      localStorage.setItem('iveco_activities', JSON.stringify(activities));
      localStorage.setItem('iveco_banners', JSON.stringify(banners));
    }
  }, [news, vehicles, products, dealers, activities, banners, isLoading, isUsingApi]);

  // --- AUTH ---
  const login = async (username, password) => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/login`, {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({ username, password })
          });
          if(!res.ok) throw new Error('Login failed');
          const userData = await res.json();
          setUser(userData);
          localStorage.setItem('iveco_user', JSON.stringify(userData));
          return userData;
      } else {
          // Mock login
          const mockUser = { username, role: 'user', points: 12580 }; // Added points for mock user
          setUser(mockUser);
          localStorage.setItem('iveco_user', JSON.stringify(mockUser));
          return mockUser;
      }
  }

  const register = async (username, password, email) => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/register`, {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({ username, password, email })
          });
          if(!res.ok) throw new Error('Registration failed');
          return await res.json();
      } else {
          return { username, email };
      }
  }

  const logout = () => {
      setUser(null);
      localStorage.removeItem('iveco_user');
  }

  const updateUserVehicle = async (userId: number, vehicleData: any) => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/user/${userId}/vehicles`, {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(vehicleData)
          });
          if (res.ok) {
              const vehicle = await res.json();
              // If current user is updated, update local state
              if (user && user.id === userId) {
                  const updatedUser = { ...user, vehicle };
                  setUser(updatedUser);
                  localStorage.setItem('iveco_user', JSON.stringify(updatedUser));
              }
          }
      } else {
          // Mock
          if (user && user.id === userId) {
              const updatedUser = { ...user, vehicle: { ...vehicleData, id: Date.now(), userId } };
              setUser(updatedUser);
              localStorage.setItem('iveco_user', JSON.stringify(updatedUser));
          }
      }
  }

  const getUsers = async () => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/admin/users`);
          return res.ok ? await res.json() : [];
      }
      return [];
  }

  const deleteUser = async (userId: number) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/admin/users/${userId}`, { method: 'DELETE' });
      }
  }

  const createOrder = async (orderData: any) => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/orders`, {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(orderData)
          });
          if (res.ok) {
              const { remainingPoints } = await res.json();
              if (user) {
                  const updatedUser = { ...user, points: remainingPoints };
                  setUser(updatedUser);
                  localStorage.setItem('iveco_user', JSON.stringify(updatedUser));
              }
          } else {
              throw new Error('Order failed');
          }
      }
  }

  const getUserOrders = async (userId: number) => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/orders/user/${userId}`);
          return res.ok ? await res.json() : [];
      }
      return [];
  }

  const getAllOrders = async () => {
      if(isUsingApi) {
          const res = await fetch(`${API_BASE}/orders`);
          return res.ok ? await res.json() : [];
      }
      return [];
  }

  const updateOrderStatus = async (id: number, status: string) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/orders/${id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({ status })
          });
      }
  }

  const updateUser = async (id: number, userData: any) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/admin/users/${id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(userData)
          });
      }
  }

  // --- ACTIONS (Hybrid: Call API if connected, else update local state) ---

  const addNews = async (item: Omit<NewsItem, 'id'>) => {
    if (isUsingApi) {
        const res = await fetch(`${API_BASE}/news`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(item)
        });
        const newItem = await res.json();
        setNews([newItem, ...news]);
    } else {
        const newItem = { ...item, id: Date.now() };
        setNews([newItem, ...news]);
    }
  };

  const updateNews = async (item: NewsItem) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/news/${item.id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(item)
          });
      }
      setNews(news.map(n => n.id === item.id ? item : n));
  }

  const deleteNews = async (id: number) => {
    if (isUsingApi) await fetch(`${API_BASE}/news/${id}`, { method: 'DELETE' });
    setNews(news.filter(n => n.id !== id));
  };

  const updateVehicle = async (updatedItem: VehicleModel) => {
    if (isUsingApi) {
        await fetch(`${API_BASE}/vehicles/${updatedItem.id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(updatedItem)
        });
    }
    setVehicles(vehicles.map(v => v.id === updatedItem.id ? updatedItem : v));
  };

  const addProduct = async (item: Omit<Product, 'id'>) => {
    if (isUsingApi) {
        const res = await fetch(`${API_BASE}/products`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(item)
        });
        const newItem = await res.json();
        setProducts([newItem, ...products]);
    } else {
        const newItem = { ...item, id: Date.now() };
        setProducts([newItem, ...products]);
    }
  };

  const updateProduct = async (item: Product) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/products/${item.id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(item)
          });
      }
      setProducts(products.map(p => p.id === item.id ? item : p));
  }

  const deleteProduct = async (id: number) => {
    if (isUsingApi) await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' });
    setProducts(products.filter(p => p.id !== id));
  };
  
  const addDealer = async (item: Omit<Dealer, 'id' | 'distance'>) => {
      // Mock distance for frontend, API handles it
      const distance = Math.floor(Math.random() * 20) + 1;
      if (isUsingApi) {
          const res = await fetch(`${API_BASE}/dealers`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({...item, distance})
        });
        const newItem = await res.json();
        setDealers([newItem, ...dealers]);
      } else {
          const newItem: Dealer = { ...item, id: Date.now(), distance };
          setDealers([newItem, ...dealers]);
      }
  };

  const updateDealer = async (updatedItem: Dealer) => {
      if (isUsingApi) {
         await fetch(`${API_BASE}/dealers/${updatedItem.id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(updatedItem)
        });
      }
      setDealers(dealers.map(d => d.id === updatedItem.id ? updatedItem : d));
  };

  const deleteDealer = async (id: number) => {
      if (isUsingApi) await fetch(`${API_BASE}/dealers/${id}`, { method: 'DELETE' });
      setDealers(dealers.filter(d => d.id !== id));
  };

  const addActivity = async (item: Omit<Activity, 'id' | 'spots' | 'joined'>) => {
    if (isUsingApi) {
        const res = await fetch(`${API_BASE}/activities`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(item)
        });
        const newItem = await res.json();
        setActivities([...activities, newItem]);
    } else {
        const newItem: Activity = { ...item, id: Date.now(), spots: 50, joined: 0 };
        setActivities([...activities, newItem]);
    }
  };

  const updateActivity = async (item: Activity) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/activities/${item.id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(item)
          });
      }
      setActivities(activities.map(a => a.id === item.id ? item : a));
  }

  const deleteActivity = async (id: number) => {
    if (isUsingApi) await fetch(`${API_BASE}/activities/${id}`, { method: 'DELETE' });
    setActivities(activities.filter(a => a.id !== id));
  };

  const addBanner = async (item: Omit<Banner, 'id'>) => {
    if (isUsingApi) {
        const res = await fetch(`${API_BASE}/banners`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(item)
        });
        const newItem = await res.json();
        setBanners([...banners, newItem]);
    } else {
        const newItem = { ...item, id: Date.now() };
        setBanners([...banners, newItem]);
    }
  };

  const updateBanner = async (item: Banner) => {
      if(isUsingApi) {
          await fetch(`${API_BASE}/banners/${item.id}`, {
              method: 'PUT',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify(item)
          });
      }
      setBanners(banners.map(b => b.id === item.id ? item : b));
  }

  const deleteBanner = async (id: number) => {
    if (isUsingApi) await fetch(`${API_BASE}/banners/${id}`, { method: 'DELETE' });
    setBanners(banners.filter(b => b.id !== id));
  };

  const updateAdminCredentials = (username: string, password: string) => {
      setCredentials({ username, password });
      if(!isUsingApi) localStorage.setItem('iveco_admin_creds', JSON.stringify({ username, password }));
  };

  const updateDbConfig = (config: DbConfig) => {
      setDbConfig(config);
      if(!isUsingApi) localStorage.setItem('iveco_db_config', JSON.stringify(config));
  }

  const resetData = () => {
    if(window.confirm('确定要重置所有数据到初始状态吗？(仅限本地模式有效)')) {
        if (!isUsingApi) {
            localStorage.clear();
            setTimeout(() => window.location.reload(), 500);
        } else {
            alert('当前为生产API模式，请联系管理员直接操作数据库。');
        }
    }
  };

  return (
    <DataContext.Provider value={{
      news, vehicles, products, dealers, activities, banners, adminCredentials, dbConfig,
      isLoading, isUsingApi, user,
      addNews, updateNews, deleteNews, updateVehicle, addProduct, updateProduct, deleteProduct, addDealer, updateDealer, deleteDealer, addActivity, updateActivity, deleteActivity, addBanner, updateBanner, deleteBanner, updateAdminCredentials, updateDbConfig, resetData, login, register, logout,
      updateUserVehicle, deleteUser, getUsers, createOrder, getUserOrders, getAllOrders, updateOrderStatus, updateUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};