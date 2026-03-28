import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, deleteDoc, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../AuthProvider';
import { PrayerRequest, PrayerReservation, PrayerStatus, ReservationStatus, Meditation } from '../types';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { MessageCircle, Calendar, BookOpen, CheckCircle2, XCircle, Trash2, Plus, Clock, User, Phone, Video, MessageSquare, Globe, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export const AdminDashboard: React.FC = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'requests' | 'reservations' | 'meditations'>('requests');
  const [requests, setRequests] = useState<PrayerRequest[]>([]);
  const [reservations, setReservations] = useState<PrayerReservation[]>([]);
  const [meditations, setMeditations] = useState<Meditation[]>([]);
  const [loading, setLoading] = useState(true);

  // Meditation Form
  const [showMedForm, setShowMedForm] = useState(false);
  const [medTitle, setMedTitle] = useState('');
  const [medVerse, setMedVerse] = useState('');
  const [medContent, setMedContent] = useState('');
  const [medAuthor, setMedAuthor] = useState('관리자');

  useEffect(() => {
    if (!isAdmin) return;

    const unsubRequests = onSnapshot(query(collection(db, 'prayerRequests'), orderBy('createdAt', 'desc')), (snapshot) => {
      setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PrayerRequest)));
    });

    const unsubReservations = onSnapshot(query(collection(db, 'prayerReservations'), orderBy('createdAt', 'desc')), (snapshot) => {
      setReservations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PrayerReservation)));
    });

    const unsubMeditations = onSnapshot(query(collection(db, 'meditations'), orderBy('createdAt', 'desc')), (snapshot) => {
      setMeditations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Meditation)));
      setLoading(false);
    });

    return () => {
      unsubRequests();
      unsubReservations();
      unsubMeditations();
    };
  }, [isAdmin]);

  const updateRequestStatus = async (id: string, status: PrayerStatus) => {
    try {
      await updateDoc(doc(db, 'prayerRequests', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'prayerRequests');
    }
  };

  const updateReservationStatus = async (id: string, status: ReservationStatus) => {
    try {
      await updateDoc(doc(db, 'prayerReservations', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'prayerReservations');
    }
  };

  const handleAddMeditation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'meditations'), {
        title: medTitle,
        verse: medVerse,
        content: medContent,
        author: medAuthor,
        createdAt: Date.now(),
      });
      setShowMedForm(false);
      setMedTitle('');
      setMedVerse('');
      setMedContent('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'meditations');
    }
  };

  const deleteItem = async (collectionName: string, id: string) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, collectionName);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4 bg-white/60 backdrop-blur-xl p-12 rounded-[40px] border border-white/40 shadow-2xl">
          <Lock className="w-12 h-12 text-stone-400 mx-auto" />
          <h2 className="text-2xl font-serif italic text-stone-900">접근 권한이 없습니다</h2>
          <p className="text-stone-600">관리자 계정으로 로그인해주세요.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-serif text-stone-900">관리자 대시보드</h1>
          <p className="text-stone-600 font-light">기도 요청과 예약을 관리하고 말씀을 등록하세요.</p>
        </div>

        <div className="flex bg-white/40 backdrop-blur-md p-1 rounded-2xl border border-white/20 shadow-sm">
          <button
            onClick={() => setActiveTab('requests')}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-medium transition-all",
              activeTab === 'requests' ? "bg-stone-800 text-white shadow-lg" : "text-stone-600 hover:text-stone-900"
            )}
          >
            <MessageCircle className="w-4 h-4" /> 기도 요청
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-medium transition-all",
              activeTab === 'reservations' ? "bg-stone-800 text-white shadow-lg" : "text-stone-600 hover:text-stone-900"
            )}
          >
            <Calendar className="w-4 h-4" /> 기도 예약
          </button>
          <button
            onClick={() => setActiveTab('meditations')}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-medium transition-all",
              activeTab === 'meditations' ? "bg-stone-800 text-white shadow-lg" : "text-stone-600 hover:text-stone-900"
            )}
          >
            <BookOpen className="w-4 h-4" /> 말씀 관리
          </button>
        </div>
      </div>

      {activeTab === 'requests' && (
        <div className="space-y-8">
          {/* Request Status Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-stone-500" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">대기 중</p>
                <p className="text-2xl font-bold text-stone-900">
                  {requests.filter(r => r.status === 'waiting').length}
                </p>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100/40 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">기도 중</p>
                <p className="text-2xl font-bold text-stone-900">
                  {requests.filter(r => r.status === 'in-progress').length}
                </p>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100/40 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">기도 완료</p>
                <p className="text-2xl font-bold text-stone-900">
                  {requests.filter(r => r.status === 'done').length}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {requests.map((req) => (
              <div key={req.id} className="bg-white/60 backdrop-blur-md p-8 rounded-[40px] border border-white/40 shadow-xl space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-stone-500" />
                    </div>
                    <div>
                      <p className="font-bold text-stone-900 flex items-center gap-2">
                        {req.name} 
                        {req.isPublic ? <Globe className="w-3 h-3 text-stone-500" /> : <Lock className="w-3 h-3 text-stone-400" />}
                      </p>
                      <p className="text-xs text-stone-500">{format(req.createdAt, 'yyyy. MM. dd HH:mm', { locale: ko })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={req.status}
                      onChange={(e) => updateRequestStatus(req.id!, e.target.value as PrayerStatus)}
                      className="text-xs font-medium px-3 py-1 rounded-full border border-white/20 bg-white/40 focus:outline-none backdrop-blur-sm"
                    >
                      <option value="waiting">대기 중</option>
                      <option value="in-progress">기도 중</option>
                      <option value="done">기도 완료</option>
                    </select>
                    <button onClick={() => deleteItem('prayerRequests', req.id!)} className="p-2 text-stone-400 hover:text-emerald-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-stone-900">{req.title}</h3>
                  <p className="text-stone-700 leading-relaxed whitespace-pre-wrap">{req.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reservations' && (
        <div className="space-y-8">
          {/* Reservation Status Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100/40 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">예약됨</p>
                <p className="text-2xl font-bold text-stone-900">
                  {reservations.filter(r => r.status === 'booked').length}
                </p>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100/40 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">완료</p>
                <p className="text-2xl font-bold text-stone-900">
                  {reservations.filter(r => r.status === 'done').length}
                </p>
              </div>
            </div>
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-stone-100/40 rounded-full flex items-center justify-center">
                <XCircle className="w-6 h-6 text-stone-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-widest">취소</p>
                <p className="text-2xl font-bold text-stone-900">
                  {reservations.filter(r => r.status === 'cancelled').length}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {reservations.map((res) => (
              <div key={res.id} className="bg-white/60 backdrop-blur-md p-8 rounded-[40px] border border-white/40 shadow-xl space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
                      {res.method === 'online' ? <Video className="w-6 h-6 text-stone-500" /> : <MessageSquare className="w-6 h-6 text-stone-500" />}
                    </div>
                    <div>
                      <p className="font-bold text-stone-900">{res.name}</p>
                      <p className="text-xs text-stone-500 flex items-center gap-2">
                        <Phone className="w-3 h-3" /> {res.contact}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={res.status}
                      onChange={(e) => updateReservationStatus(res.id!, e.target.value as ReservationStatus)}
                      className="text-xs font-medium px-3 py-1 rounded-full border border-white/20 bg-white/40 focus:outline-none backdrop-blur-sm"
                    >
                      <option value="booked">예약됨</option>
                      <option value="done">완료</option>
                      <option value="cancelled">취소</option>
                    </select>
                    <button onClick={() => deleteItem('prayerReservations', res.id!)} className="p-2 text-stone-400 hover:text-emerald-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/40 rounded-2xl border border-white/20 backdrop-blur-sm">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-stone-500">날짜</p>
                    <p className="text-sm font-medium">{format(new Date(res.date), 'yyyy. MM. dd', { locale: ko })}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-stone-500">시간</p>
                    <p className="text-sm font-medium">{res.time}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-stone-500">방식</p>
                    <p className="text-sm font-medium">{res.method === 'online' ? '온라인' : '중보기도'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-stone-500">등록일</p>
                    <p className="text-sm font-medium">{format(res.createdAt, 'MM. dd HH:mm')}</p>
                  </div>
                </div>
                <p className="text-stone-700 text-sm leading-relaxed">{res.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'meditations' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-serif italic text-stone-900">말씀 목록</h2>
            <button
              onClick={() => setShowMedForm(true)}
              className="flex items-center gap-2 px-6 py-2 bg-stone-800 text-white rounded-full text-sm font-medium hover:bg-stone-700 transition-all shadow-lg"
            >
              <Plus className="w-4 h-4" /> 말씀 추가
            </button>
          </div>

          {showMedForm && (
            <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] border border-white/40 shadow-2xl space-y-6 animate-in slide-in-from-top duration-500">
              <h3 className="text-xl font-serif italic text-stone-900">새 말씀 등록</h3>
              <form onSubmit={handleAddMeditation} className="space-y-4">
                <input
                  type="text"
                  placeholder="제목"
                  value={medTitle}
                  onChange={(e) => setMedTitle(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                />
                <input
                  type="text"
                  placeholder="성경 구절 (예: 마태복음 11:28)"
                  value={medVerse}
                  onChange={(e) => setMedVerse(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                />
                <textarea
                  placeholder="묵상 내용"
                  value={medContent}
                  onChange={(e) => setMedContent(e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none backdrop-blur-sm"
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowMedForm(false)}
                    className="px-6 py-2 text-stone-600 hover:text-stone-900"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-all shadow-lg"
                  >
                    등록하기
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meditations.map((med) => (
              <div key={med.id} className="bg-white/60 backdrop-blur-md p-6 rounded-[32px] border border-white/40 shadow-xl space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-stone-900">{med.title}</h3>
                  <button onClick={() => deleteItem('meditations', med.id!)} className="text-stone-400 hover:text-emerald-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-stone-600 italic">{med.verse}</p>
                <p className="text-stone-700 text-sm line-clamp-3">{med.content}</p>
                <p className="text-[10px] text-stone-500">{format(med.createdAt, 'yyyy. MM. dd')}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
