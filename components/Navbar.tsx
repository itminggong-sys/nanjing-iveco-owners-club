import React, { useState } from 'react';
import { Menu, X, Car, MapPin, Newspaper, ShoppingBag, Wrench, User, Home, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useData();

  // Strict mapping to requirements:
  // 查找经销商/服务商, 活动专区, 资讯, 积分商城, 车主服务
  const navItems = [
    { name: '首页', path: '/', icon: <Home size={18} /> }, // Kept for usability
    { name: '查找经销商', path: '/dealers', icon: <MapPin size={18} /> },
    { name: '活动专区', path: '/activities', icon: <Car size={18} /> },
    { name: '资讯中心', path: '/news', icon: <Newspaper size={18} /> },
    { name: '积分商城', path: '/mall', icon: <ShoppingBag size={18} /> },
    { name: '车主服务', path: '/services', icon: <Wrench size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
      logout();
      navigate('/');
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3">
              <div className="bg-iveco-primary text-white p-2 rounded font-bold text-xl">
                IVECO
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 text-lg tracking-wide">南京依维柯</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider">车主俱乐部 Owners Club</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-iveco-primary bg-blue-50'
                    : 'text-gray-600 hover:text-iveco-primary hover:bg-gray-50'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}

            {user ? (
                <div className="flex items-center gap-4 ml-4">
                    <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                        <div className="bg-iveco-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold uppercase">
                            {user.username.charAt(0)}
                        </div>
                        <span>{user.username}</span>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title="退出登录"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            ) : (
                <Link to="/login" className="flex items-center gap-2 bg-iveco-primary text-white px-4 py-2 rounded-full hover:bg-iveco-secondary transition-colors text-sm font-medium shadow-sm ml-4">
                  <User size={16} />
                  登录
                </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-iveco-primary"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 block px-3 py-4 rounded-md text-base font-medium ${
                  isActive(item.path)
                    ? 'bg-blue-50 text-iveco-primary'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <div className="pt-4 pb-2 border-t border-gray-100 space-y-3">
                {user ? (
                    <>
                        <div className="px-3 flex items-center gap-3 text-gray-700 font-bold">
                             <div className="bg-iveco-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold uppercase">
                                {user.username.charAt(0)}
                            </div>
                            {user.username}
                        </div>
                        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-3 rounded-lg text-base font-medium">
                            <LogOut size={18} /> 退出登录
                        </button>
                    </>
                ) : (
                    <Link to="/login" onClick={() => setIsOpen(false)} className="w-full flex items-center justify-center gap-2 bg-iveco-primary text-white px-4 py-3 rounded-lg text-base font-medium">
                        <User size={18} />
                        登录 / 注册
                    </Link>
                )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;