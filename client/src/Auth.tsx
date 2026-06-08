import { useState } from 'react';
import { useAuthStore } from './store/authStore';
import { useNavigate } from 'react-router-dom';

export default function Auth({ isLoginDefault = true }) {
  const [isLogin, setIsLogin] = useState(isLoginDefault);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth success for now to clear errors and allow the user to test the UI
    setAuth({ id: '1', email, name: isLogin ? 'User' : name, role: 'user' }, 'fake-token');
    navigate('/');
  };

  return (
    <div className="flex-1 flex items-center justify-center py-20 px-6">
      <div className="w-full max-w-md bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-light tracking-widest text-center uppercase mb-8">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-[#5C4033] mb-2" htmlFor="name">Full Name</label>
              <input 
                id="name"
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#8B4513]/20 px-4 py-3 focus:outline-none focus:border-[#8B4513] transition-colors"
                placeholder="John Doe"
                required={!isLogin}
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-[#5C4033] mb-2" htmlFor="email">Email Address</label>
            <input 
              id="email"
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#8B4513]/20 px-4 py-3 focus:outline-none focus:border-[#8B4513] transition-colors"
              placeholder="you@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#5C4033] mb-2" htmlFor="password">Password</label>
            <input 
              id="password"
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#8B4513]/20 px-4 py-3 focus:outline-none focus:border-[#8B4513] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-[#5C4033] text-white py-4 font-medium tracking-wide uppercase text-sm hover:bg-[#8B4513] transition-colors"
          >
            {isLogin ? 'Sign In' : 'Register'}
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm">
          <span className="opacity-70">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="font-medium hover:text-[#8B4513] transition-colors underline underline-offset-4"
          >
            {isLogin ? 'Register here' : 'Sign in here'}
          </button>
        </div>
      </div>
    </div>
  );
}
