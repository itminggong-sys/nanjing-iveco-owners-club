import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Calendar, MapPin, Users, CheckCircle, Clock, X, Image as ImageIcon } from 'lucide-react';
import { Activity } from '../types';

const Activities: React.FC = () => {
  const { activities } = useData();
  const [filter, setFilter] = useState<'all' | 'recruiting' | 'ongoing' | 'ended'>('all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const filtered = filter === 'all' ? activities : activities.filter(a => a.status === filter);

  const getStatusBadge = (status: Activity['status']) => {
      switch(status) {
          case 'recruiting': 
            return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle size={12}/> 报名中</span>;
          case 'ongoing':
            return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><Clock size={12}/> 进行中</span>;
          case 'ended':
            return <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">已结束</span>;
      }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-4">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">活动专区</h1>
                <p className="text-gray-500">参与精彩活动，结识志同道合的车友</p>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
                {([
                    {id: 'all', label: '全部'},
                    {id: 'recruiting', label: '报名中'},
                    {id: 'ongoing', label: '进行中'},
                    {id: 'ended', label: '往期回顾'}
                ] as const).map(f => (
                    <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            filter === f.id 
                            ? 'bg-iveco-primary text-white shadow-md' 
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>
        </div>

        {/* List */}
        <div className="space-y-6">
            {filtered.map(act => (
                <div key={act.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row h-auto md:h-64 group cursor-pointer" onClick={() => setSelectedActivity(act)}>
                    <div className="md:w-2/5 relative overflow-hidden">
                        <img src={act.imageUrl} alt={act.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-4 left-4">
                            {getStatusBadge(act.status)}
                        </div>
                    </div>
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                        <div>
                            <div className="flex gap-2 mb-3">
                                {act.tags.map(tag => (
                                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">#{tag}</span>
                                ))}
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-iveco-primary transition-colors">{act.title}</h2>
                            <div className="space-y-2 text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Calendar size={18} className="text-iveco-primary" />
                                    <span>{act.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin size={18} className="text-iveco-primary" />
                                    <span>{act.location}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                            <div className="flex items-center gap-2">
                                <Users size={18} className="text-gray-400" />
                                <span className="text-gray-600">
                                    <span className="font-bold text-iveco-primary">{act.joined}</span>
                                    <span className="text-xs text-gray-400 mx-1">/</span>
                                    <span className="text-gray-400">{act.spots} 人已报名</span>
                                </span>
                            </div>
                            <span className="text-iveco-primary font-bold text-sm">查看详情 &rarr;</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="relative h-64 md:h-80">
                      <img src={selectedActivity.imageUrl} className="w-full h-full object-cover" />
                      <button onClick={() => setSelectedActivity(null)} className="absolute top-4 right-4 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition-colors"><X size={20} /></button>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 md:p-8">
                          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{selectedActivity.title}</h2>
                          <div className="flex gap-4 text-white/90 text-sm">
                              <span className="flex items-center gap-1"><Calendar size={14}/> {selectedActivity.date}</span>
                              <span className="flex items-center gap-1"><MapPin size={14}/> {selectedActivity.location}</span>
                          </div>
                      </div>
                  </div>
                  
                  <div className="p-6 md:p-8">
                      <div className="prose max-w-none text-gray-600 mb-8">
                          <p>
                            这里是活动详情的描述区域。{selectedActivity.title} 将带给您前所未有的体验。
                            我们准备了丰富的内容，包括车辆展示、互动游戏、专家讲座等。
                            欢迎各位车主踊跃报名参加！
                          </p>
                          <p className="mt-4">
                             (此处模拟后台富文本内容，支持图文混排)
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                              {[1,2,3,4].map(i => (
                                  <div key={i} className="aspect-video bg-gray-200 rounded overflow-hidden">
                                      <img src={`https://picsum.photos/seed/${selectedActivity.id}${i}/400/300`} className="w-full h-full object-cover" />
                                  </div>
                              ))}
                          </div>
                      </div>

                      <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                          <div className="flex gap-2 text-sm text-gray-500">
                              <span>已报名: {selectedActivity.joined}</span>
                              <span>|</span>
                              <span>剩余名额: {selectedActivity.spots - selectedActivity.joined}</span>
                          </div>
                          {selectedActivity.status === 'recruiting' ? (
                                <button className="w-full md:w-auto bg-iveco-accent text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-red-100 hover:bg-red-700 transition-colors">
                                    立即报名
                                </button>
                          ) : (
                                <button disabled className="w-full md:w-auto bg-gray-100 text-gray-400 px-8 py-3 rounded-lg font-bold cursor-not-allowed">
                                    {selectedActivity.status === 'ongoing' ? '活动进行中' : '报名已结束'}
                                </button>
                          )}
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Activities;