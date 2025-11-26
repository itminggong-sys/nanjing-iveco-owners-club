import React from 'react';
import { Phone, ExternalLink, MessageCircle, Share2, MapPin, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <Phone size={20} className="text-iveco-accent" />
              客户服务
            </h3>
            <div className="text-2xl font-bold text-white mb-2">400-888-9999</div>
            <p className="text-sm text-slate-400 mb-4">24小时贵宾服务热线</p>
            <div className="flex gap-4">
               <button className="bg-white/10 p-2 rounded-full hover:bg-iveco-primary transition-colors">
                  <MessageCircle size={20} />
               </button>
               <button className="bg-white/10 p-2 rounded-full hover:bg-iveco-primary transition-colors">
                  <Share2 size={20} />
               </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">官方频道</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">南京依维柯官方微博</a></li>
              <li><Link to="/vehicles" className="hover:text-white transition-colors">车型展示中心</Link></li>
              <li><Link to="/dealers" className="hover:text-white transition-colors">预约试驾</Link></li>
              <li><Link to="/news" className="hover:text-white transition-colors">企业新闻</Link></li>
            </ul>
          </div>

          {/* Column 3: Friendly Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">友情链接</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  南京依维柯官网 <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  上汽集团官网 <ExternalLink size={14} />
                </a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">中国汽车工业协会</a></li>
            </ul>
          </div>

          {/* Column 4: QR Codes */}
          <div>
             <h3 className="text-white text-lg font-bold mb-4">关注我们</h3>
             <div className="flex gap-4">
                <div className="text-center">
                    <div className="bg-white p-1 rounded mb-2">
                        <img src="https://picsum.photos/seed/qr1/100/100" alt="App QR" className="w-20 h-20" />
                    </div>
                    <span className="text-xs">车主APP</span>
                </div>
                <div className="text-center">
                    <div className="bg-white p-1 rounded mb-2">
                        <img src="https://picsum.photos/seed/qr2/100/100" alt="WeChat QR" className="w-20 h-20" />
                    </div>
                    <span className="text-xs">官方微信</span>
                </div>
             </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <div className="flex items-center gap-4">
               <p>© 2024 南京依维柯汽车有限公司 版权所有 | 苏ICP备12345678号</p>
               {/* 明确的管理员入口 */}
               <Link to="/admin/login" className="text-slate-600 hover:text-white transition-colors p-1 flex items-center gap-1" title="进入管理后台">
                 <Settings size={14} /> 后台管理
               </Link>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
                <span className="flex items-center gap-1"><MapPin size={12}/> 江苏省南京市玄武区黑墨营100号</span>
                <span>隐私政策</span>
                <span>用户协议</span>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;