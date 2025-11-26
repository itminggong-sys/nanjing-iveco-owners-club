import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { VehicleStats } from '../types';
import { Settings, Tool, AlertCircle, CheckCircle2, Droplets, Battery, Gauge, Lock, Plus, Car } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const { user, updateUserVehicle } = useData();
  const [activeTab, setActiveTab] = useState<'health' | 'data'>('health');
  const [isEditing, setIsEditing] = useState(false);
  const [vehicleForm, setVehicleForm] = useState({
      plateNumber: user?.vehicle?.plateNumber || '',
      modelName: user?.vehicle?.modelName || '',
      mileage: user?.vehicle?.mileage || 0,
      purchaseDate: user?.vehicle?.purchaseDate || ''
  });

  const handleSaveVehicle = async (e: React.FormEvent) => {
      e.preventDefault();
      if(user) {
          await updateUserVehicle(user.id, vehicleForm);
          setIsEditing(false);
      }
  };

  const statsData: VehicleStats[] = [
    { month: '1月', mileage: 1200, fuelConsumption: 9.2 },
    { month: '2月', mileage: 980, fuelConsumption: 9.0 },
    { month: '3月', mileage: 1500, fuelConsumption: 9.5 },
    { month: '4月', mileage: 2100, fuelConsumption: 9.8 },
    { month: '5月', mileage: 1800, fuelConsumption: 9.3 },
    { month: '6月', mileage: 2400, fuelConsumption: 10.1 },
  ];

  if (!user) {
      return (
          <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 p-4">
              <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full border border-gray-100">
                  <div className="bg-blue-50 p-4 rounded-full inline-block mb-6">
                      <Lock size={48} className="text-iveco-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">会员专属权益</h2>
                  <p className="text-gray-500 mb-8">
                      登录南京依维柯车主账号，即可查看您的爱车实时状态、维保记录及专属服务方案。
                  </p>
                  <Link 
                      to="/login" 
                      className="block w-full bg-iveco-primary text-white py-3 rounded-lg font-bold hover:bg-iveco-secondary transition-all shadow-md transform hover:-translate-y-0.5"
                  >
                      立即登录
                  </Link>
                  <div className="mt-4 text-sm text-gray-400">
                      还没有账号？ 
                      <Link to="/register" className="text-iveco-primary hover:underline ml-1">免费注册</Link>
                  </div>
              </div>
          </div>
      );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Vehicle Header Card */}
        <div className="bg-gradient-to-r from-iveco-secondary to-iveco-primary rounded-2xl p-6 md:p-10 text-white shadow-xl mb-8 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
                <Settings size={300} />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                {user.vehicle ? (
                    <div className="flex items-center gap-6">
                        <img 
                            src="https://images.unsplash.com/photo-1566008885218-40bdb648872e?q=80&w=150&h=150&auto=format&fit=crop" 
                            alt="My Car" 
                            className="w-24 h-24 rounded-full border-4 border-white/20 object-cover bg-white"
                        />
                        <div>
                            <h1 className="text-2xl font-bold mb-1">{user.vehicle.plateNumber}</h1>
                            <p className="text-blue-100 mb-2">{user.vehicle.modelName}</p>
                            <div className="flex gap-3">
                                <span className="bg-white/20 backdrop-blur px-3 py-1 rounded text-xs">总里程: {user.vehicle.mileage.toLocaleString()} km</span>
                                <button onClick={() => {
                                    setVehicleForm({
                                        plateNumber: user.vehicle!.plateNumber,
                                        modelName: user.vehicle!.modelName,
                                        mileage: user.vehicle!.mileage,
                                        purchaseDate: user.vehicle!.purchaseDate
                                    });
                                    setIsEditing(true);
                                }} className="bg-white/20 backdrop-blur px-3 py-1 rounded text-xs hover:bg-white/30 cursor-pointer">编辑信息</button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-full border-4 border-white/20 flex items-center justify-center bg-white/10">
                            <Car size={40} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold mb-1">尚未绑定车辆</h1>
                            <p className="text-blue-100 mb-2">绑定爱车，享受专属智能服务</p>
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="bg-white text-iveco-primary px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-100 flex items-center gap-2"
                            >
                                <Plus size={16} /> 立即绑定
                            </button>
                        </div>
                    </div>
                )}
                
                {user.vehicle && (
                    <div className="flex flex-col items-end gap-2">
                        <div className="text-sm text-blue-100">车辆健康状况</div>
                        <div className="text-3xl font-bold flex items-center gap-2">
                            <CheckCircle2 className="text-green-400" /> 良好
                        </div>
                        <button className="text-xs bg-white text-iveco-primary px-4 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            查看体检报告
                        </button>
                    </div>
                )}
            </div>
        </div>

        {/* Vehicle Edit Modal */}
        {isEditing && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
                    <h3 className="text-lg font-bold mb-4 text-gray-900">{user.vehicle ? '编辑车辆信息' : '绑定新车辆'}</h3>
                    <form onSubmit={handleSaveVehicle} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">车牌号</label>
                            <input 
                                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-iveco-primary outline-none"
                                placeholder="例如: 苏A·88888"
                                value={vehicleForm.plateNumber}
                                onChange={e => setVehicleForm({...vehicleForm, plateNumber: e.target.value})}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">车型名称</label>
                            <input 
                                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-iveco-primary outline-none"
                                placeholder="例如: 南京依维柯 欧胜 2023款"
                                value={vehicleForm.modelName}
                                onChange={e => setVehicleForm({...vehicleForm, modelName: e.target.value})}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">当前里程 (km)</label>
                            <input 
                                type="number"
                                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-iveco-primary outline-none"
                                value={vehicleForm.mileage}
                                onChange={e => setVehicleForm({...vehicleForm, mileage: Number(e.target.value)})}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">购车日期</label>
                            <input 
                                type="date"
                                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-iveco-primary outline-none"
                                value={vehicleForm.purchaseDate}
                                onChange={e => setVehicleForm({...vehicleForm, purchaseDate: e.target.value})}
                                required
                            />
                        </div>
                        <div className="flex gap-3 pt-2">
                            <button 
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                取消
                            </button>
                            <button 
                                type="submit"
                                className="flex-1 py-2 bg-iveco-primary text-white rounded-lg hover:bg-iveco-secondary font-bold"
                            >
                                保存
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Tab Navigation & Content - Only show if vehicle exists */}
        {user.vehicle && (
            <>
                <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm mb-6 max-w-md">
                    <button
                        onClick={() => setActiveTab('health')}
                        className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                            activeTab === 'health' ? 'bg-iveco-primary text-white shadow' : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        车辆状态
                    </button>
                    <button
                        onClick={() => setActiveTab('data')}
                        className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                            activeTab === 'data' ? 'bg-iveco-primary text-white shadow' : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        行驶数据
                    </button>
                </div>

                {activeTab === 'health' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Tire Pressure */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                    <Gauge size={20} className="text-iveco-primary" /> 胎压监测
                                </h3>
                                <span className="text-xs text-gray-400">更新于 10分钟前</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {['左前', '右前', '左后', '右后'].map((tire, idx) => (
                                    <div key={tire} className="bg-gray-50 p-3 rounded-lg text-center">
                                        <div className="text-gray-500 text-xs mb-1">{tire}</div>
                                        <div className="text-xl font-bold text-gray-800">2.5 <span className="text-xs font-normal">bar</span></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Oil Life */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                    <Droplets size={20} className="text-iveco-primary" /> 机油寿命
                                </h3>
                                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">正常</span>
                            </div>
                            <div className="relative pt-4">
                                <div className="flex justify-between text-sm mb-2 font-medium">
                                    <span>剩余寿命</span>
                                    <span>72%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-3 mb-6">
                                    <div className="bg-iveco-primary h-3 rounded-full" style={{ width: '72%' }}></div>
                                </div>
                                <p className="text-xs text-gray-500">建议在 5000km 或 3个月后进行保养</p>
                                <button className="w-full mt-4 border border-iveco-primary text-iveco-primary py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
                                    预约保养
                                </button>
                            </div>
                        </div>

                        {/* Battery Status */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                    <Battery size={20} className="text-iveco-primary" /> 蓄电池状态
                                </h3>
                            </div>
                            <div className="flex flex-col items-center justify-center py-4">
                                <div className="text-4xl font-bold text-gray-800 mb-2">12.6 <span className="text-base text-gray-500">V</span></div>
                                <span className="text-green-600 font-medium">电压正常</span>
                                <div className="mt-6 w-full grid grid-cols-2 gap-2 text-center text-xs text-gray-500">
                                    <div className="bg-gray-50 p-2 rounded">启动电压: 11.2V</div>
                                    <div className="bg-gray-50 p-2 rounded">充电电压: 14.1V</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
                        {/* Mileage Chart */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-6">近半年行驶里程 (km)</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={statsData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                                        <YAxis tickLine={false} axisLine={false} />
                                        <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                        <Bar dataKey="mileage" fill="#005596" radius={[4, 4, 0, 0]} barSize={30} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Fuel Consumption Chart */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-6">平均油耗趋势 (L/100km)</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={statsData}>
                                        <defs>
                                            <linearGradient id="colorFuel" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#E31E24" stopOpacity={0.1}/>
                                                <stop offset="95%" stopColor="#E31E24" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                                        <YAxis domain={[8, 12]} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                                        <Area type="monotone" dataKey="fuelConsumption" stroke="#E31E24" strokeWidth={3} fillOpacity={1} fill="url(#colorFuel)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
};

export default Services;