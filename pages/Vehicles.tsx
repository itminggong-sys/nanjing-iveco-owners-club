import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { ChevronRight, Fuel, Gauge, Users, Check, X, ShieldCheck } from 'lucide-react';
import { VehicleModel } from '../types';

const Vehicles: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'passenger' | 'cargo' | 'truck'>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleModel | null>(null);
  const { vehicles } = useData();

  const filteredVehicles = activeTab === 'all' 
    ? vehicles 
    : vehicles.filter(v => 
        (activeTab === 'passenger' && v.type === '客车') ||
        (activeTab === 'cargo' && v.type === '厢式车') ||
        (activeTab === 'truck' && v.type === '卡车')
    );

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1920&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="background"/>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">车型展示中心</h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg">
                传承百年经典，创新引领未来。
                <br/>
                探索南京依维柯全系家族，为您匹配最佳的运输与出行解决方案。
            </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur shadow-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-center md:space-x-12 space-x-4">
                  {[
                      { id: 'all', label: '全部车型' },
                      { id: 'passenger', label: '轻型客车' },
                      { id: 'cargo', label: '厢式运输车' },
                      { id: 'truck', label: '卡车/底盘' },
                  ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`py-5 border-b-[3px] text-sm md:text-base font-bold tracking-wide transition-all ${
                            activeTab === tab.id 
                            ? 'border-iveco-primary text-iveco-primary' 
                            : 'border-transparent text-gray-500 hover:text-gray-800'
                        }`}
                      >
                          {tab.label}
                      </button>
                  ))}
              </div>
          </div>
      </div>

      {/* List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map(vehicle => (
                <div key={vehicle.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col">
                    {/* Image Area */}
                    <div className="relative h-64 overflow-hidden bg-gray-200">
                        <img 
                            src={vehicle.imageUrl} 
                            alt={vehicle.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-gray-900 shadow-sm uppercase tracking-wider">
                            {vehicle.series}
                        </div>
                        <div className="absolute bottom-4 left-4 text-white">
                             <div className="text-xs opacity-80 mb-1">{vehicle.type}</div>
                             <h3 className="text-xl font-bold">{vehicle.name}</h3>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-baseline gap-1 mb-6">
                             <span className="text-sm text-gray-500">厂商指导价</span>
                             <span className="text-2xl font-bold text-iveco-accent">{vehicle.priceRange}</span>
                        </div>
                        
                        {/* Specs Grid */}
                        <div className="grid grid-cols-3 gap-2 mb-6 bg-gray-50 rounded-lg p-3">
                            <div className="text-center">
                                <Fuel size={16} className="mx-auto text-iveco-primary mb-1" />
                                <div className="text-xs font-bold text-gray-800">{vehicle.specs.power}</div>
                                <div className="text-[10px] text-gray-500">最大功率</div>
                            </div>
                            <div className="text-center border-l border-gray-200">
                                <Gauge size={16} className="mx-auto text-iveco-primary mb-1" />
                                <div className="text-xs font-bold text-gray-800">{vehicle.specs.torque}</div>
                                <div className="text-[10px] text-gray-500">峰值扭矩</div>
                            </div>
                            <div className="text-center border-l border-gray-200">
                                <Users size={16} className="mx-auto text-iveco-primary mb-1" />
                                <div className="text-xs font-bold text-gray-800">{vehicle.specs.seats}</div>
                                <div className="text-[10px] text-gray-500">座位数</div>
                            </div>
                        </div>

                        {/* Features List */}
                        <div className="space-y-2 mb-6 flex-grow">
                            {vehicle.features.slice(0, 3).map(feature => (
                                <div key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                                    <Check size={14} className="text-green-500 flex-shrink-0" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button 
                            onClick={() => setSelectedVehicle(vehicle)}
                            className="w-full mt-auto bg-white border border-gray-900 text-gray-900 py-3 rounded-lg font-bold hover:bg-iveco-primary hover:text-white hover:border-iveco-primary transition-all flex items-center justify-center gap-2 group-hover:bg-iveco-primary group-hover:text-white group-hover:border-iveco-primary"
                        >
                            配置详情 <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            ))}
          </div>
          
          {filteredVehicles.length === 0 && (
              <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                  <p className="text-gray-400">该分类下暂无车型数据</p>
              </div>
          )}
      </div>

      {/* Detail Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="relative h-64 flex-shrink-0">
                    <img src={selectedVehicle.imageUrl} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <button 
                        onClick={() => setSelectedVehicle(null)}
                        className="absolute top-4 right-4 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="absolute bottom-6 left-6 text-white">
                        <div className="text-sm bg-iveco-primary px-2 py-1 rounded inline-block mb-2">{selectedVehicle.series}</div>
                        <h2 className="text-3xl font-bold">{selectedVehicle.name}</h2>
                        <p className="opacity-90 mt-1">{selectedVehicle.priceRange}</p>
                    </div>
                </div>
                
                <div className="p-8 overflow-y-auto">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Gauge className="text-iveco-primary" /> 动力参数
                    </h3>
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-gray-500 text-xs mb-1">最大功率</div>
                            <div className="text-lg font-bold text-gray-900">{selectedVehicle.specs.power}</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-gray-500 text-xs mb-1">峰值扭矩</div>
                            <div className="text-lg font-bold text-gray-900">{selectedVehicle.specs.torque}</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-gray-500 text-xs mb-1">座位布局</div>
                            <div className="text-lg font-bold text-gray-900">{selectedVehicle.specs.seats}</div>
                        </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <ShieldCheck className="text-iveco-primary" /> 核心配置
                    </h3>
                    <div className="space-y-3">
                        {selectedVehicle.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 border border-gray-100 rounded-lg hover:bg-blue-50 transition-colors">
                                <Check size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                        <button 
                            onClick={() => setSelectedVehicle(null)}
                            className="flex-1 py-3 border border-gray-300 rounded-lg font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            关闭
                        </button>
                        <button className="flex-1 py-3 bg-iveco-primary text-white rounded-lg font-bold hover:bg-iveco-secondary transition-colors shadow-lg shadow-blue-200">
                            预约试驾
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Vehicles;