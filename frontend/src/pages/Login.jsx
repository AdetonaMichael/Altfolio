import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { icon, logo_auth } from '../../public';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role) => {
    setLoading(true);
    try {
      const credentials = {
        admin: { email: 'admin@altfolio.com', password: 'password123' },
        viewer: { email: 'viewer@altfolio.com', password: 'password123' }
      };
      await login(credentials[role].email, credentials[role].password);
      toast.success('Demo login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-white flex overflow-hidden">
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 flex-col">
        <div 
          className="flex-1 bg-cover bg-center relative"
          style={{
            backgroundImage: 'url("https://cdn.pixabay.com/photo/2017/07/08/06/48/sa-rapita-2483668_960_720.jpg")',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="h-1/4 bg-gray-900 p-8 flex flex-col justify-center">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
               <img src={icon} alt="ALTFolio Logo" className="h-10 rounded-full" />
            </div>
            <h1 className="text-4xl font-bold text-white">ALTFolio</h1>
          </div>
          <p className="text-base text-gray-300 leading-relaxed my-4">
            Your comprehensive platform for managing alternative investments with precision, clarity, and real-time insights.
          </p>
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">Track portfolio performance in real-time</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">Advanced analytics and insights</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">Enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6 text-center">
            <div className="inline-flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                <img src={logo_auth} alt="ALTFolio Logo" className=" lg:hidden text-center" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Altfolio</h1>
            </div>
            <p className="text-gray-600 text-sm ">Alternative Investments Tracker</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Welcome back</h2>
            <p className="text-gray-600 text-sm mb-6">Sign in to continue to your account</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1.5 text-left">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition text-gray-900"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-1.5 text-left">
                  Password
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition text-gray-900"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div className="text-right mt-2">
                  <Link to="/forgot-password" className="text-sm text-gray-600 hover:text-gray-900 transition">
                    Forgot password?
                  </Link>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleDemoLogin('admin')}
                disabled={loading}
                className="bg-white border-2 border-gray-900 hover:bg-gray-50 text-gray-900 font-medium py-2.5 px-4 rounded-lg transition duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed text-sm"
              >
                Demo Admin
              </button>
              <button
                onClick={() => handleDemoLogin('viewer')}
                disabled={loading}
                className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed text-sm"
              >
                Demo Viewer
              </button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Don't have an account?</span>
              </div>
            </div>

            <Link
              to="/register"
              className="w-full block text-center bg-white border-2 border-gray-900 hover:bg-gray-50 text-gray-900 font-medium py-2.5 px-4 rounded-lg transition duration-200"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}