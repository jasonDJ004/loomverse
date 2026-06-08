import { Routes, Route, Link } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import heroImg from './assets/hero_new.png';
import product1 from './assets/product1.png';
import product2 from './assets/product2.png';
import Auth from './Auth';
import AdminPanel from './AdminPanel';

const shopProducts = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `LoomVerse Collection ${i + 1}`,
  price: (Math.random() * 2000 + 500).toFixed(2), // Prices in rupees, e.g. 500 to 2500
  image: `https://picsum.photos/seed/loomverse${i}/400/400`,
}));

function App() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF9F6] text-[#5C4033]">
      <header className="p-4 border-b border-[#8B4513]/20 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link to="/">
          <h1 className="text-2xl font-bold tracking-wider uppercase">LoomVerse</h1>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/shop" className="text-sm font-medium hover:text-[#8B4513] transition-colors">Shop</Link>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Welcome, {user.name}</span>
              <button onClick={logout} className="text-sm font-medium hover:text-[#8B4513] transition-colors">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="text-sm font-medium hover:text-[#8B4513] transition-colors cursor-pointer">Login / Register</Link>
          )}
        </nav>
      </header>

      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/login" element={<Auth isLoginDefault={true} />} />
          <Route path="/register" element={<Auth isLoginDefault={false} />} />
          <Route path="/" element={
            <div className="flex flex-col w-full">
              {/* Hero Section */}
              <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
                <img src={heroImg} alt="LoomVerse Hero" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h2 className="text-4xl md:text-6xl font-light mb-4 tracking-wider uppercase">Welcome to LoomVerse</h2>
                    <p className="text-lg md:text-xl font-light mb-8 opacity-90">Discover the finest woven artisan fabrics.</p>
                    <Link to="/shop" className="px-8 py-3 bg-white text-[#5C4033] hover:bg-[#FAF9F6] transition-colors font-medium tracking-wide uppercase text-sm">
                      Shop Collection
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Featured Section */}
              <div className="py-20 px-6 max-w-7xl mx-auto w-full">
                <h3 className="text-2xl font-light tracking-widest text-center uppercase mb-12">Featured Pieces</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="group cursor-pointer">
                    <div className="overflow-hidden bg-white mb-4 shadow-sm h-[400px]">
                      <img src={product1} alt="Artisan Scarf" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="font-medium">Artisan Scarf</span>
                      <span className="text-[#8B4513]">₹2500.00</span>
                    </div>
                  </div>
                  <div className="group cursor-pointer">
                    <div className="overflow-hidden bg-white mb-4 shadow-sm h-[400px]">
                      <img src={product2} alt="Premium Tote" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="font-medium">Premium Woven Tote</span>
                      <span className="text-[#8B4513]">₹4200.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          } />
          <Route path="/shop" element={
            <div className="py-16 px-6 max-w-7xl mx-auto w-full">
              <h2 className="text-3xl font-light tracking-widest uppercase mb-12 text-center">Shop All</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {shopProducts.map((product) => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="overflow-hidden bg-white mb-4 shadow-sm aspect-square">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex justify-between items-center px-1">
                      <span className="font-medium">{product.name}</span>
                      <span className="text-[#8B4513]">₹{product.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          } />
        </Routes>
      </main>
      
      <footer className="py-10 text-center text-sm opacity-60 border-t border-[#8B4513]/10">
        <p>&copy; 2026 LoomVerse. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
