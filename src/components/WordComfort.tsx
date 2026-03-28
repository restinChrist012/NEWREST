import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Meditation } from '../types';
import { Quote, BookOpen, Heart, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

export const WordComfort: React.FC = () => {
  const [meditations, setMeditations] = useState<Meditation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'meditations'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Meditation));
      setMeditations(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'meditations');
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif text-white drop-shadow-lg">말씀과 위로</h1>
        <p className="text-white/90 max-w-2xl mx-auto font-light drop-shadow-md">
          당신의 상황은 끝이 아닙니다. 하나님은 여전히 일하고 계십니다.<br />
          오늘 당신에게 주시는 생명의 말씀을 묵상해보세요.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-[400px] bg-white/40 backdrop-blur-md rounded-[40px] animate-pulse border border-white/20" />
          ))
        ) : meditations.length > 0 ? (
          meditations.map((med) => (
            <div key={med.id} className="bg-white/60 backdrop-blur-md p-8 rounded-[40px] border border-white/40 shadow-xl space-y-6 flex flex-col hover:shadow-2xl transition-all duration-300 group">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-white/40 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-stone-500" />
                </div>
                <span className="text-xs text-stone-500 font-medium">{format(med.createdAt, 'yyyy. MM. dd', { locale: ko })}</span>
              </div>
              
              <div className="space-y-4 flex-grow">
                <h3 className="text-xl font-bold text-stone-900">{med.title}</h3>
                <div className="p-4 bg-white/40 rounded-2xl border-l-4 border-stone-800 italic text-stone-700 text-sm backdrop-blur-sm">
                  <Quote className="w-4 h-4 text-stone-400 mb-2 rotate-180" />
                  {med.verse}
                </div>
                <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-wrap">{med.content}</p>
              </div>

              <div className="pt-6 border-t border-white/20 flex items-center justify-between">
                <span className="text-xs text-stone-500">작성자: {med.author}</span>
                <Heart className="w-4 h-4 text-emerald-500 fill-emerald-500/10" />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-32 bg-white/40 backdrop-blur-md rounded-[40px] border border-white/20 shadow-lg">
            <BookOpen className="w-12 h-12 text-stone-400 mx-auto mb-4" />
            <p className="text-stone-600">아직 등록된 말씀이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};
