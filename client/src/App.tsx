import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

function App() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF9F6] text-[#5C4033]">
      <header className="p-4 border-b border-[#8B4513]/20 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold tracking-wider uppercase">LoomVerse</h1>
        <nav>
          {user ? (
            <span className="text-sm font-medium">Welcome, {user.name}</span>
          ) : (
            <span className="text-sm font-medium">Login / Register</span>
          )}
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <Routes>
          <Route path="/" element={<h2 className="text-3xl font-light">Welcome to LoomVerse</h2>} />
          {/* Add more routes here */}
        </Routes>
      </main>
    </div>
  );
}

export default App;
