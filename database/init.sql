-- Drop tables if they exist to ensure a clean slate
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS user_vehicles; 
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS banners;
DROP TABLE IF EXISTS activities;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS vehicles;
DROP TABLE IF EXISTS dealers;
DROP TABLE IF EXISTS news;

-- 1. News Table
CREATE TABLE news (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    summary TEXT,
    category VARCHAR(50),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Dealers Table
CREATE TABLE dealers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100),
    distance DOUBLE PRECISION,
    phone VARCHAR(50),
    rating NUMERIC(3, 1),
    service_hours VARCHAR(100),
    tags TEXT[], 
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Vehicles Table
CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price_range VARCHAR(100),
    image_url TEXT,
    series VARCHAR(100),
    type VARCHAR(100),
    specs_power VARCHAR(100),
    specs_torque VARCHAR(100),
    specs_seats VARCHAR(100),
    features TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Products Table (Mall)
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    points INTEGER NOT NULL,
    category VARCHAR(100),
    image_url TEXT,
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Activities Table
CREATE TABLE activities (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date VARCHAR(100),
    location VARCHAR(255),
    status VARCHAR(50),
    image_url TEXT,
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Banners Table
CREATE TABLE banners (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    image_url TEXT NOT NULL,
    link_url VARCHAR(255),
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, 
    email VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',
    points INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. User Vehicles Table
CREATE TABLE user_vehicles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    plate_number VARCHAR(20),
    model_name VARCHAR(100),
    mileage INTEGER DEFAULT 0,
    purchase_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Orders Table (Updated with address)
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    product_name VARCHAR(255),
    product_image VARCHAR(255),
    total_points INTEGER NOT NULL,
    address TEXT, -- New: Shipping Address
    status VARCHAR(50) DEFAULT 'pending', -- pending, completed, cancelled
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --- DEMO DATA ---

-- News
INSERT INTO news (title, date, summary, category, image_url) VALUES
('南京依维柯全新服务品牌发布，打造"温馨360"客户体验', '2023-10-24', '为了更好地服务广大车主，南京依维柯正式发布全新服务品牌"温馨360"，承诺提供全天候、全方位的贴心服务。', '新闻', 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800'),
('依维柯欧胜2024款焕新上市，智能科技全面升级', '2023-11-05', '备受期待的2024款依维柯欧胜今日正式上市，新车在动力、智能配置及舒适性方面进行了多达28项升级。', '新闻', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800'),
('车主俱乐部"金秋自驾游"活动圆满落幕', '2023-11-15', '上周末，南京依维柯车主俱乐部组织的"金秋自驾游"活动在皖南川藏线圆满结束，50余位车主共赏秋色。', '活动', 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800'),
('2024年度“最美卡友”评选活动正式启动', '2024-03-01', '寻找路上的感动，分享你的运输故事，赢取万元大奖。', '活动', 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800'),
('关于开展春季车辆免费检测服务的通知', '2024-03-10', '为保障您的出行安全，即日起至4月30日，全国服务站提供18项免费检测。', '公告', 'https://images.unsplash.com/photo-1487754180477-ea77bbfffbc5?q=80&w=800');

-- Dealers
INSERT INTO dealers (name, address, city, distance, phone, rating, service_hours, tags, lat, lng) VALUES
('南京依维柯官方4S店 (玄武店)', '南京市玄武区玄武大道699号', '南京', 2.5, '025-85432100', 4.9, '08:30-17:30', ARRAY['官方认证', '24H救援', '免费洗车'], 32.085, 118.825),
('江苏苏舜依维柯专营店', '南京市秦淮区大明路188号', '南京', 5.8, '025-52608888', 4.8, '09:00-18:00', ARRAY['维修中心', '配件专营'], 32.012, 118.798),
('南京致远依维柯特约维修站', '南京市栖霞区栖霞大道10号', '南京', 8.2, '025-85556666', 4.7, '08:00-20:00', ARRAY['快速保养', '钣金喷漆'], 32.125, 118.880);

-- Vehicles
INSERT INTO vehicles (name, price_range, image_url, series, type, specs_power, specs_torque, specs_seats, features) VALUES
('依维柯·欧胜', '13.99-22.59万', 'https://images.unsplash.com/photo-1566008885218-40bdb648872e?q=80&w=1200&auto=format&fit=crop', '欧胜系列', '多功能客车', '125kW', '400N·m', '5-9座', ARRAY['F1C发动机', '8AT变速箱', '空气悬架']),
('依维柯·聚星', '12.88-18.88万', 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop', '聚星系列', '宽体轻客', '110kW', '375N·m', '2-9座', ARRAY['流光车身', 'L2辅助驾驶', '大屏中控']),
('依维柯·新得意', '11.29-16.59万', 'https://images.unsplash.com/photo-1609520505218-7421da4c3729?q=80&w=1200&auto=format&fit=crop', '新得意系列', '物流运输', '90kW', '285N·m', '3-17座', ARRAY['非承载车身', '超大空间', '经济耐用']);

-- Products
INSERT INTO products (name, points, category, image_url, tags) VALUES
('依维柯原厂机油 (4L)', 2500, '维修保养', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=300', ARRAY['正品保障']),
('户外折叠露营椅', 1800, '户外生活', 'https://images.unsplash.com/photo-1595246140625-573b715d1128?auto=format&fit=crop&q=80&w=300', ARRAY['车主专享']),
('车载多功能吸尘器', 3200, '车品配件', 'https://images.unsplash.com/photo-1558317374-a35186516d54?auto=format&fit=crop&q=80&w=300', ARRAY['热销']),
('依维柯定制保温杯', 1200, '品牌周边', 'https://images.unsplash.com/photo-1516961642265-531546e84af2?auto=format&fit=crop&q=80&w=300', ARRAY['限量']),
('全合成机油保养套餐', 15000, '维修保养', 'https://images.unsplash.com/photo-1616423664038-48b488f7823e?auto=format&fit=crop&q=80&w=300', ARRAY['超值']),
('车载空气净化器', 5000, '数码家电', 'https://images.unsplash.com/photo-1585776245865-b92df54c6b25?auto=format&fit=crop&q=80&w=300', ARRAY[]::TEXT[]),
('户外露营帐篷', 8000, '户外生活', 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=300', ARRAY[]::TEXT[]),
('高清行车记录仪', 6500, '数码家电', 'https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=300', ARRAY[]::TEXT[]),
('依维柯车模 (1:18)', 4500, '品牌周边', 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=300', ARRAY['收藏']),
('车载冰箱 (15L)', 12000, '数码家电', 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=300', ARRAY['冷暖两用']),
('多功能工具箱', 2800, '车品配件', 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=300', ARRAY['应急必备']),
('蓝牙音箱', 3500, '数码家电', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=300', ARRAY[]::TEXT[]);

-- Activities
INSERT INTO activities (title, date, location, status, image_url, tags) VALUES
('2024新年车主答谢晚宴', '2024.01.15', '南京金陵饭店', '报名中', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', ARRAY['车主福利', '聚会']),
('冬季车辆免费检测周', '2023.12.20-30', '全市各授权服务站', '进行中', 'https://images.unsplash.com/photo-1487754180477-ea77bbfffbc5?auto=format&fit=crop&q=80&w=800', ARRAY['免费服务', '安全出行']),
('长三角房车露营嘉年华', '2023.11.10', '苏州太湖房车营地', '已结束', 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800', ARRAY['亲子', '自驾游']),
('“依”路同行——依维柯摄影大赛', '2024.04.01-05.01', '线上征集', '报名中', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800', ARRAY['摄影', '有奖']),
('新能源车主技术沙龙', '2024.04.15', '上海研发中心', '报名中', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800', ARRAY['技术交流', '参观']),
('关爱留守儿童公益行', '2024.05.20', '云南·大理', '筹备中', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800', ARRAY['公益', '爱心']);

-- Banners
INSERT INTO banners (title, image_url, link_url, display_order) VALUES
('全新依维柯聚星上市', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1920', '/vehicles', 1),
('冬季服务月开启', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920', '/services', 2),
('积分商城好礼上新', 'https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1920', '/mall', 3),
('加入车主俱乐部，享专属权益', 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1920', '/register', 4);

-- Demo User (with vehicle)
INSERT INTO users (username, password, email, points) VALUES ('user', '123456', 'user@example.com', 12580);
INSERT INTO user_vehicles (user_id, plate_number, model_name, mileage, purchase_date) 
VALUES ((SELECT id FROM users WHERE username='user'), '苏A·88888', '南京依维柯 欧胜 2023款 超瑞', 45280, '2023-08-15');
