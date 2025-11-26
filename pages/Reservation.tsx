import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Car, Check, ChevronRight } from 'lucide-react';

const Reservation: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
      vehicle: '苏A·88888 (欧胜)',
      serviceType: '',
      dealer: '',
      date: '',
      time: '',
      contact: '张先生 139****1234'
  });

  const handleSubmit = () => {
      setStep(4); // Success state
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900">维保预约</h1>
            <p className="text-gray-500 mt-2">3步轻松搞定，享受优先工位与专属接待</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
            <div className="flex justify-between relative z-10">
                {['车辆与服务', '选择网点', '确认时间'].map((label, index) => {
                    const s = index + 1;
                    return (
                        <div key={s} className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-colors duration-500 ${step >= s ? 'bg-iveco-primary text-white' : 'bg-gray-200 text-gray-400'}`}>
                                {step > s ? <Check size={20} /> : s}
                            </div>
                            <span className={`text-xs font-medium ${step >= s ? 'text-gray-900' : 'text-gray-400'}`}>{label}</span>
                        </div>
                    )
                })}
            </div>
            <div className="absolute top-[168px] left-0 w-full h-1 bg-gray-200 -z-0 hidden md:block max-w-3xl mx-auto px-16">
                 {/* Hacky absolute positioning for progress bar background, simpler to just visually center content */}
            </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
            {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Car size={24} className="text-iveco-primary"/> 确认车辆信息</h2>
                    
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center justify-between">
                        <div>
                            <div className="font-bold text-lg text-gray-900">{formData.vehicle}</div>
                            <div className="text-sm text-gray-500">当前里程: 45,280km</div>
                        </div>
                        <button className="text-iveco-primary text-sm font-medium hover:underline">切换车辆</button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {['常规保养', '故障维修', '钣金喷漆', '事故理赔', '轮胎更换', '空调清洗'].map(type => (
                            <button
                                key={type}
                                onClick={() => setFormData({...formData, serviceType: type})}
                                className={`py-4 px-6 rounded-xl border text-left font-medium transition-all ${
                                    formData.serviceType === type 
                                    ? 'border-iveco-primary bg-blue-50 text-iveco-primary ring-1 ring-iveco-primary' 
                                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button 
                            disabled={!formData.serviceType}
                            onClick={() => setStep(2)}
                            className="bg-iveco-primary disabled:bg-gray-300 text-white px-8 py-3 rounded-lg font-bold hover:bg-iveco-secondary transition-colors flex items-center gap-2"
                        >
                            下一步 <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                     <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin size={24} className="text-iveco-primary"/> 选择服务网点</h2>
                     
                     <div className="relative">
                        <input type="text" placeholder="搜索网点名称..." className="w-full border border-gray-300 rounded-lg pl-4 pr-4 py-3 focus:ring-2 focus:ring-iveco-primary focus:border-transparent" />
                     </div>

                     <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                        {[
                            {id: '1', name: '南京依维柯汽车销售服务有限公司', addr: '玄武区玄武大道699号', dist: '2.5km'},
                            {id: '2', name: '南京绅华依维柯旗舰店', addr: '栖霞区红山路99号', dist: '8.3km'},
                        ].map(d => (
                            <div 
                                key={d.id} 
                                onClick={() => setFormData({...formData, dealer: d.name})}
                                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                    formData.dealer === d.name
                                    ? 'border-iveco-primary bg-blue-50 ring-1 ring-iveco-primary'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="font-bold text-gray-900">{d.name}</div>
                                    <div className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">{d.dist}</div>
                                </div>
                                <div className="text-sm text-gray-500 mt-1">{d.addr}</div>
                            </div>
                        ))}
                     </div>

                     <div className="pt-4 flex justify-between">
                        <button onClick={() => setStep(1)} className="text-gray-500 font-medium hover:text-gray-900">返回上一步</button>
                        <button 
                            disabled={!formData.dealer}
                            onClick={() => setStep(3)}
                            className="bg-iveco-primary disabled:bg-gray-300 text-white px-8 py-3 rounded-lg font-bold hover:bg-iveco-secondary transition-colors flex items-center gap-2"
                        >
                            下一步 <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Clock size={24} className="text-iveco-primary"/> 预约时间</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">选择日期</label>
                            <input 
                                type="date" 
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-iveco-primary"
                                onChange={(e) => setFormData({...formData, date: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">选择时段</label>
                            <select 
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-iveco-primary"
                                onChange={(e) => setFormData({...formData, time: e.target.value})}
                            >
                                <option value="">请选择</option>
                                <option value="09:00-10:00">09:00-10:00 (剩余2)</option>
                                <option value="10:00-11:00">10:00-11:00 (剩余0)</option>
                                <option value="14:00-15:00">14:00-15:00 (充足)</option>
                            </select>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg mt-6 space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between"><span>预约车辆:</span> <span className="font-bold">{formData.vehicle}</span></div>
                        <div className="flex justify-between"><span>服务类型:</span> <span className="font-bold">{formData.serviceType}</span></div>
                        <div className="flex justify-between"><span>服务网点:</span> <span className="font-bold text-right w-1/2">{formData.dealer}</span></div>
                        <div className="flex justify-between"><span>联系人:</span> <span className="font-bold">{formData.contact}</span></div>
                    </div>

                    <div className="pt-4 flex justify-between">
                        <button onClick={() => setStep(2)} className="text-gray-500 font-medium hover:text-gray-900">返回上一步</button>
                        <button 
                            disabled={!formData.date || !formData.time}
                            onClick={handleSubmit}
                            className="bg-iveco-accent disabled:bg-gray-300 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-100"
                        >
                            提交预约
                        </button>
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="text-center py-10 animate-fade-in">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">预约成功！</h2>
                    <p className="text-gray-500 mb-8">预约短信已发送至您的手机，请准时前往。</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => window.location.href='#/'} className="border border-gray-300 px-6 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-50">返回首页</button>
                        <button className="bg-iveco-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-iveco-secondary">查看订单</button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Reservation;