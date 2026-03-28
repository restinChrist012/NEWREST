import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../AuthProvider';
import { PrayerRequest as PrayerRequestType } from '../types';
import { MessageCircle, Send, Lock, Globe, User, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

export const PrayerRequest: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<PrayerRequestType[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [name, setName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'prayerRequests'),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PrayerRequestType));
      setRequests(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'prayerRequests');
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const newRequest: PrayerRequestType = {
        name: name || '익명',
        title,
        content,
        isPublic,
        status: 'waiting',
        createdAt: Date.now(),
      };

      if (user?.uid) {
        newRequest.uid = user.uid;
      }
      if (email) {
        newRequest.email = email;
      }

      await addDoc(collection(db, 'prayerRequests'), newRequest);
      setSubmitted(true);
      setTitle('');
      setContent('');
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err: any) {
      // Log for system diagnosis
      try {
        handleFirestoreError(err, OperationType.CREATE, 'prayerRequests');
      } catch (jsonErr: any) {
        // Display user-friendly message from the formatted error
        console.error(jsonErr);
        let msg = '기도 요청 중 오류가 발생했습니다.';
        try {
          const parsed = JSON.parse(jsonErr.message);
          if (parsed.error?.includes('permission')) msg = '권한이 없습니다. 로그인 상태를 확인해주세요.';
        } catch (e) {}
        setError(msg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif text-white drop-shadow-lg">기도 요청</h1>
        <p className="text-white/90 max-w-2xl mx-auto font-light drop-shadow-md">
          당신의 이야기를 들려주세요. 우리는 판단하지 않습니다. 오직 함께 기도합니다.
          지금 이 순간, 하나님은 당신의 목소리를 기다리고 계십니다.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Form Section */}
        <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-8 h-fit sticky top-24">
          <div className="space-y-2">
            <h2 className="text-2xl font-serif italic text-stone-900">기도 제목을 적어주세요</h2>
            <p className="text-stone-600 text-sm">익명으로도 가능하며, 비공개 요청은 중보기도팀만 확인합니다.</p>
          </div>

          {error && (
            <div className="p-4 bg-emerald-50/60 backdrop-blur-sm text-emerald-700 text-sm rounded-2xl border border-emerald-100/40">
              {error}
            </div>
          )}

          {submitted ? (
            <div className="p-12 text-center space-y-4 animate-in fade-in zoom-in duration-500">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-serif italic text-stone-800">기도 요청이 전달되었습니다</h3>
              <p className="text-stone-500">우리가 함께 마음을 모아 기도하겠습니다.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700 ml-2">이름 (익명 가능)</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                    placeholder="익명"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700 ml-2">이메일 (선택)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                    placeholder="example@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700 ml-2">제목</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                  placeholder="기도 제목을 입력해주세요"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700 ml-2">내용</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none backdrop-blur-sm"
                  placeholder="기도하고 싶은 내용을 자유롭게 적어주세요"
                />
              </div>

              <div className="flex items-center gap-6 p-4 bg-white/40 rounded-2xl border border-white/20 backdrop-blur-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    checked={isPublic}
                    onChange={() => setIsPublic(true)}
                    className="w-4 h-4 text-stone-800 focus:ring-stone-800"
                  />
                  <Globe className="w-4 h-4 text-stone-500" />
                  <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">공개 (모두와 함께)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    checked={!isPublic}
                    onChange={() => setIsPublic(false)}
                    className="w-4 h-4 text-stone-800 focus:ring-stone-800"
                  />
                  <Lock className="w-4 h-4 text-stone-500" />
                  <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">비공개 (중보기도팀만)</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold hover:bg-stone-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? '보내는 중...' : <><Send className="w-5 h-5" /> 기도 요청 보내기</>}
              </button>
            </form>
          )}
        </div>

        {/* List Section */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif italic text-stone-800">함께 기도하는 제목들</h2>
            <span className="text-stone-400 text-sm">{requests.length}개의 기도 제목</span>
          </div>

          <div className="space-y-6">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-32 bg-white/40 rounded-3xl animate-pulse" />
                ))}
              </div>
            ) : requests.length > 0 ? (
              requests.map((req) => (
                <div key={req.id} className="bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white/40 shadow-lg space-y-4 hover:shadow-xl transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/40 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-stone-500" />
                      </div>
                      <div>
                        <p className="font-medium text-stone-900">{req.name}</p>
                        <p className="text-xs text-stone-500">{format(req.createdAt, 'yyyy. MM. dd', { locale: ko })}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      req.status === 'done' ? 'bg-emerald-100/80 text-emerald-700' :
                      req.status === 'in-progress' ? 'bg-blue-100/80 text-blue-700' :
                      'bg-white/40 text-stone-600'
                    }`}>
                      {req.status === 'done' ? '기도 완료' : req.status === 'in-progress' ? '기도 중' : '대기 중'}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-stone-900">{req.title}</h3>
                    <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap">{req.content}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white/40 backdrop-blur-md rounded-[40px] border border-white/20 shadow-xl">
                <MessageCircle className="w-12 h-12 text-stone-400 mx-auto mb-4" />
                <p className="text-stone-600">아직 공개된 기도 제목이 없습니다.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
