import React from 'react';
import { Star, Crown, Gift, Truck, UserCheck, ShieldCheck } from 'lucide-react';

const Benefits: React.FC = () => {
  const currentLevel = 2; // 0: Silver, 1: Gold, 2: Platinum
  const progress = 75; // 75% to next level

  const levels = [
      { name: '银卡会员', icon: <Star size={20} />, color: 'bg-gray-300 text-gray-700' },
      { name: '金卡会员', icon: <Crown size={20} />, color: 'bg-yellow-400 text-yellow-900' },
      { name: '白金会员', icon: <Crown size={20} />, color: 'bg-slate-800 text-white' },
  ];

  const benefits = [
      { icon: <Gift size={32} />, title: '积分倍率', desc: ['1.0倍', '1.2倍', '1.5倍'] },
      { icon: <Truck size={32} />, title: '免费道路救援', desc: ['-', '50km内免费', '100km内免费'] },
      { icon: <UserCheck size={32} />, title: '工时费折扣', desc: ['9.5折', '9折', '8.5折'] },
      { icon: <ShieldCheck size={32} />, title: '免费检测', desc: ['1次/年', '2次/年', '4次/年'] },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
        {/* User Card */}
        <div className="bg-slate-900 text-white pt-10 pb-24 rounded-b-[3rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
                <Crown size={200} />
            </div>
            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <div className="flex items-center gap-6 mb-8">
                    <img src="https://picsum.photos/seed/useravatar/100/100" className="w-20 h-20 rounded-full border-4 border-white/20" />
                    <div>
                        <h1 className="text-2xl font-bold">尊敬的依维柯车主</h1>
                        <div className="flex items-center gap-2 mt-2">
                             <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                <Crown size={12} fill="currentColor" /> 金卡会员
                             </span>
                             <span className="text-sm text-gray-400">成长值 2,580</span>
                        </div>
                    </div>
                </div>

                {/* Progress */}
                <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/10">
                    <div className="flex justify-between text-sm mb-2 font-medium">
                        <span>当前等级: 金卡</span>
                        <span>下一等级: 白金</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 mb-2 relative">
                        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full relative transition-all duration-1000" style={{width: `${progress}%`}}>
                            <div className="absolute -right-2 -top-1 w-5 h-5 bg-white rounded-full shadow border-2 border-yellow-500"></div>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 text-right">距离升级还需 820 成长值</p>
                </div>
            </div>
        </div>

        {/* Benefits Grid */}
        <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-20">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-center">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="py-6 pl-6 text-left w-1/4">权益特权</th>
                                {levels.map((lvl, idx) => (
                                    <th key={lvl.name} className={`py-6 px-4 ${idx === currentLevel ? 'bg-blue-50/50' : ''}`}>
                                        <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full mb-2 ${lvl.color}`}>
                                            {lvl.icon}
                                        </div>
                                        <div className={`font-bold ${idx === currentLevel ? 'text-iveco-primary' : 'text-gray-800'}`}>{lvl.name}</div>
                                        {idx === currentLevel && <div className="text-[10px] text-iveco-primary mt-1 font-normal">(当前)</div>}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {benefits.map((b, i) => (
                                <tr key={i} className="hover:bg-gray-50 transition-colors">
                                    <td className="py-6 pl-6 text-left">
                                        <div className="flex items-center gap-4">
                                            <div className="text-gray-400 bg-gray-50 p-2 rounded-lg">{b.icon}</div>
                                            <div className="font-bold text-gray-800">{b.title}</div>
                                        </div>
                                    </td>
                                    {b.desc.map((d, idx) => (
                                        <td key={idx} className={`py-6 px-4 font-medium ${idx === currentLevel ? 'text-iveco-primary bg-blue-50/30' : 'text-gray-600'}`}>
                                            {d}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
                <p>注：会员等级根据近12个月的消费金额与活跃度自动计算更新。</p>
            </div>
        </div>
    </div>
  );
};

export default Benefits;