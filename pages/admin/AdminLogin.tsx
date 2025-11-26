import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { useData } from '../../context/DataContext';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { adminCredentials } = useData();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === adminCredentials.username && password === adminCredentials.password) {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      alert('账号或密码错误');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">后台管理系统</h1>
          <p className="text-gray-500 mt-2">南京依维柯车主俱乐部 · 运营中心</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">管理员账号</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iveco-primary focus:border-transparent"
                placeholder="请输入账号"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">密码</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-iveco-primary focus:border-transparent"
                placeholder="请输入密码"
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-iveco-primary text-white py-3 rounded-lg font-bold hover:bg-iveco-secondary transition-colors">
            立即登录
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm text-gray-400">
           如忘记密码，请点击底部的“重置数据”按钮恢复初始状态
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;