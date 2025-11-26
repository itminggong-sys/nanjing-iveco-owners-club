import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Calendar, Search, ArrowRight, X, Share2, Tag } from 'lucide-react';
import { NewsItem } from '../types';

const News: React.FC = () => {
  const { news } = useData();
  const [filter, setFilter] = useState<'全部' | '新闻' | '活动' | '公告'>('全部');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const categories = ['全部', '新闻', '活动', '公告'];

  // Filter logic
  const filteredNews = news.filter(item => {
    const matchesCategory = filter === '全部' || item.category === filter;
    const matchesSearch = item.title.includes(searchTerm) || item.summary.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-bold mb-4">资讯中心</h1>
          <p className="text-slate-300 text-lg">掌握依维柯最新动态，了解行业前沿资讯</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex bg-gray-100 p-1 rounded-lg">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat as any)}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                            filter === cat 
                            ? 'bg-white text-iveco-primary shadow-sm' 
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            
            <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="搜索资讯标题或内容..." 
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-iveco-primary"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredNews.length > 0 ? (
                filteredNews.map(item => (
                    <div 
                        key={item.id} 
                        onClick={() => setSelectedNews(item)}
                        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-gray-100 flex flex-col h-full"
                    >
                        <div className="h-48 overflow-hidden relative">
                            <img 
                                src={item.imageUrl} 
                                alt={item.title} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            />
                            <div className="absolute top-4 left-4">
                                <span className={`text-xs font-bold px-3 py-1 rounded shadow text-white
                                    ${item.category === '新闻' ? 'bg-blue-600' : item.category === '活动' ? 'bg-green-600' : 'bg-orange-500'}
                                `}>
                                    {item.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                                <Calendar size={14} />
                                <span>{item.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-iveco-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm line-clamp-3 mb-4 flex-grow">
                                {item.summary}
                            </p>
                            <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-sm font-medium text-iveco-primary">
                                <span>阅读全文</span>
                                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="col-span-full text-center py-20 text-gray-400">
                    <p>暂无相关资讯</p>
                </div>
            )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                  <div className="relative h-64 flex-shrink-0">
                      <img src={selectedNews.imageUrl} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <button 
                        onClick={() => setSelectedNews(null)}
                        className="absolute top-4 right-4 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors backdrop-blur-sm"
                      >
                          <X size={20} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                          <div className="flex gap-3 mb-3">
                              <span className="bg-iveco-primary px-2 py-1 rounded text-xs font-bold">{selectedNews.category}</span>
                              <span className="flex items-center gap-1 text-sm opacity-90"><Calendar size={14}/> {selectedNews.date}</span>
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold leading-tight">{selectedNews.title}</h2>
                      </div>
                  </div>
                  
                  <div className="p-8">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-6">
                           <div className="flex items-center gap-4">
                               <img src="https://picsum.photos/seed/ivecologo/50/50" className="w-10 h-10 rounded-full" />
                               <div>
                                   <div className="font-bold text-gray-900">南京依维柯官方</div>
                                   <div className="text-xs text-gray-500">发布于 {selectedNews.date}</div>
                               </div>
                           </div>
                           <button className="flex items-center gap-2 text-gray-500 hover:text-iveco-primary transition-colors text-sm">
                               <Share2 size={16} /> 分享
                           </button>
                      </div>

                      <div className="prose max-w-none text-gray-700 leading-relaxed">
                          <p className="font-medium text-lg text-gray-900 mb-6">{selectedNews.summary}</p>
                          <p>
                              （以下为模拟的详细内容）
                              <br/><br/>
                              近日，{selectedNews.title} 在行业内引起了广泛关注。作为商用车领域的领军企业，南京依维柯始终致力于为用户提供高品质、高效率的运输解决方案。
                              <br/><br/>
                              本次{selectedNews.category === '活动' ? '活动' : '新闻'}的核心亮点在于其创新性和对用户需求的深刻洞察。通过一系列的技术升级和服务优化，我们进一步巩固了在市场中的领先地位。
                              <br/><br/>
                              未来，我们将继续秉持“以用户为中心”的理念，不断推出更多优质产品和服务，回馈广大车主的信任与支持。
                          </p>
                          <div className="my-8 bg-gray-50 p-4 border-l-4 border-iveco-primary text-gray-600 italic">
                              “依维柯，天天向上。” —— 致力于成为您最值得信赖的合作伙伴。
                          </div>
                          <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop" className="rounded-xl w-full my-4" />
                          <p>
                              感谢您的关注，更多详情请咨询当地经销商或拨打官方服务热线 400-888-9999。
                          </p>
                      </div>
                      
                      <div className="mt-8 pt-8 border-t border-gray-100 flex gap-2">
                           <span className="text-gray-400 text-sm flex items-center gap-1"><Tag size={14}/> 标签:</span>
                           {['依维柯', '商用车', selectedNews.category].map(tag => (
                               <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded hover:bg-gray-200 cursor-pointer">{tag}</span>
                           ))}
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default News;