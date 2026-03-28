import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../AuthProvider';
import { Testimony as TestimonyType } from '../types';
import { Heart, Send, User, CheckCircle2, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

export const Testimony: React.FC = () => {
  const { user } = useAuth();
  const [testimonies, setTestimonies] = useState<TestimonyType[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'testimonies'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TestimonyType));
      setTestimonies(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'testimonies');
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      const newTestimony: TestimonyType = {
        uid: user.uid,
        authorName: user.displayName || '익명',
        title,
        content,
        createdAt: Date.now(),
      };

      await addDoc(collection(db, 'testimonies'), newTestimony);
      setSubmitted(true);
      setTitle('');
      setContent('');
      setTimeout(() => {
        setSubmitted(false);
        setShowForm(false);
      }, 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'testimonies');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif text-white drop-shadow-lg">간증</h1>
        <p className="text-white/90 max-w-2xl mx-auto font-light drop-shadow-md">
          회복된 이야기와 기도 응답 사례를 나누어주세요.<br />
          당신의 이야기가 누군가에게는 새로운 희망이 됩니다.
        </p>
        {!showForm && user && (
          <button
            onClick={() => setShowForm(true)}
            className="mt-8 px-8 py-3 bg-white text-stone-900 rounded-full font-medium hover:bg-stone-50 transition-all shadow-xl"
          >
            나의 이야기 나누기
          </button>
        )}
      </div>

      {showForm && (
        <div className="max-w-2xl mx-auto bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-6 animate-in slide-in-from-top duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-serif italic text-stone-900">간증 작성하기</h2>
            <button onClick={() => setShowForm(false)} className="text-stone-500 hover:text-stone-800">취소</button>
          </div>

          {submitted ? (
            <div className="p-12 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
              <h3 className="text-xl font-serif italic text-stone-900">간증이 등록되었습니다</h3>
              <p className="text-stone-600">당신의 귀한 나눔에 감사드립니다.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-800 ml-2">제목</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                  placeholder="간증 제목을 입력해주세요"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-800 ml-2">내용</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={8}
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none backdrop-blur-sm"
                  placeholder="하나님께서 당신의 삶에 행하신 일들을 들려주세요"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold hover:bg-stone-700 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-5 h-5" /> 간증 등록하기
              </button>
            </form>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {loading ? (
          [1, 2].map(i => (
            <div key={i} className="h-64 bg-white/40 backdrop-blur-md rounded-[40px] animate-pulse border border-white/20" />
          ))
        ) : testimonies.length > 0 ? (
          testimonies.map((test) => (
            <div key={test.id} className="bg-white/60 backdrop-blur-md p-8 rounded-[40px] border border-white/40 shadow-xl space-y-6 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <User className="w-6 h-6 text-stone-500" />
                </div>
                <div>
                  <p className="font-bold text-stone-900">{test.authorName}</p>
                  <p className="text-xs text-stone-500">{format(test.createdAt, 'yyyy. MM. dd', { locale: ko })}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-stone-900">{test.title}</h3>
                <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap">{test.content}</p>
              </div>

              <div className="pt-6 border-t border-white/20">
                <div className="flex items-center gap-2 text-emerald-600">
                  <Heart className="w-4 h-4 fill-emerald-500/10" />
                  <span className="text-xs font-medium">은혜로운 간증입니다</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-32 bg-white/40 backdrop-blur-md rounded-[40px] border border-white/20 shadow-lg">
            <MessageCircle className="w-12 h-12 text-stone-400 mx-auto mb-4" />
            <p className="text-stone-600">아직 등록된 간증이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};
