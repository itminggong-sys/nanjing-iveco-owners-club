
import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, Star, MapPin, ChevronLeft, ChevronRight, Phone, Clock, ShoppingBag, ArrowUp, QrCode, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const { news, dealers, activities, products, banners, user } = useData();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [dealerSearch, setDealerSearch] = useState('');
  const [newsTab, setNewsTab] = useState<'全部' | '新闻' | '活动' | '公告'>('全部');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navigate = useNavigate();

  // Banner Carousel Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const handlePrevBanner = () => {
      setCurrentBannerIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };
  const handleNextBanner = () => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
  };

  // Back to top Logic
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredNews = newsTab === '全部' ? news : news.filter(n => n.category === newsTab);
  const displayActivities = activities.slice(0, 3);
  const displayProducts = products.slice(0, 4);
  const recommendedDealers = dealers.slice(0, 2); // Show 2 recommendations

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* 1. Carousel Banner (轮播banner位) */}
      <section className="relative h-[400px] md:h-[600px] bg-gray-900 overflow-hidden group">
        {banners.map((banner, index) => (
            <div 
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentBannerIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
                <img 
                    src={banner.imageUrl} 
                    alt={banner.title} 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-10 left-0 right-0 text-center z-20 px-4">
                     <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-md">{banner.title}</h2>
                     <button 
                        onClick={() => navigate(banner.linkUrl)}
                        className="bg-iveco-primary hover:bg-iveco-secondary text-white px-8 py-3 rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg"
                     >
                        查看详情
                     </button>
                </div>
            </div>
        ))}
        
        <button onClick={handlePrevBanner} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100">
            <ChevronLeft size={24} />
        </button>
        <button onClick={handleNextBanner} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100">
            <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {banners.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentBannerIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentBannerIndex ? 'bg-white w-8' : 'bg-white/50 hover:bg-white'}`}
                />
            ))}
        </div>
      </section>

      {/* 2. Dealer Search & Recommendation (查找经销商/服务商) - Adjusted margin to avoid overlapping */}
      <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 md:p-10">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {/* Search Box */}
                    <div className="w-full md:w-1/3">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <MapPin className="text-iveco-primary" /> 查找经销商
                        </h3>
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <div className="mb-4">
                                <label className="text-sm font-medium text-gray-700 mb-1 block">所在城市</label>
                                <select className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iveco-primary outline-none">
                                    <option>南京市</option>
                                    <option>苏州市</option>
                                    <option>无锡市</option>
                                    <option>上海市</option>
                                </select>
                            </div>
                            <div className="mb-6">
                                <label className="text-sm font-medium text-gray-700 mb-1 block">关键词搜索</label>
                                <input 
                                    type="text" 
                                    placeholder="输入经销商名称..." 
                                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iveco-primary outline-none"
                                    value={dealerSearch}
                                    onChange={(e) => setDealerSearch(e.target.value)}
                                />
                            </div>
                            <button 
                                onClick={() => navigate('/dealers')}
                                className="w-full bg-iveco-primary text-white py-3 rounded-lg font-bold hover:bg-iveco-secondary transition-colors"
                            >
                                立即查询
                            </button>
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-gray-100 md:pl-8 pt-8 md:pt-0">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="font-bold text-gray-900">推荐服务商</h3>
                             <Link to="/dealers" className="text-sm text-gray-500 hover:text-iveco-primary flex items-center gap-1">更多 <ArrowRight size={14}/></Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {recommendedDealers.map(dealer => (
                                <div key={dealer.id} className="p-4 rounded-lg border border-gray-200 hover:border-iveco-primary transition-colors group cursor-pointer" onClick={() => navigate('/dealers')}>
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="font-bold text-gray-800 text-sm line-clamp-1">{dealer.name}</div>
                                        <div className="bg-yellow-100 text-yellow-800 text-xs px-1.5 py-0.5 rounded font-bold">{dealer.rating}★</div>
                                    </div>
                                    <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                                        <MapPin size={12}/> {dealer.address}
                                    </div>
                                    <div className="text-xs text-gray-500 flex items-center gap-1">
                                        <Clock size={12}/> {dealer.serviceHours}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
          </div>
      </section>

      {/* 3. Activity Zone (活动专区) */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
              <div>
                  <h2 className="text-3xl font-bold text-gray-900">活动专区</h2>
                  <p className="text-gray-500 mt-2">精彩车友会，期待您的参与</p>
              </div>
              <Link to="/activities" className="text-iveco-primary font-medium flex items-center gap-1 hover:underline">
                  查看全部 <ArrowRight size={16} />
              </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayActivities.map(act => (
                  <div key={act.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all group border border-gray-100">
                      <div className="h-48 relative overflow-hidden">
                          <img src={act.imageUrl} alt={act.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className={`absolute top-4 left-4 px-2 py-1 text-xs font-bold rounded shadow-sm text-white ${act.status === 'recruiting' ? 'bg-green-600' : act.status === 'ongoing' ? 'bg-blue-600' : 'bg-gray-500'}`}>
                              {act.status === 'recruiting' ? '报名中' : act.status === 'ongoing' ? '进行中' : '已结束'}
                          </div>
                      </div>
                      <div className="p-5">
                          <div className="text-xs text-gray-500 mb-2">{act.date} | {act.location}</div>
                          <h3 className="font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-iveco-primary transition-colors">{act.title}</h3>
                          <div className="flex flex-wrap gap-1 mt-3">
                              {(act.tags || []).map(t => <span key={t} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">{t}</span>)}
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </section>

      {/* 4. News & Info (资讯) */}
      <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-1">
                      <div className="flex justify-between items-center mb-6">
                          <h2 className="text-3xl font-bold text-gray-900">资讯中心</h2>
                          <div className="flex bg-white rounded-lg p-1 shadow-sm">
                              {['全部', '新闻', '活动', '公告'].map(tab => (
                                  <button 
                                    key={tab}
                                    onClick={() => setNewsTab(tab as any)}
                                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${newsTab === tab ? 'bg-iveco-primary text-white' : 'text-gray-500 hover:text-gray-900'}`}
                                  >
                                      {tab}
                                  </button>
                              ))}
                          </div>
                      </div>
                      
                      <div className="space-y-4">
                          {filteredNews.slice(0, 5).map(item => (
                              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex gap-4 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate('/news')}>
                                  <div className="w-32 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                  </div>
                                  <div className="flex-1 flex flex-col justify-between">
                                      <div>
                                          <div className="flex justify-between items-start">
                                              <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-iveco-primary transition-colors">{item.title}</h3>
                                          </div>
                                          <p className="text-sm text-gray-500 line-clamp-1 mt-1">{item.summary}</p>
                                      </div>
                                      <div className="flex justify-between items-center text-xs text-gray-400 mt-2">
                                          <span>{item.date}</span>
                                          <span className="text-iveco-primary opacity-0 group-hover:opacity-100 transition-opacity">了解更多 &rarr;</span>
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>

                  {/* 5. Owner Services Entrance (车主服务) */}
                  <div className="w-full md:w-1/3">
                      <h2 className="text-3xl font-bold text-gray-900 mb-6">车主服务</h2>
                      <div className="bg-gradient-to-br from-iveco-secondary to-iveco-primary rounded-2xl p-8 text-white h-[480px] relative overflow-hidden shadow-xl flex flex-col justify-between">
                           {user ? (
                               <>
                                   <div className="relative z-10">
                                       <h3 className="text-2xl font-bold mb-2">温馨 360™</h3>
                                       <p className="text-blue-200 mb-6">全方位的售后服务承诺</p>
                                       <ul className="space-y-4 text-sm">
                                           <li className="flex items-center gap-3"><Star className="text-yellow-400" size={18}/> 24小时风雨无阻</li>
                                           <li className="flex items-center gap-3"><Star className="text-yellow-400" size={18}/> 纯正原厂配件保障</li>
                                           <li className="flex items-center gap-3"><Star className="text-yellow-400" size={18}/> 专业技师精诚服务</li>
                                           <li className="flex items-center gap-3"><Star className="text-yellow-400" size={18}/> 透明修车 明白消费</li>
                                       </ul>
                                   </div>
                                   
                                   <div className="relative z-10 space-y-3">
                                       <Link to="/services" className="block w-full bg-white text-iveco-primary text-center py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                                           进入车主服务平台
                                       </Link>
                                       <a href="http://www.naveco.com.cn/service_promise.php" target="_blank" rel="noreferrer" className="block w-full border border-white/30 hover:bg-white/10 text-white text-center py-3 rounded-lg text-sm transition-colors">
                                           查看服务承诺详情
                                       </a>
                                   </div>
                               </>
                           ) : (
                               <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
                                   <Lock size={48} className="text-blue-200 mb-4" />
                                   <h3 className="text-xl font-bold mb-2">会员专属服务</h3>
                                   <p className="text-blue-100 mb-6 text-sm px-4">登录后即可查看“温馨360”全方位售后服务承诺及更多车主权益。</p>
                                   <Link to="/login" className="bg-white text-iveco-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
                                       立即登录
                                   </Link>
                               </div>
                           )}

                           {/* Decorative BG */}
                           <div className="absolute -bottom-10 -right-10 text-white/10 rotate-12">
                               <Star size={200} />
                           </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* 6. Points Mall (积分商城) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">积分商城</h2>
              <Link to="/mall" className="text-iveco-primary font-medium flex items-center gap-1 hover:underline">
                  兑换更多好礼 <ArrowRight size={16} />
              </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {displayProducts.map(product => (
                  <div key={product.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all group">
                      <div className="aspect-square bg-gray-50 overflow-hidden p-4">
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4">
                          <h3 className="font-bold text-gray-900 line-clamp-1 mb-2">{product.name}</h3>
                          <div className="flex items-center justify-between">
                              <span className="text-iveco-accent font-bold">{product.points} <span className="text-xs font-normal text-gray-500">积分</span></span>
                              <button className="bg-gray-100 p-1.5 rounded-full hover:bg-iveco-primary hover:text-white transition-colors">
                                  <ShoppingBag size={16} />
                              </button>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </section>

      {/* 7. Back To Top & Floating QR (返回顶部) */}
      {showBackToTop && (
          <div className="fixed bottom-10 right-10 z-40 flex flex-col items-end gap-4 animate-fade-in">
              <div className="group relative">
                  <div className="bg-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-gray-50 text-gray-600">
                      <QrCode size={24} />
                  </div>
                  <div className="absolute right-full bottom-0 mr-4 bg-white p-3 rounded-xl shadow-xl hidden group-hover:block min-w-[120px] text-center border border-gray-100">
                      <img src="https://picsum.photos/seed/appqr/100/100" alt="APP Download" className="w-24 h-24 mb-2 mx-auto" />
                      <span className="text-xs font-bold text-gray-700">扫码下载车主APP</span>
                  </div>
              </div>
              
              <button 
                onClick={scrollToTop}
                className="bg-iveco-primary text-white p-3 rounded-full shadow-lg hover:bg-iveco-secondary transition-all transform hover:-translate-y-1"
              >
                  <ArrowUp size={24} />
              </button>
          </div>
      )}

    </div>
  );
};

export default Home;
