import React from 'react';
import { Shield, Check, AlertCircle, Wrench } from 'lucide-react';

const Warranty: React.FC = () => {
  const plans = [
    {
        name: '动力总成 延保',
        price: '1,280',
        color: 'blue',
        features: [
            '发动机核心部件',
            '变速箱核心部件',
            '传动系统',
            '全国联保',
            '原厂配件'
        ],
        notIncluded: ['易损件', '电气系统', '底盘悬挂']
    },
    {
        name: '整车至尊 延保',
        price: '2,880',
        popular: true,
        color: 'red',
        features: [
            '发动机核心部件',
            '变速箱核心部件',
            '传动系统',
            '电气系统 (发电机/起动机等)',
            '燃油/冷却/转向/制动系统',
            '全国联保',
            '原厂配件',
            '免费道路救援 (1次/年)'
        ],
        notIncluded: ['轮胎、雨刮等易损件']
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <Shield size={64} className="mx-auto mb-6 text-iveco-accent opacity-90" />
                <h1 className="text-4xl font-bold mb-4">原厂延保服务</h1>
                <p className="text-blue-100 max-w-2xl mx-auto text-lg">延长爱车质保期，锁定维修成本，让用车生活更无忧。</p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
            {/* Value Props */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                    {title: '省钱', desc: '锁定未来维修费用，避免意外支出', icon: <div className="text-2xl font-bold">¥</div>},
                    {title: '省心', desc: '原厂配件，专业技师，全国联保', icon: <Wrench />},
                    {title: '保值', desc: '延保车辆二手残值更高', icon: <div className="text-2xl font-bold">📈</div>}
                ].map((item, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl shadow-md text-center">
                        <div className="w-12 h-12 bg-blue-50 text-iveco-primary rounded-full flex items-center justify-center mx-auto mb-4">
                            {item.icon}
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                ))}
            </div>

            {/* Plans */}
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">热门套餐推荐</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {plans.map(plan => (
                    <div key={plan.name} className={`bg-white rounded-2xl shadow-xl overflow-hidden border-2 relative transition-transform hover:-translate-y-2 ${plan.popular ? 'border-iveco-accent' : 'border-transparent'}`}>
                        {plan.popular && (
                            <div className="absolute top-0 right-0 bg-iveco-accent text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                强烈推荐
                            </div>
                        )}
                        <div className={`p-8 text-center ${plan.popular ? 'bg-red-50/50' : ''}`}>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                            <div className="flex justify-center items-baseline gap-1 mb-6">
                                <span className="text-sm text-gray-500">¥</span>
                                <span className={`text-4xl font-extrabold ${plan.popular ? 'text-iveco-accent' : 'text-gray-900'}`}>{plan.price}</span>
                                <span className="text-gray-500">/年起</span>
                            </div>
                            <button className={`w-full py-3 rounded-lg font-bold mb-6 transition-colors ${plan.popular ? 'bg-iveco-accent text-white hover:bg-red-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                                立即购买
                            </button>
                            <p className="text-xs text-gray-400 mb-6">适用于车龄 3年以内 车辆</p>
                        </div>
                        <div className="p-8 border-t border-gray-100 bg-gray-50 h-full">
                            <div className="space-y-3 mb-6">
                                {plan.features.map(feat => (
                                    <div key={feat} className="flex items-start gap-3">
                                        <Check size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700">{feat}</span>
                                    </div>
                                ))}
                            </div>
                            {plan.notIncluded.length > 0 && (
                                <div className="mt-4 pt-4 border-t border-gray-200">
                                    <p className="text-xs text-gray-500 mb-2 font-medium">不包含：</p>
                                    {plan.notIncluded.map(ni => (
                                        <div key={ni} className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                                            <AlertCircle size={12} /> {ni}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-white rounded-xl p-8 shadow-sm">
                <h3 className="font-bold text-lg mb-4">常见问题</h3>
                <div className="space-y-4">
                    <details className="group">
                        <summary className="list-none flex justify-between cursor-pointer font-medium text-gray-800">
                            购买延保后去哪里维修？
                            <span className="transition group-open:rotate-180">⌄</span>
                        </summary>
                        <p className="text-gray-500 text-sm mt-2 pl-4 border-l-2 border-gray-200">
                            您可以在全国任何一家南京依维柯授权服务商处享受维修服务。
                        </p>
                    </details>
                    <hr className="border-gray-100" />
                    <details className="group">
                        <summary className="list-none flex justify-between cursor-pointer font-medium text-gray-800">
                            车辆过户了，延保还有效吗？
                            <span className="transition group-open:rotate-180">⌄</span>
                        </summary>
                        <p className="text-gray-500 text-sm mt-2 pl-4 border-l-2 border-gray-200">
                            延保服务随车不随人，车辆过户后，新车主可继续享受剩余的延保服务，更有助于提升车辆转手价值。
                        </p>
                    </details>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Warranty;