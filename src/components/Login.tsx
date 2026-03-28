import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { Mail, Lock, LogIn, Heart } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('이메일 또는 비밀번호가 올바르지 않습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err: any) {
      setError('구글 로그인 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-4">
          <Heart className="w-12 h-12 text-emerald-500 fill-emerald-500/10 mx-auto" />
          <h2 className="text-3xl font-serif text-stone-900">환영합니다</h2>
          <p className="text-stone-600 font-light">주님 안에 쉼터에 오신 것을 환영합니다</p>
        </div>

        {error && (
          <div className="p-4 bg-emerald-50/60 backdrop-blur-sm text-emerald-700 text-sm rounded-2xl border border-emerald-100/40">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-stone-800 ml-2">이메일</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 transition-all backdrop-blur-sm"
                placeholder="example@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-stone-800 ml-2">비밀번호</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 transition-all backdrop-blur-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold hover:bg-stone-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg"
          >
            {loading ? '로그인 중...' : <><LogIn className="w-5 h-5" /> 로그인</>}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/20"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-transparent text-stone-500">또는</span>
          </div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-4 bg-white/40 border border-white/20 text-stone-800 rounded-2xl font-medium hover:bg-white/60 transition-all flex items-center justify-center gap-3 backdrop-blur-sm shadow-sm"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          구글로 로그인하기
        </button>

        <p className="text-center text-stone-600 text-sm">
          계정이 없으신가요?{' '}
          <Link to="/signup" className="text-stone-900 font-bold hover:underline">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
};
