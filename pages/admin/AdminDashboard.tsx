import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { LogOut, Newspaper, Car, ShoppingBag, Plus, Trash2, RefreshCw, LayoutDashboard, Shield, Upload, Info, Image, Database, Check, MapPin, Edit, Map, RotateCcw, Server, X, Calendar, Users, ListOrdered } from 'lucide-react';
import { NewsItem, Product, Banner, Dealer, VehicleModel, Activity } from '../../types';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
      news, vehicles, products, banners, dealers, activities, adminCredentials, isUsingApi,
      addNews, updateNews, deleteNews, updateVehicle, addProduct, updateProduct, deleteProduct, addBanner, updateBanner, deleteBanner, addDealer, updateDealer, deleteDealer, addActivity, updateActivity, deleteActivity, updateAdminCredentials, resetData,
      getUsers, deleteUser, getAllOrders, updateOrderStatus, updateUser // Added updateUser
  } = useData();
  const [activeTab, setActiveTab] = useState<'news' | 'vehicles' | 'products' | 'dealers' | 'banners' | 'activities' | 'security' | 'system' | 'users' | 'orders'>('news');
  const [userList, setUserList] = useState<any[]>([]);
  const [orderList, setOrderList] = useState<any[]>([]);

  // Order search state
  const [orderSearchQuery, setOrderSearchQuery] = useState('');

  // User Edit State
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [userForm, setUserForm] = useState({ username: '', email: '', role: 'user', points: 0 });


  // Load data when tab changes
  useEffect(() => {
      if (activeTab === 'users') {
          getUsers().then(setUserList);
      } else if (activeTab === 'orders') {
          getAllOrders().then(setOrderList);
      }
  }, [activeTab, getUsers, getAllOrders]);

  const handleDeleteUser = async (id: number) => {
      if (window.confirm('确定要删除该用户吗？此操作不可恢复。')) {
          await deleteUser(id);
          getUsers().then(setUserList); // Refresh list
      }
  }

  const handleEditUser = (u: any) => {
      setEditingUserId(u.id);
      setUserForm({ username: u.username, email: u.email, role: u.role, points: u.points });
  }

  const handleSaveUser = async (e: React.FormEvent) => {
      e.preventDefault();
      if (editingUserId) {
          await updateUser(editingUserId, userForm);
          alert('用户信息更新成功！');
          setEditingUserId(null);
          getUsers().then(setUserList); // Refresh list
      }
  }

  const cancelEditUser = () => {
      setEditingUserId(null);
  }

  const handleUpdateOrderStatus = async (id: number, status: string) => {
      await updateOrderStatus(id, status);
      setOrderList(orderList.map(o => o.id === id ? { ...o, status } : o));
  }

  // Filtered orders for search
  const filteredOrders = orderList.filter(o => 
      o.id.toString().includes(orderSearchQuery) || 
      o.username.toLowerCase().includes(orderSearchQuery.toLowerCase())
  );


  // Form States
  const [editingNewsId, setEditingNewsId] = useState<number | null>(null);
  const [newNews, setNewNews] = useState<Partial<NewsItem>>({ title: '', summary: '', category: '新闻', imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800' });
  
  const [editingActivityId, setEditingActivityId] = useState<number | null>(null);
  const [activityForm, setActivityForm] = useState<Partial<Activity>>({ title: '', date: '', location: '', status: 'recruiting', imageUrl: '', tags: [] });
  
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({ name: '', points: 0, category: '品牌周边', imageUrl: 'https://images.unsplash.com/photo-1602143407151-011141950038?auto=format&fit=crop&q=80&w=300' });
  
  const [editingBannerId, setEditingBannerId] = useState<number | null>(null);
  const [newBanner, setNewBanner] = useState<Partial<Banner>>({ title: '', imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1920', linkUrl: '/', order: 0 });
  
  // Vehicle Detail Edit State
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null);
  const [vehicleForm, setVehicleForm] = useState<Partial<VehicleModel>>({ name: '', priceRange: '', imageUrl: '', specs: { power: '', torque: '', seats: '' } });

  // Dealer Form State
  const [editingDealerId, setEditingDealerId] = useState<number | null>(null);
  const [dealerForm, setDealerForm] = useState<Partial<Dealer>>({ name: '', city: '南京', address: '', phone: '', rating: 5.0, serviceHours: '09:00-17:30', tags: [], lat: undefined, lng: undefined });
  const [isLocating, setIsLocating] = useState(false);
  
  // Security Form States
  const [securityForm, setSecurityForm] = useState({ username: adminCredentials.username, password: '', newPassword: '', confirmPassword: '' });
  
  // UI States
  const [isCompressing, setIsCompressing] = useState(false);

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) navigate('/admin/login');
    // Sync username from context
    setSecurityForm(prev => ({...prev, username: adminCredentials.username}));
  }, [navigate, adminCredentials.username]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  /**
   * 图片压缩处理逻辑
   */
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new window.Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800;
          const scaleSize = MAX_WIDTH / img.width;
          
          const finalWidth = img.width > MAX_WIDTH ? MAX_WIDTH : img.width;
          const finalHeight = img.width > MAX_WIDTH ? img.height * scaleSize : img.height;

          canvas.width = finalWidth;
          canvas.height = finalHeight;
          
          const ctx = canvas.getContext('2d');
          if (ctx) {
             ctx.drawImage(img, 0, 0, finalWidth, finalHeight);
             const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
             resolve(compressedBase64);
          } else {
             reject(new Error('Canvas context failed'));
          }
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, onSuccess: (base64: string) => void) => {
      const file = e.target.files?.[0];
      if (file) {
          try {
            setIsCompressing(true);
            const compressedBase64 = await compressImage(file);
            onSuccess(compressedBase64);
            setIsCompressing(false);
          } catch (error) {
            console.error("Image compression failed", error);
            alert("图片处理失败，请重试");
            setIsCompressing(false);
          }
      }
  };

  // --- News Handlers ---
  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNews.title && newNews.summary) {
      if (editingNewsId) {
          updateNews({
              ...newNews as NewsItem,
              id: editingNewsId
          });
          alert('新闻更新成功！');
      } else {
          addNews({
            title: newNews.title,
            summary: newNews.summary,
            category: newNews.category as any,
            date: new Date().toISOString().split('T')[0],
            imageUrl: newNews.imageUrl || 'https://picsum.photos/600/400'
          });
          alert('新闻发布成功！');
      }
      setEditingNewsId(null);
      setNewNews({ title: '', summary: '', category: '新闻', imageUrl: '' });
    }
  };

  const handleEditNews = (item: NewsItem) => {
      setEditingNewsId(item.id);
      setNewNews(item);
      document.getElementById('news-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditNews = () => {
      setEditingNewsId(null);
      setNewNews({ title: '', summary: '', category: '新闻', imageUrl: '' });
  }

  // --- Product Handlers ---
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.points) {
      if (editingProductId) {
          updateProduct({
              ...newProduct as Product,
              id: editingProductId
          });
          alert('商品信息更新成功！');
      } else {
          addProduct({
            name: newProduct.name,
            points: Number(newProduct.points),
            category: newProduct.category || '品牌周边',
            imageUrl: newProduct.imageUrl || 'https://picsum.photos/300/300',
            tags: ['新品']
          });
          alert('商品上架成功！');
      }
      setEditingProductId(null);
      setNewProduct({ name: '', points: 0, category: '品牌周边', imageUrl: '' });
    }
  };

  const handleEditProduct = (item: Product) => {
      setEditingProductId(item.id);
      setNewProduct(item);
      document.getElementById('product-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditProduct = () => {
      setEditingProductId(null);
      setNewProduct({ name: '', points: 0, category: '品牌周边', imageUrl: '' });
  }

  // --- Banner Handlers ---
  const handleSaveBanner = (e: React.FormEvent) => {
      e.preventDefault();
      if(newBanner.title && newBanner.imageUrl) {
          if (editingBannerId) {
              updateBanner({
                  ...newBanner as Banner,
                  id: editingBannerId
              });
              alert('Banner 更新成功');
          } else {
              addBanner({
                  title: newBanner.title,
                  imageUrl: newBanner.imageUrl,
                  linkUrl: newBanner.linkUrl || '/',
                  order: newBanner.order || 0
              });
              alert('Banner 添加成功');
          }
          setEditingBannerId(null);
          setNewBanner({ title: '', imageUrl: '', linkUrl: '/', order: 0 });
      }
  };

  const handleEditBanner = (item: Banner) => {
      setEditingBannerId(item.id);
      setNewBanner(item);
      document.getElementById('banner-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditBanner = () => {
      setEditingBannerId(null);
      setNewBanner({ title: '', imageUrl: '', linkUrl: '/', order: 0 });
  }

  // --- Vehicle Detail Handler ---
  const handleEditVehicle = (v: VehicleModel) => {
      setEditingVehicleId(v.id);
      setVehicleForm(v);
  }

  const handleSaveVehicle = () => {
      if (editingVehicleId && vehicleForm) {
          updateVehicle(vehicleForm as VehicleModel);
          setEditingVehicleId(null);
          alert('车型详情更新成功');
      }
  }

  // --- Dealer Handlers ---
  const handleSaveDealer = (e: React.FormEvent) => {
      e.preventDefault();
      if(dealerForm.name && dealerForm.address) {
          if (editingDealerId) {
             updateDealer({
                 id: editingDealerId,
                 name: dealerForm.name,
                 city: dealerForm.city || '南京',
                 address: dealerForm.address,
                 phone: dealerForm.phone || '',
                 rating: Number(dealerForm.rating) || 5.0,
                 serviceHours: dealerForm.serviceHours || '09:00-17:30',
                 tags: dealerForm.tags || ['维修站'],
                 distance: dealerForm.distance || 5.0,
                 lat: dealerForm.lat,
                 lng: dealerForm.lng
             });
             alert('经销商信息已更新');
          } else {
             addDealer({
                name: dealerForm.name,
                city: dealerForm.city || '南京',
                address: dealerForm.address,
                phone: dealerForm.phone || '',
                rating: Number(dealerForm.rating) || 5.0,
                serviceHours: dealerForm.serviceHours || '09:00-17:30',
                tags: dealerForm.tags || ['维修站'],
                lat: dealerForm.lat,
                lng: dealerForm.lng
            });
            alert('经销商添加成功');
          }
          resetDealerForm();
      }
  }

  const handleEditDealer = (dealer: Dealer) => {
      setEditingDealerId(dealer.id);
      setDealerForm(dealer);
      const formElement = document.getElementById('dealer-form-anchor');
      formElement?.scrollIntoView({ behavior: 'smooth' });
  }

  const resetDealerForm = () => {
      setEditingDealerId(null);
      setDealerForm({ name: '', city: '南京', address: '', phone: '', rating: 5.0, serviceHours: '09:00-17:30', tags: [], lat: undefined, lng: undefined });
  }
  
  const handleSimulateGeocode = () => {
      if (!dealerForm.address) {
          alert('请先输入详细地址');
          return;
      }
      setIsLocating(true);
      setTimeout(() => {
          const mockLat = 32.0 + Math.random() * 0.1;
          const mockLng = 118.7 + Math.random() * 0.1;
          setDealerForm(prev => ({
              ...prev,
              lat: Number(mockLat.toFixed(6)),
              lng: Number(mockLng.toFixed(6))
          }));
          setIsLocating(false);
      }, 1000);
  }

  const handleUpdateSecurity = (e: React.FormEvent) => {
      e.preventDefault();
      if (securityForm.newPassword !== securityForm.confirmPassword) {
          alert('两次输入的新密码不一致');
          return;
      }
      if (securityForm.newPassword.length < 4) {
          alert('密码长度至少需要4位');
          return;
      }
      updateAdminCredentials(securityForm.username, securityForm.newPassword);
      alert('账户信息更新成功！请重新登录。');
      handleLogout();
  };

  // --- Activity Handlers ---
  const handleSaveActivity = (e: React.FormEvent) => {
      e.preventDefault();
      if (activityForm.title && activityForm.date) {
          if (editingActivityId) {
              updateActivity({
                  ...activityForm as Activity,
                  id: editingActivityId
              });
              alert('活动更新成功！');
          } else {
              addActivity({
                  title: activityForm.title!,
                  date: activityForm.date!,
                  location: activityForm.location || '线上',
                  status: activityForm.status as any,
                  imageUrl: activityForm.imageUrl || 'https://picsum.photos/800/600',
                  tags: activityForm.tags || []
              });
              alert('活动发布成功！');
          }
          setEditingActivityId(null);
          setActivityForm({ title: '', date: '', location: '', status: 'recruiting', imageUrl: '', tags: [] });
      }
  }

  const handleEditActivity = (item: Activity) => {
      setEditingActivityId(item.id);
      setActivityForm(item);
      document.getElementById('activity-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
  }

  const cancelEditActivity = () => {
      setEditingActivityId(null);
      setActivityForm({ title: '', date: '', location: '', status: 'recruiting', imageUrl: '', tags: [] });
  }


  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-10 overflow-y-auto custom-scrollbar">
        <div className="p-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
                <LayoutDashboard className="text-iveco-accent" /> 管理后台
            </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
            <button 
                onClick={() => setActiveTab('news')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'news' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Newspaper size={20} /> 新闻资讯管理
            </button>
            <button 
                onClick={() => setActiveTab('activities')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'activities' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Calendar size={20} /> 活动专区管理
            </button>
            <button 
                onClick={() => setActiveTab('banners')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'banners' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Image size={20} /> 首页轮播配置
            </button>
            <button 
                onClick={() => setActiveTab('vehicles')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'vehicles' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Car size={20} /> 车型展示管理
            </button>
            <button 
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <ShoppingBag size={20} /> 积分商城管理
            </button>
            <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <ListOrdered size={20} /> 兑换订单管理
            </button>
             <button 
                onClick={() => setActiveTab('dealers')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dealers' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <MapPin size={20} /> 经销商网络管理
            </button>
            <button 
                onClick={() => setActiveTab('users')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Users size={20} /> 注册用户管理
            </button>
            <div className="pt-4 pb-2 text-xs text-slate-500 font-bold px-4">系统设置</div>
            <button 
                onClick={() => setActiveTab('system')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'system' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Server size={20} /> 系统运行状态
            </button>
            <button 
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'security' ? 'bg-iveco-primary text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
                <Shield size={20} /> 账户安全设置
            </button>
        </nav>
        <div className="p-4 border-t border-slate-800 space-y-2">
             <button onClick={resetData} className="w-full flex items-center gap-2 text-yellow-500 hover:text-yellow-400 px-4 py-2 text-sm">
                <RefreshCw size={16} /> 重置演示数据
            </button>
            <button onClick={handleLogout} className="w-full flex items-center gap-2 text-slate-400 hover:text-white px-4 py-2 text-sm">
                <LogOut size={16} /> 退出登录
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">
                    {activeTab === 'news' && '新闻资讯管理'}
                    {activeTab === 'banners' && '首页轮播图配置'}
                    {activeTab === 'vehicles' && '车型价格配置'}
                    {activeTab === 'products' && '商品上架管理'}
                    {activeTab === 'dealers' && '经销商网络管理'}
                    {activeTab === 'users' && '注册用户管理'}
                    {activeTab === 'orders' && '兑换订单管理'}
                    {activeTab === 'security' && '账户安全设置'}
                    {activeTab === 'system' && '系统运行状态'}
                </h1>
                <button onClick={() => window.open('/#/', '_blank')} className="text-iveco-primary hover:underline text-sm font-medium">
                    预览前台网站 &rarr;
                </button>
            </header>

            {/* --- NEWS MANAGEMENT --- */}
            {activeTab === 'news' && (
                <div className="space-y-8">
                    {/* Add/Edit Form */}
                    <div id="news-form-anchor" className={`bg-white p-6 rounded-xl shadow-sm border ${editingNewsId ? 'border-blue-300' : 'border-transparent'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                {editingNewsId ? <Edit size={20} className="text-blue-500"/> : <Plus size={20}/>} 
                                {editingNewsId ? '编辑资讯' : '发布新资讯'}
                            </h3>
                            {editingNewsId && <button onClick={cancelEditNews} className="text-sm text-gray-500 hover:text-gray-800"><X size={18} /></button>}
                        </div>
                        <form onSubmit={handleSaveNews} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input 
                                className="border p-2 rounded" 
                                placeholder="请输入新闻标题 (例如: 全新依维柯聚星上市)" 
                                value={newNews.title} 
                                onChange={e => setNewNews({...newNews, title: e.target.value})} 
                            />
                            <select 
                                className="border p-2 rounded" 
                                value={newNews.category} 
                                onChange={e => setNewNews({...newNews, category: e.target.value as any})}
                            >
                                <option value="新闻">新闻</option>
                                <option value="活动">活动</option>
                                <option value="公告">公告</option>
                            </select>
                            
                            <div className="md:col-span-2 flex gap-2">
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="输入以 http 开头的图片链接或使用上传功能" 
                                    value={newNews.imageUrl} 
                                    onChange={e => setNewNews({...newNews, imageUrl: e.target.value})} 
                                />
                                <div className="relative">
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        disabled={isCompressing}
                                        onChange={(e) => handleFileUpload(e, (base64) => setNewNews({...newNews, imageUrl: base64}))}
                                    />
                                    <button type="button" disabled={isCompressing} className="bg-gray-100 border border-gray-300 px-4 py-2 rounded flex items-center gap-2">
                                        <Upload size={18} /> 上传
                                    </button>
                                </div>
                            </div>

                            <textarea 
                                className="border p-2 rounded md:col-span-2 h-24" 
                                placeholder="简要描述新闻核心内容，100字以内..." 
                                value={newNews.summary} 
                                onChange={e => setNewNews({...newNews, summary: e.target.value})} 
                            />
                            <button type="submit" className={`${editingNewsId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-iveco-primary hover:bg-iveco-secondary'} text-white py-2 rounded font-bold`}>
                                {editingNewsId ? '更新资讯' : '发布资讯'}
                            </button>
                        </form>
                    </div>

                    {/* List */}
                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4">标题</th>
                                    <th className="p-4">分类</th>
                                    <th className="p-4">日期</th>
                                    <th className="p-4">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {news.map(item => (
                                    <tr key={item.id} className={`border-b last:border-0 hover:bg-gray-50 ${editingNewsId === item.id ? 'bg-blue-50' : ''}`}>
                                        <td className="p-4 font-medium">{item.title}</td>
                                        <td className="p-4"><span className="bg-gray-100 text-xs px-2 py-1 rounded">{item.category}</span></td>
                                        <td className="p-4 text-sm text-gray-500">{item.date}</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEditNews(item)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><Edit size={18}/></button>
                                                <button onClick={() => deleteNews(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- ACTIVITY MANAGEMENT --- */}
            {activeTab === 'activities' && (
                <div className="space-y-8">
                    <div id="activity-form-anchor" className={`bg-white p-6 rounded-xl shadow-sm border ${editingActivityId ? 'border-blue-300' : 'border-transparent'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                {editingActivityId ? <Edit size={20} className="text-blue-500"/> : <Plus size={20}/>} 
                                {editingActivityId ? '编辑活动' : '发布新活动'}
                            </h3>
                            {editingActivityId && <button onClick={cancelEditActivity} className="text-sm text-gray-500 hover:text-gray-800"><X size={18} /></button>}
                        </div>
                        <form onSubmit={handleSaveActivity} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input 
                                className="border p-2 rounded" 
                                placeholder="请输入活动标题 (例如: 2024春季自驾游)" 
                                value={activityForm.title} 
                                onChange={e => setActivityForm({...activityForm, title: e.target.value})} 
                                required
                            />
                            <div className="flex gap-2">
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="活动日期 (例如: 2024-05-01)" 
                                    value={activityForm.date} 
                                    onChange={e => setActivityForm({...activityForm, date: e.target.value})} 
                                    required
                                />
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="活动地点 (例如: 苏州·太湖)" 
                                    value={activityForm.location} 
                                    onChange={e => setActivityForm({...activityForm, location: e.target.value})} 
                                />
                            </div>
                            
                            <div className="md:col-span-2 flex gap-2">
                                <select 
                                    className="border p-2 rounded w-1/3" 
                                    value={activityForm.status} 
                                    onChange={e => setActivityForm({...activityForm, status: e.target.value as any})}
                                >
                                    <option value="recruiting">报名中</option>
                                    <option value="ongoing">进行中</option>
                                    <option value="ended">已结束</option>
                                </select>
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="标签 (用逗号分隔，例如: 亲子,自驾)" 
                                    value={(activityForm.tags || []).join(',')}
                                    onChange={e => setActivityForm({...activityForm, tags: e.target.value.split(',')})} 
                                />
                            </div>

                            <div className="md:col-span-2 flex gap-2">
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="活动封面图片 URL"
                                    value={activityForm.imageUrl}
                                    onChange={e => setActivityForm({...activityForm, imageUrl: e.target.value})} 
                                />
                                <div className="relative">
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        disabled={isCompressing}
                                        onChange={(e) => handleFileUpload(e, (base64) => setActivityForm({...activityForm, imageUrl: base64}))}
                                    />
                                    <button type="button" disabled={isCompressing} className="bg-gray-100 border border-gray-300 px-4 py-2 rounded flex items-center gap-2">
                                        <Upload size={18} /> 上传
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className={`md:col-span-2 ${editingActivityId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-iveco-primary hover:bg-iveco-secondary'} text-white py-2 rounded font-bold`}>
                                {editingActivityId ? '保存活动修改' : '立即发布活动'}
                            </button>
                        </form>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4">标题</th>
                                    <th className="p-4">状态</th>
                                    <th className="p-4">日期/地点</th>
                                    <th className="p-4">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activities.map(item => (
                                    <tr key={item.id} className={`border-b last:border-0 hover:bg-gray-50 ${editingActivityId === item.id ? 'bg-blue-50' : ''}`}>
                                        <td className="p-4 font-medium">
                                            {item.title}
                                            <div className="flex gap-1 mt-1">
                                                {(item.tags || []).map(t => <span key={t} className="bg-gray-100 text-gray-500 text-[10px] px-1.5 rounded">{t}</span>)}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`text-xs px-2 py-1 rounded font-bold ${ 
                                                item.status === 'recruiting' ? 'bg-green-100 text-green-700' : 
                                                item.status === 'ongoing' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                                            }`}>
                                                {item.status === 'recruiting' ? '报名中' : item.status === 'ongoing' ? '进行中' : '已结束'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">
                                            <div>{item.date}</div>
                                            <div className="text-xs">{item.location}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEditActivity(item)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><Edit size={18}/></button>
                                                <button onClick={() => deleteActivity(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- BANNER MANAGEMENT --- */}
            {activeTab === 'banners' && (
                <div className="space-y-8">
                    <div id="banner-form-anchor" className={`bg-white p-6 rounded-xl shadow-sm border ${editingBannerId ? 'border-blue-300' : 'border-transparent'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                {editingBannerId ? <Edit size={20} className="text-blue-500"/> : <Plus size={20}/>} 
                                {editingBannerId ? '编辑轮播图' : '添加首页轮播'}
                            </h3>
                            {editingBannerId && <button onClick={cancelEditBanner} className="text-sm text-gray-500 hover:text-gray-800"><X size={18} /></button>}
                        </div>
                        <form onSubmit={handleSaveBanner} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input 
                                className="border p-2 rounded" 
                                placeholder="轮播图标题 (例如: 春季大促)"
                                value={newBanner.title}
                                onChange={e => setNewBanner({...newBanner, title: e.target.value})} 
                            />
                            <input 
                                className="border p-2 rounded"
                                placeholder="跳转路径 (例如: /mall 或 /activities)"
                                value={newBanner.linkUrl}
                                onChange={e => setNewBanner({...newBanner, linkUrl: e.target.value})} 
                            />
                            <div className="md:col-span-2 flex gap-2">
                                <input 
                                    className="border p-2 rounded flex-1" 
                                    placeholder="图片链接，建议尺寸 1920x600"
                                    value={newBanner.imageUrl}
                                    onChange={e => setNewBanner({...newBanner, imageUrl: e.target.value})} 
                                />
                                <div className="relative">
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        disabled={isCompressing}
                                        onChange={(e) => handleFileUpload(e, (base64) => setNewBanner({...newBanner, imageUrl: base64}))}
                                    />
                                    <button type="button" disabled={isCompressing} className="bg-gray-100 border border-gray-300 px-4 py-2 rounded flex items-center gap-2">
                                        <Upload size={18} /> 上传
                                    </button>
                                </div>
                            </div>
                             <button type="submit" className={`md:col-span-2 ${editingBannerId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-iveco-primary hover:bg-iveco-secondary'} text-white py-2 rounded font-bold`}>
                                 {editingBannerId ? '保存修改' : '添加轮播图'}
                             </button>
                        </form>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                            {banners.map(banner => (
                                <div key={banner.id} className={`border rounded-lg overflow-hidden group relative ${editingBannerId === banner.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'}`}>
                                    <img src={banner.imageUrl} className="w-full h-32 object-cover" />
                                    <div className="p-4">
                                        <div className="font-bold">{banner.title}</div>
                                        <div className="text-xs text-gray-400">{banner.linkUrl}</div>
                                    </div>
                                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={() => handleEditBanner(banner)}
                                            className="bg-blue-500 text-white p-2 rounded-full shadow-md"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button 
                                            onClick={() => deleteBanner(banner.id)}
                                            className="bg-red-500 text-white p-2 rounded-full shadow-md"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* --- VEHICLE MANAGEMENT --- */}
            {activeTab === 'vehicles' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                     <p className="text-sm text-gray-500 mb-6 flex items-center gap-1">
                        <Info size={14} /> 点击下方编辑按钮可配置车型详细参数
                    </p>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {vehicles.map(v => (
                             <div key={v.id} className={`border rounded-xl p-6 ${editingVehicleId === v.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50/50'}`}>
                                <div className="flex gap-4 mb-4">
                                    <img src={v.imageUrl} className="w-24 h-24 object-cover rounded-lg bg-gray-200 flex-shrink-0" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-lg text-gray-800">{v.name}</h4>
                                            {editingVehicleId !== v.id && (
                                                <button onClick={() => handleEditVehicle(v)} className="text-blue-600 text-sm hover:underline flex items-center gap-1"><Edit size={14}/> 配置</button>
                                            )}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">{v.series} · {v.type}</div>
                                    </div>
                                </div>
                                
                                {editingVehicleId === v.id ? (
                                    <div className="space-y-4 bg-white p-4 rounded-lg border border-blue-200 shadow-sm animate-fade-in">
                                        <h5 className="font-bold text-sm text-blue-800 mb-2">编辑参数</h5>
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">图片地址</label>
                                            <input className="border border-gray-300 w-full p-2 rounded text-sm outline-none" value={vehicleForm.imageUrl} onChange={(e) => setVehicleForm({...vehicleForm, imageUrl: e.target.value})} />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">指导价格 (例如: 13.99-22.59万)</label>
                                            <input className="border border-gray-300 w-full p-2 rounded text-sm outline-none" value={vehicleForm.priceRange} onChange={(e) => setVehicleForm({...vehicleForm, priceRange: e.target.value})} />
                                        </div>
                                        <div className="grid grid-cols-3 gap-2">
                                            <div>
                                                <label className="text-xs text-gray-500 block mb-1">动力 (如: 125kW)</label>
                                                <input className="border border-gray-300 w-full p-2 rounded text-sm outline-none" value={vehicleForm.specs?.power || ''} onChange={(e) => setVehicleForm({...vehicleForm, specs: {...vehicleForm.specs!, power: e.target.value}})} />
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-500 block mb-1">扭矩 (如: 400N·m)</label>
                                                <input className="border border-gray-300 w-full p-2 rounded text-sm outline-none" value={vehicleForm.specs?.torque || ''} onChange={(e) => setVehicleForm({...vehicleForm, specs: {...vehicleForm.specs!, torque: e.target.value}})} />
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-500 block mb-1">座位 (如: 5-9座)</label>
                                                <input className="border border-gray-300 w-full p-2 rounded text-sm outline-none" value={vehicleForm.specs?.seats || ''} onChange={(e) => setVehicleForm({...vehicleForm, specs: {...vehicleForm.specs!, seats: e.target.value}})} />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 block mb-1">配置列表 (每行一项，如：空气悬架)</label>
                                            <textarea 
                                                className="border border-gray-300 w-full p-2 rounded text-sm outline-none h-24" 
                                                value={(vehicleForm.features || []).join('\n')} 
                                                onChange={(e) => setVehicleForm({...vehicleForm, features: e.target.value.split('\n')})}
                                            />
                                        </div>
                                        <div className="flex gap-2 pt-2">
                                            <button onClick={handleSaveVehicle} className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700 flex-1">保存配置</button>
                                            <button onClick={() => setEditingVehicleId(null)} className="bg-gray-200 text-gray-700 px-4 py-1.5 rounded text-sm hover:bg-gray-300">取消</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between text-gray-600"><span>价格:</span> <span className="font-bold text-gray-900">{v.priceRange}</span></div>
                                        <div className="flex justify-between text-gray-600"><span>动力:</span> <span>{v.specs?.power || '-'}</span></div>
                                        <div className="flex justify-between text-gray-600"><span>扭矩:</span> <span>{v.specs?.torque || '-'}</span></div>
                                        <div className="flex justify-between text-gray-600"><span>座位:</span> <span>{v.specs?.seats || '-'}</span></div>
                                    </div>
                                )}
                             </div>
                        ))}
                    </div>
                </div>
            )}

            {/* --- PRODUCT MANAGEMENT --- */}
            {activeTab === 'products' && (
                <div className="space-y-8">
                     <div id="product-form-anchor" className={`bg-white p-6 rounded-xl shadow-sm border ${editingProductId ? 'border-blue-300' : 'border-transparent'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                {editingProductId ? <Edit size={20} className="text-blue-500"/> : <Plus size={20}/>} 
                                {editingProductId ? '编辑商品' : '上架新商品'}
                            </h3>
                            {editingProductId && <button onClick={cancelEditProduct} className="text-sm text-gray-500 hover:text-gray-800"><X size={18} /></button>}
                        </div>
                        <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input className="border p-2 rounded" placeholder="请输入商品名称" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                            <input type="number" className="border p-2 rounded" placeholder="所需兑换积分" value={newProduct.points || ''} onChange={e => setNewProduct({...newProduct, points: Number(e.target.value)})} />
                            <select className="border p-2 rounded" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                                 {['品牌周边', '维修保养', '车品配件', '数码家电', '户外生活'].map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <div className="md:col-span-3 flex gap-2">
                                <input className="border p-2 rounded flex-1" placeholder="商品主图 URL" value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} />
                            </div>
                            <button type="submit" className={`md:col-span-3 ${editingProductId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-iveco-primary hover:bg-iveco-secondary'} text-white py-2 rounded font-bold`}>
                                {editingProductId ? '保存商品修改' : '立即上架'}
                            </button>
                        </form>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4 w-20">图片</th>
                                    <th className="p-4">名称</th>
                                    <th className="p-4">积分</th>
                                    <th className="p-4">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(item => (
                                    <tr key={item.id} className={`border-b last:border-0 hover:bg-gray-50 ${editingProductId === item.id ? 'bg-blue-50' : ''}`}>
                                        <td className="p-4"><img src={item.imageUrl} className="w-10 h-10 rounded object-cover" /></td>
                                        <td className="p-4 font-medium">{item.name}</td>
                                        <td className="p-4 text-iveco-accent font-bold">{item.points}</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEditProduct(item)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><Edit size={18}/></button>
                                                <button onClick={() => deleteProduct(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- ORDER MANAGEMENT --- */}
            {activeTab === 'orders' && (
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <input 
                            className="border p-3 rounded-lg w-full max-w-md focus:ring-2 focus:ring-iveco-primary outline-none" 
                            placeholder="搜索订单号或用户名..."
                            value={orderSearchQuery}
                            onChange={e => setOrderSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2"><ListOrdered size={20}/> 订单列表 ({filteredOrders.length})</h3>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4">订单号</th>
                                    <th className="p-4">用户</th>
                                    <th className="p-4">兑换商品</th>
                                    <th className="p-4">消耗积分</th>
                                    <th className="p-4">收货地址</th> {/* Added this */}
                                    <th className="p-4">状态</th>
                                    <th className="p-4">时间</th>
                                    <th className="p-4">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map(o => (
                                    <tr key={o.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="p-4 text-sm text-gray-500">#{o.id}</td>
                                        <td className="p-4 font-medium">{o.username}</td>
                                        <td className="p-4 flex items-center gap-2">
                                            <img src={o.productImage} className="w-8 h-8 rounded object-cover bg-gray-200"/>
                                            <span className="text-sm">{o.productName}</span>
                                        </td>
                                        <td className="p-4 font-bold text-iveco-primary">{o.totalPoints}</td>
                                        <td className="p-4 text-sm text-gray-600" title={o.address}>{o.address || '-'}</td> {/* Removed truncate */} 
                                        <td className="p-4">
                                            <span className={`text-xs px-2 py-1 rounded ${o.status === 'completed' ? 'bg-green-100 text-green-700' : o.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {o.status === 'completed' ? '已完成' : o.status === 'cancelled' ? '已取消' : '处理中'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">{new Date(o.createdAt).toLocaleString()}</td>
                                        <td className="p-4">
                                            {o.status === 'pending' && (
                                                <div className="flex gap-2">
                                                    <button onClick={() => handleUpdateOrderStatus(o.id, 'completed')} className="text-green-600 hover:bg-green-50 p-1 rounded text-xs border border-green-200">发货</button>
                                                    <button onClick={() => handleUpdateOrderStatus(o.id, 'cancelled')} className="text-red-600 hover:bg-red-50 p-1 rounded text-xs border border-red-200">取消</button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- DEALER MANAGEMENT --- */}
            {activeTab === 'dealers' && (
                <div className="space-y-8">
                     <div id="dealer-form-anchor" className={`bg-white p-6 rounded-xl shadow-sm border ${editingDealerId ? 'border-blue-300' : 'border-transparent'}`}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                {editingDealerId ? <Edit size={20} className="text-iveco-primary"/> : <Plus size={20}/>} 
                                {editingDealerId ? '编辑经销商信息' : '添加新经销商'}
                            </h3>
                            {editingDealerId && (
                                <button onClick={resetDealerForm} className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
                                    <RotateCcw size={14} /> 取消编辑
                                </button>
                            )}
                        </div>
                        
                        <form onSubmit={handleSaveDealer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500 mb-1 block">经销商名称 <span className="text-red-500">*</span></label>
                                <input className="border p-2 rounded w-full" placeholder="请输入经销商全称" value={dealerForm.name} onChange={e => setDealerForm({...dealerForm, name: e.target.value})} required />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 mb-1 block">所在城市</label>
                                <input className="border p-2 rounded w-full" placeholder="例如：南京" value={dealerForm.city} onChange={e => setDealerForm({...dealerForm, city: e.target.value})} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-xs font-bold text-gray-500 mb-1 block">详细地址 <span className="text-red-500">*</span></label>
                                <div className="flex gap-2">
                                    <input className="border p-2 rounded flex-1" placeholder="请输入详细街道地址" value={dealerForm.address} onChange={e => setDealerForm({...dealerForm, address: e.target.value})} required />
                                    <button 
                                        type="button" 
                                        onClick={handleSimulateGeocode}
                                        disabled={isLocating}
                                        className="bg-gray-100 border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 flex items-center gap-2 font-medium"
                                    >
                                        {isLocating ? <RefreshCw size={16} className="animate-spin" /> : <MapPin size={16} />} 
                                        {isLocating ? '定位中...' : '智能定位'}
                                    </button>
                                </div>
                            </div>
                            
                            {(dealerForm.lat && dealerForm.lng) && (
                                <div className="md:col-span-2 bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center gap-4 animate-fade-in">
                                    <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                        <Map size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-xs text-gray-500 font-bold uppercase mb-1">已定位坐标</div>
                                        <div className="text-sm font-mono text-gray-800">
                                            LAT: <span className="font-bold">{dealerForm.lat}</span> , LNG: <span className="font-bold">{dealerForm.lng}</span>
                                        </div>
                                    </div>
                                    <div className="text-green-600 text-xs font-bold flex items-center gap-1">
                                        <Check size={14} /> 坐标已获取
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="text-xs font-bold text-gray-500 mb-1 block">联系电话</label>
                                <input className="border p-2 rounded w-full" placeholder="例如：025-88888888" value={dealerForm.phone} onChange={e => setDealerForm({...dealerForm, phone: e.target.value})} />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 mb-1 block">营业时间</label>
                                <input className="border p-2 rounded w-full" placeholder="例如：09:00-17:30" value={dealerForm.serviceHours} onChange={e => setDealerForm({...dealerForm, serviceHours: e.target.value})} />
                            </div>
                            
                            <button 
                                type="submit" 
                                className={`md:col-span-2 py-3 rounded font-bold shadow-md transition-all ${editingDealerId ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-iveco-primary hover:bg-iveco-secondary text-white'}`}
                            >
                                {editingDealerId ? '保存修改' : '立即添加'}
                            </button>
                        </form>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4">名称</th>
                                    <th className="p-4">城市</th>
                                    <th className="p-4">地址</th>
                                    <th className="p-4 text-center">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dealers.map(dealer => (
                                    <tr key={dealer.id} className={`border-b last:border-0 hover:bg-gray-50 ${editingDealerId === dealer.id ? 'bg-blue-50/60' : ''}`}>
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{dealer.name}</div>
                                            <div className="text-xs text-gray-500 mt-1">{dealer.phone}</div>
                                        </td>
                                        <td className="p-4 text-gray-600">{dealer.city}</td>
                                        <td className="p-4 text-gray-500 text-sm max-w-xs truncate">{dealer.address}</td>
                                        <td className="p-4">
                                            <div className="flex justify-center gap-2">
                                                <button 
                                                    onClick={() => handleEditDealer(dealer)} 
                                                    className="text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors"
                                                    title="编辑"
                                                >
                                                    <Edit size={18}/>
                                                </button>
                                                <button 
                                                    onClick={() => deleteDealer(dealer.id)} 
                                                    className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
                                                    title="删除"
                                                >
                                                    <Trash2 size={18}/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- USER MANAGEMENT --- */}
            {activeTab === 'users' && (
                <div className="space-y-8">
                    {editingUserId && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-300">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                                    <Edit size={20} className="text-blue-500"/> 编辑用户
                                </h3>
                                <button onClick={cancelEditUser} className="text-sm text-gray-500 hover:text-gray-800"><X size={18} /></button>
                            </div>
                            <form onSubmit={handleSaveUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input 
                                    className="border p-2 rounded" 
                                    placeholder="用户名"
                                    value={userForm.username}
                                    onChange={e => setUserForm({...userForm, username: e.target.value})} 
                                    required
                                />
                                <input 
                                    className="border p-2 rounded" 
                                    placeholder="邮箱"
                                    value={userForm.email}
                                    onChange={e => setUserForm({...userForm, email: e.target.value})} 
                                    required
                                />
                                <select 
                                    className="border p-2 rounded" 
                                    value={userForm.role}
                                    onChange={e => setUserForm({...userForm, role: e.target.value})}
                                >
                                    <option value="user">普通用户</option>
                                    <option value="admin">管理员</option>
                                </select>
                                <input 
                                    type="number"
                                    className="border p-2 rounded" 
                                    placeholder="积分"
                                    value={userForm.points}
                                    onChange={e => setUserForm({...userForm, points: Number(e.target.value)})} 
                                    required
                                />
                                <button type="submit" className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-bold">
                                    保存修改
                                </button>
                            </form>
                        </div>
                    )}

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2"><Users size={20}/> 用户列表 ({userList.length})</h3>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4">用户名</th>
                                    <th className="p-4">角色</th>
                                    <th className="p-4">积分</th>
                                    <th className="p-4">绑定车辆</th>
                                    <th className="p-4">注册时间</th>
                                    <th className="p-4">操作</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userList.map(u => (
                                    <tr key={u.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="p-4 font-medium">
                                            {u.username}
                                            <div className="text-xs text-gray-400">{u.email}</div>
                                        </td>
                                        <td className="p-4"><span className={`text-xs px-2 py-1 rounded ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>{u.role}</span></td>
                                        <td className="p-4 font-bold text-iveco-primary">{u.points}</td>
                                        <td className="p-4 text-sm">
                                            {u.vehicle ? (
                                                <div>
                                                    <div className="font-bold text-gray-700">{u.vehicle.plateNumber}</div>
                                                    <div className="text-xs text-gray-500">{u.vehicle.modelName}</div>
                                                </div>
                                            ) : <span className="text-gray-400 italic">未绑定</span>}
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEditUser(u)} className="text-blue-500 hover:bg-blue-50 p-2 rounded transition-colors" title="编辑用户">
                                                    <Edit size={18}/>
                                                </button>
                                                {u.role !== 'admin' && (
                                                    <button onClick={() => handleDeleteUser(u.id)} className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors" title="删除用户">
                                                        <Trash2 size={18}/>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* --- SYSTEM STATUS (READ ONLY) --- */}
            {activeTab === 'system' && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-xl shadow-sm p-8">
                         <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
                             <Database className="text-iveco-primary" /> 系统运行状态
                         </h2>
                         
                         <div className={`rounded-lg p-4 mb-6 flex items-start gap-3 border ${isUsingApi ? 'bg-green-50 border-green-100 text-green-800' : 'bg-orange-50 border-orange-100 text-orange-800'}`}>
                             {isUsingApi ? <Check size={20} className="mt-0.5" /> : <Info size={20} className="mt-0.5" />}
                             <div>
                                 <p className="font-bold mb-1">{isUsingApi ? '后端服务连接正常' : '当前为离线演示模式'}</p>
                                 <p className="text-sm opacity-90">
                                     {isUsingApi 
                                        ? '当前系统已连接至容器化 PostgreSQL 数据库，所有数据变更将持久化存储。' 
                                        : '无法连接至后端 API。当前数据仅存储在浏览器本地缓存中，刷新页面可能导致数据重置。请检查 Docker 容器状态。'
                                     }
                                 </p>
                             </div>
                         </div>

                         <div className="space-y-4">
                             <h3 className="font-bold text-gray-700 border-b pb-2">Docker 环境配置 (Read Only)</h3>
                             
                             <div className="grid grid-cols-2 gap-4">
                                 <div>
                                     <label className="block text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Database Host</label>
                                     <div className="p-2 bg-gray-50 rounded text-sm font-mono text-gray-700">db (Docker Service)</div>
                                 </div>
                                 <div>
                                     <label className="block text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Port</label>
                                     <div className="p-2 bg-gray-50 rounded text-sm font-mono text-gray-700">5432</div>
                                 </div>
                                 <div>
                                     <label className="block text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Database Type</label>
                                     <div className="p-2 bg-gray-50 rounded text-sm font-mono text-gray-700">PostgreSQL 15</div>
                                 </div>
                                  <div>
                                     <label className="block text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Database Name</label>
                                     <div className="p-2 bg-gray-50 rounded text-sm font-mono text-gray-700">iveco_owners_club</div>
                                 </div>
                             </div>
                             
                             <div className="pt-4 mt-4 border-t border-gray-100">
                                 <p className="text-xs text-gray-400">
                                     注：本系统采用 Docker Compose 编排，数据库连接参数通过环境变量注入。如需修改数据库配置，请修改 <code>docker-compose.yml</code> 文件并重启容器。
                                 </p>
                             </div>
                         </div>
                    </div>
                </div>
            )}

            {/* --- SECURITY --- */}
            {activeTab === 'security' && (
                <div className="max-w-xl mx-auto">
                    <div className="bg-white rounded-xl shadow-sm p-8">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900"><Shield className="text-iveco-primary" /> 修改管理员账户</h2>
                        <form onSubmit={handleUpdateSecurity} className="space-y-6">
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">新的用户名</label><input type="text" className="w-full p-3 border border-gray-300 rounded-lg outline-none" value={securityForm.username} onChange={e => setSecurityForm({...securityForm, username: e.target.value})} required placeholder="请输入新的用户名" /></div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">新的密码</label><input type="password" className="w-full p-3 border border-gray-300 rounded-lg outline-none" value={securityForm.newPassword} onChange={e => setSecurityForm({...securityForm, newPassword: e.target.value})} required placeholder="请输入新密码 (至少4位)" /></div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">确认新密码</label><input type="password" className="w-full p-3 border border-gray-300 rounded-lg outline-none" value={securityForm.confirmPassword} onChange={e => setSecurityForm({...securityForm, confirmPassword: e.target.value})} required placeholder="请再次输入新密码" /></div>
                            <button type="submit" className="w-full bg-iveco-primary text-white py-3 rounded-lg font-bold hover:bg-iveco-secondary shadow-lg">确认修改并重新登录</button>
                        </form>
                    </div>
                </div>
            )}
      </div>
    </div>
  );
};

export default AdminDashboard;
