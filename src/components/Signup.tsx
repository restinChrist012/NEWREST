import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';
import { Mail, Lock, User, UserPlus, Heart } from 'lucide-react';

export const Signup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName });
      navigate('/');
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('이미 사용 중인 이메일입니다.');
      } else if (err.code === 'auth/weak-password') {
        setError('비밀번호는 최소 6자 이상이어야 합니다.');
      } else {
        setError('회원가입 중 오류가 발생했습니다.');
      }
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
          <h2 className="text-3xl font-serif text-stone-900">회원가입</h2>
          <p className="text-stone-600 font-light">함께 기도의 자리에 동참해주세요</p>
        </div>

        {error && (
          <div className="p-4 bg-emerald-50/60 backdrop-blur-sm text-emerald-700 text-sm rounded-2xl border border-emerald-100/40">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-stone-800 ml-2">이름</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 transition-all backdrop-blur-sm"
                placeholder="홍길동"
              />
            </div>
          </div>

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
            {loading ? '가입 중...' : <><UserPlus className="w-5 h-5" /> 회원가입</>}
          </button>
        </form>

        <p className="text-center text-stone-600 text-sm">
          이미 계정이 있으신가요?{' '}
          <Link to="/login" className="text-stone-900 font-bold hover:underline">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
};
