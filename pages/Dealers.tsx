
import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Phone, Navigation, Filter, Clock } from 'lucide-react';
import * as L from 'leaflet';
import { useData } from '../context/DataContext';
import { Dealer } from '../types';

const Dealers: React.FC = () => {
  const { dealers } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('全部');
  const [sortOrder, setSortOrder] = useState<'distance' | 'rating'>('distance');
  const [activeDealerId, setActiveDealerId] = useState<number | null>(null);

  // Map Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: number]: L.Marker }>({});

  // Extract unique cities
  const cities = ['全部', ...Array.from(new Set(dealers.map(d => d.city)))];

  const filteredDealers = dealers
    .filter(dealer => {
        const matchesSearch = dealer.name.includes(searchTerm) || dealer.address.includes(searchTerm);
        const matchesCity = selectedCity === '全部' || dealer.city === selectedCity;
        return matchesSearch && matchesCity;
    })
    .sort((a, b) => {
        if (sortOrder === 'distance') return a.distance - b.distance;
        return b.rating - a.rating;
    });

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Default center (Nanjing)
    const map = L.map(mapContainerRef.current).setView([32.060255, 118.796877], 11);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    mapInstanceRef.current = map;

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Markers when dealers change or filters change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    // Create custom icon
    const createIcon = (isActive: boolean) => L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="
          background-color: ${isActive ? '#E31E24' : '#005596'};
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 5px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        ">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -15]
    });

    const bounds = L.latLngBounds([]);

    filteredDealers.forEach(dealer => {
        if (dealer.lat && dealer.lng) {
            const marker = L.marker([dealer.lat, dealer.lng], {
                icon: createIcon(dealer.id === activeDealerId)
            })
            .addTo(map)
            .bindPopup(`
                <div style="font-family: sans-serif; min-width: 200px;">
                    <h3 style="margin: 0 0 5px 0; font-weight: bold; color: #333;">${dealer.name}</h3>
                    <p style="margin: 0 0 5px 0; font-size: 12px; color: #666;">${dealer.address}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
                        <span style="color: #005596; font-weight: bold; font-size: 12px;">${dealer.phone}</span>
                        <span style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-size: 10px;">${dealer.distance}km</span>
                    </div>
                </div>
            `);

            // Event listener for marker click
            marker.on('click', () => {
                setActiveDealerId(dealer.id);
                // Scroll list into view (optional implementation)
                const el = document.getElementById(`dealer-item-${dealer.id}`);
                if(el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });

            markersRef.current[dealer.id] = marker;
            bounds.extend([dealer.lat, dealer.lng]);
        }
    });

    // Fit bounds if there are markers and we aren't currently selecting a specific one
    if (filteredDealers.length > 0 && !activeDealerId) {
        // Only fit bounds if strict filter or initial load, to prevent jarring zooms
        // For now, let's fit bounds only if the user filtered by city
        if (selectedCity !== '全部') {
             map.fitBounds(bounds, { padding: [50, 50] });
        }
    }

  }, [filteredDealers, activeDealerId, selectedCity]);

  const handleDealerClick = (dealer: Dealer) => {
      setActiveDealerId(dealer.id);
      const map = mapInstanceRef.current;
      if (map && dealer.lat && dealer.lng) {
          map.flyTo([dealer.lat, dealer.lng], 14, {
              duration: 1.5
          });
          const marker = markersRef.current[dealer.id];
          if (marker) marker.openPopup();
      }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col">
        {/* Header */}
        <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">查找经销商</h1>
            <p className="text-gray-500">寻找离您最近的服务网点，享受专业服务</p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <select 
                    className="p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-iveco-primary"
                    value={selectedCity}
                    onChange={e => {
                        setSelectedCity(e.target.value);
                        setActiveDealerId(null); // Reset selection on filter change
                    }}
                >
                    {cities.map(city => <option key={city} value={city}>{city === '全部' ? '所有城市' : city}</option>)}
                </select>

                <div className="relative md:col-span-3">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="请输入经销商名称或地址..." 
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-iveco-primary focus:border-transparent transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                 <div className="text-sm text-gray-500">
                     共找到 <span className="font-bold text-gray-900">{filteredDealers.length}</span> 家经销商
                 </div>
                 <button 
                    onClick={() => setSortOrder(sortOrder === 'distance' ? 'rating' : 'distance')}
                    className="flex items-center gap-2 text-sm font-medium text-iveco-primary hover:underline"
                 >
                    <Filter size={14} /> 
                    当前排序: {sortOrder === 'distance' ? '距离最近' : '评分最高'}
                 </button>
            </div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col lg:flex-row gap-6 h-[600px] lg:h-[700px] flex-1 min-h-0">
            {/* List */}
            <div className="w-full lg:w-1/3 overflow-y-auto pr-2 custom-scrollbar space-y-4 h-full bg-gray-50/50 rounded-xl">
                {filteredDealers.map(dealer => (
                    <div 
                        key={dealer.id} 
                        id={`dealer-item-${dealer.id}`}
                        onClick={() => handleDealerClick(dealer)}
                        className={`bg-white rounded-xl p-5 shadow-sm transition-all border cursor-pointer group relative overflow-hidden ${
                            activeDealerId === dealer.id 
                            ? 'border-iveco-primary ring-1 ring-iveco-primary shadow-md' 
                            : 'border-gray-100 hover:border-iveco-primary hover:shadow-md'
                        }`}
                    >
                        {activeDealerId === dealer.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-iveco-primary"></div>
                        )}
                        <div className="flex justify-between items-start mb-2">
                            <h3 className={`text-lg font-bold transition-colors ${activeDealerId === dealer.id ? 'text-iveco-primary' : 'text-gray-900 group-hover:text-iveco-primary'}`}>
                                {dealer.name}
                            </h3>
                            <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded font-bold whitespace-nowrap">
                                {dealer.rating} ★
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {dealer.tags.map(tag => (
                                <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                                <span>{dealer.address} <span className="text-iveco-primary font-bold ml-1">({dealer.distance}km)</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock size={16} className="text-gray-400 flex-shrink-0" />
                                <span>{dealer.serviceHours}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={16} className="text-gray-400 flex-shrink-0" />
                                <span>{dealer.phone}</span>
                            </div>
                        </div>
                        
                        <div className="flex gap-2">
                            <button className="flex-1 border border-gray-200 py-1.5 rounded text-sm text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1">
                                <Phone size={14}/> 拨打电话
                            </button>
                            <button className="flex-1 bg-iveco-primary text-white py-1.5 rounded text-sm hover:bg-iveco-secondary flex items-center justify-center gap-1">
                                <Navigation size={14}/> 导航前往
                            </button>
                        </div>
                    </div>
                ))}
                {filteredDealers.length === 0 && (
                     <div className="text-center py-20 text-gray-400 flex flex-col items-center">
                         <MapPin size={48} className="mb-4 text-gray-300" />
                         <p>未找到符合条件的经销商</p>
                         <button onClick={() => {setSearchTerm(''); setSelectedCity('全部');}} className="mt-4 text-iveco-primary text-sm hover:underline">清除筛选条件</button>
                     </div>
                )}
            </div>

            {/* Map Area */}
            <div className="w-full lg:w-2/3 bg-white rounded-xl overflow-hidden shadow-md border border-gray-200 relative h-full">
                <div ref={mapContainerRef} className="w-full h-full z-0" style={{ minHeight: '400px' }}></div>
                
                {/* Map Legend/Overlay */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg shadow-md z-[1000] text-xs space-y-2 pointer-events-none">
                     <div className="flex items-center gap-2">
                         <span className="w-3 h-3 rounded-full bg-iveco-primary border border-white shadow-sm"></span>
                         <span className="text-gray-700">普通经销商</span>
                     </div>
                     <div className="flex items-center gap-2">
                         <span className="w-3 h-3 rounded-full bg-iveco-accent border border-white shadow-sm"></span>
                         <span className="text-gray-700">当前选中</span>
                     </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Dealers;
