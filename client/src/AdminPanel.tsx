import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { Users, ShoppingBag, TrendingUp, Settings, Bell, Menu, X, Package, BarChart3, Database } from 'lucide-react';
import { useAuthStore } from './store/authStore';

// 3D Animated Widget Component
const AnimatedWidget = ({ position, color, distort }: { position: [number, number, number], color: string, distort?: boolean }) => {
  return (
    <mesh position={position}>
      {distort ? (
        <Sphere args={[1, 100, 200]} scale={1.2}>
          <MeshDistortMaterial color={color} attach="material" distort={0.5} speed={2} roughness={0.2} />
        </Sphere>
      ) : (
        <Box args={[1.5, 1.5, 1.5]}>
          <meshStandardMaterial color={color} wireframe />
        </Box>
      )}
    </mesh>
  );
};

export default function AdminPanel() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { title: 'Total Revenue', value: '₹124,500', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Active Users', value: '1,240', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Total Orders', value: '845', icon: ShoppingBag, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Products', value: '120', icon: Package, color: 'text-orange-400', bg: 'bg-orange-400/10' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex h-screen w-full bg-[#0F172A] text-slate-200 overflow-hidden font-sans selection:bg-purple-500/30">
      
      {/* Sidebar */}
      <aside className={`fixed lg:relative z-40 transition-all duration-300 ease-in-out h-full flex flex-col bg-[#1E293B] border-r border-slate-700/50 shadow-2xl backdrop-blur-xl ${isSidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full lg:w-20 lg:translate-x-0'}`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          {isSidebarOpen && <span className="text-xl font-bold tracking-wider uppercase bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent">Loom Admin</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'users', label: 'Users & Roles', icon: Users },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'orders', label: 'Orders', icon: ShoppingBag },
            { id: 'system', label: 'System Logs', icon: Database },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center ${isSidebarOpen ? 'justify-start px-4' : 'justify-center'} py-3 rounded-xl transition-all duration-200 group ${activeTab === item.id ? 'bg-gradient-to-r from-purple-500/20 to-transparent text-purple-400 border-l-2 border-purple-400' : 'hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'animate-pulse' : 'opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-transform'} />
              {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Background 3D Canvas */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Suspense fallback={null}>
              <AnimatedWidget position={[-2, 1, -2]} color="#8b5cf6" distort />
              <AnimatedWidget position={[3, -1, -3]} color="#10b981" />
              <AnimatedWidget position={[0, -2, -5]} color="#f97316" distort />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Suspense>
          </Canvas>
        </div>

        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#1E293B]/80 backdrop-blur-md border-b border-slate-700/50 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white">
              <Menu size={20} />
            </button>
            <h2 className="text-xl font-medium tracking-wide capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-emerald-400 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                {user?.name?.[0] || 'A'}
              </div>
              <div className="hidden sm:block text-sm">
                <p className="font-medium text-white">{user?.name || 'Super Admin'}</p>
                <p className="text-xs text-slate-400">{user?.role || 'System Architecture'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 z-10 relative custom-scrollbar">
          
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-[#1E293B]/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl hover:bg-[#1E293B]/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] hover:-translate-y-1 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{stat.title}</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon size={24} />
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <TrendingUp size={14} /> +12.5%
                  </span>
                  <span className="text-slate-500 ml-2">vs last month</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts & Tables Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#1E293B]/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl min-h-[400px] flex flex-col justify-center items-center text-slate-500">
              <BarChart3 size={48} className="mb-4 opacity-50" />
              <p className="text-lg">Real-time Revenue Visualization</p>
              <p className="text-sm opacity-70">Interactive chart module will mount here</p>
            </div>
            <div className="bg-[#1E293B]/60 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl min-h-[400px]">
              <h3 className="text-lg font-medium mb-4 text-white">Recent Security Logs</h3>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-700/50">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">Admin login successful</p>
                      <p className="text-xs text-slate-500">IP: 192.168.1.{i} • Just now</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
