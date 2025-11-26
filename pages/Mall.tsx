
import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Product } from '../types';
import { ShoppingBag, Star, X, Gift, Filter, ListOrdered, Clock } from 'lucide-react';

const Mall: React.FC = () => {
  const { products, user, createOrder, getUserOrders } = useData();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState('全部商品');
  const [showOrders, setShowOrders] = useState(false);
  const [myOrders, setMyOrders] = useState<any[]>([]);
  const [address, setAddress] = useState('');

  useEffect(() => {
      if (user && showOrders) {
          getUserOrders(user.id).then(setMyOrders);
      }
  }, [user, showOrders, getUserOrders]);

  const handleExchange = async () => {
      if (!user || !selectedProduct) return;
      if (user.points < selectedProduct.points) {
          alert('积分不足！');
          return;
      }
      if (!address.trim()) {
          alert('请填写收货地址');
          return;
      }
      try {
          await createOrder({
              userId: user.id,
              productId: selectedProduct.id,
              productName: selectedProduct.name,
              productImage: selectedProduct.imageUrl,
              totalPoints: selectedProduct.points,
              address: address
          });
          alert('兑换成功！');
          setSelectedProduct(null);
          setAddress('');
      } catch (e) {
          alert('兑换失败，请重试');
      }
  };

  const categories = ['全部商品', '维修保养', '车品配件', '数码家电', '户外生活', '品牌周边'];

  const filteredProducts = activeCategory === '全部商品' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
        {/* User Points Header */}
        <div className="bg-white border-b border-gray-200 mb-8 sticky top-20 z-30 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Gift className="text-iveco-accent" /> 积分商城
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">好礼兑不停，积分当钱花</p>
                </div>
                {user && user.points !== undefined && (
                    <div className="flex items-center gap-6">
                        <button onClick={() => setShowOrders(true)} className="text-gray-600 hover:text-iveco-primary flex items-center gap-1 text-sm font-medium">
                            <ListOrdered size={18} /> 我的兑换
                        </button>
                        <div className="text-right">
                            <span className="text-gray-500 text-sm">我的积分</span>
                            <div className="text-3xl font-bold text-iveco-primary">{user.points.toLocaleString()}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Categories */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center">
                <div className="flex items-center gap-2 text-gray-500 text-sm font-medium whitespace-nowrap">
                    <Filter size={16} /> 筛选分类:
                </div>
                <div className="flex gap-2 overflow-x-auto w-full pb-2 md:pb-0 scrollbar-hide">
                    {categories.map((cat) => (
                        <button 
                            key={cat} 
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                                activeCategory === cat
                                    ? 'bg-iveco-primary text-white shadow-lg scale-105' 
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="animate-fade-in">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100 flex flex-col h-full">
                                <div className="relative aspect-square overflow-hidden bg-gray-100">
                                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    {product.tags && (
                                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                                            {product.tags.map(tag => (
                                                <span key={tag} className="bg-iveco-accent text-white text-[10px] px-2 py-1 rounded font-bold uppercase shadow-sm">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 flex flex-col flex-grow">
                                    <div className="mb-2">
                                        <h3 className="font-medium text-gray-900 line-clamp-2 h-10 leading-5">{product.name}</h3>
                                        <div className="text-xs text-gray-400 mt-1 inline-block bg-gray-50 px-2 py-0.5 rounded">{product.category}</div>
                                    </div>
                                    <div className="flex items-end justify-between mt-auto pt-4 border-t border-gray-50">
                                        <div className="text-iveco-primary font-bold text-lg">
                                            {product.points.toLocaleString()} <span className="text-xs font-normal text-gray-500">积分</span>
                                        </div>
                                        <button 
                                            onClick={() => { setSelectedProduct(product); setAddress(''); }}
                                            className="bg-gray-100 text-gray-600 hover:bg-iveco-primary hover:text-white p-2 rounded-full transition-colors"
                                        >
                                            <ShoppingBag size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                        <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
                        <div className="text-gray-500 font-medium">该分类下暂无商品</div>
                        <button onClick={() => setActiveCategory('全部商品')} className="mt-4 text-iveco-primary text-sm hover:underline">
                            返回查看全部商品
                        </button>
                    </div>
                )}
            </div>
        </div>

        {/* Product Modal */}
        {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden transform transition-all scale-100">
                    <div className="relative">
                        <img src={selectedProduct.imageUrl} className="w-full h-56 object-cover" />
                        <button 
                            onClick={() => setSelectedProduct(null)}
                            className="absolute top-3 right-3 bg-black/30 text-white p-1 rounded-full hover:bg-black/50 backdrop-blur transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <div className="p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
                        <div className="flex items-center gap-2 text-iveco-primary font-bold text-3xl mb-6">
                            {selectedProduct.points.toLocaleString()} 
                            <span className="text-sm font-normal text-gray-500 mt-2">积分</span>
                        </div>
                        
                        {user ? (
                            <div className="space-y-4 mb-6">
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">当前余额</span>
                                        <span className="font-bold text-gray-800">{user.points.toLocaleString()} 积分</span>
                                    </div>
                                    {user.points >= selectedProduct.points ? (
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-xs text-green-600 font-bold flex items-center gap-1"><Star size={10} fill="currentColor"/> 积分充足</span>
                                            <span className="text-xs text-gray-400">兑换后剩余: {(user.points - selectedProduct.points).toLocaleString()}</span>
                                        </div>
                                    ) : (
                                        <div className="text-xs text-red-500 font-bold mt-2">积分不足</div>
                                    )}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">收货地址</label>
                                    <textarea 
                                        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-iveco-primary outline-none resize-none h-20"
                                        placeholder="请输入详细收货地址..."
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="mb-6 text-center text-sm text-gray-500">请登录后兑换</div>
                        )}

                        <div className="flex gap-3">
                            <button 
                                onClick={() => setSelectedProduct(null)}
                                className="flex-1 py-3 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                取消
                            </button>
                            <button 
                                onClick={handleExchange}
                                disabled={!user || user.points < selectedProduct.points || !address.trim()}
                                className={`flex-1 py-3 text-white rounded-xl font-bold shadow-lg transition-all ${(!user || user.points < selectedProduct.points || !address.trim()) ? 'bg-gray-300 cursor-not-allowed' : 'bg-iveco-primary hover:bg-iveco-secondary hover:scale-105 shadow-blue-200'}`}
                            >
                                立即兑换
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Orders Modal */}
        {showOrders && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="text-xl font-bold text-gray-900">我的兑换记录</h2>
                        <button onClick={() => setShowOrders(false)} className="text-gray-400 hover:text-gray-700">
                            <X size={24} />
                        </button>
                    </div>
                    <div className="overflow-y-auto p-6 space-y-4">
                        {myOrders.length > 0 ? (
                            myOrders.map(order => (
                                <div key={order.id} className="flex gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                                    <img src={order.productImage} className="w-20 h-20 object-cover rounded-lg bg-gray-200" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-gray-800">{order.productName}</h3>
                                            <span className={`text-xs px-2 py-1 rounded ${order.status === 'completed' ? 'bg-green-100 text-green-700' : order.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {order.status === 'completed' ? '已完成' : order.status === 'cancelled' ? '已取消' : '处理中'}
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-500 mt-1">消耗积分: <span className="font-bold text-iveco-primary">{order.totalPoints}</span></div>
                                        <div className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                                            <Clock size={12}/> {new Date(order.createdAt).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-10 text-gray-500">暂无兑换记录</div>
                        )}
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Mall;
