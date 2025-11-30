import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { icon } from '../../public';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email address is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
      toast.success('Password reset link sent to your email!');
    } catch (err) {
      const message = err.response?.data?.message || 'An error occurred. Please try again.';
      setError(message);
      toast.error(message);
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
            backgroundImage: 'url("https://cdn.pixabay.com/photo/2018/01/23/03/39/handshake-3100563_1280.jpg")',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="h-1/4 bg-gray-900 p-8 flex flex-col justify-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <img src={icon} alt="ALTFolio Logo" className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold text-white">ALTFolio</h1>
          </div>
          <p className="text-base text-gray-300 leading-relaxed mb-4">
            Reset your password and regain access to your investment portfolio.
          </p>
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">Secure password recovery</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">Quick account access</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 flex-shrink-0"></div>
              <p className="text-gray-400 text-xs">24/7 support available</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-white">📊</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">ALTFolio</h1>
            </div>
            <p className="text-gray-600 text-sm mt-1">Alternative Investments Tracker</p>
          </div>

          <div>
            {!submitted ? (
              <>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">Forgot password?</h2>
                <p className="text-gray-600 text-sm mb-6">
                  No problem. Enter your email address and we'll send you instructions to reset your password.
                </p>

                {error && (
                  <div className="mb-4 p-3 bg-red-50  text-red-700 text-sm rounded">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition text-gray-900"
                        placeholder="john.doe@example.com"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gray-900 hover:bg-gray-800 disabled:bg-gray-600 text-white font-medium py-2.5 px-4 rounded-lg transition duration-200"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </form>

                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 mt-6 text-gray-600 hover:text-gray-900 transition font-medium text-sm"
                >
                  <ArrowLeft size={16} />
                  Back to Sign In
                </Link>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail size={32} className="text-green-600" />
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-900 mb-2 text-center">Check your email</h2>
                <p className="text-gray-600 text-sm text-center mb-6">
                  We've sent a password reset link to <span className="font-medium">{email}</span>.
                  Click the link in the email to reset your password.
                </p>

                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <p className="text-xs text-gray-600 text-center">
                    Didn't receive the email? Check your spam folder or try another email address.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setEmail('');
                    setError('');
                  }}
                  className="w-full bg-white border-2 border-gray-900 hover:bg-gray-50 text-gray-900 font-medium py-2.5 px-4 rounded-lg transition duration-200 mb-3"
                >
                  Try another email
                </button>

                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-gray-600 hover:text-gray-900 transition font-medium text-sm"
                >
                  <ArrowLeft size={16} />
                  Back to Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
