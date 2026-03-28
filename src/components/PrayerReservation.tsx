import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../AuthProvider';
import { PrayerReservation as PrayerReservationType, PrayerMethod } from '../types';
import { Calendar as CalendarIcon, Clock, Phone, Video, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { format, addDays, isBefore, startOfToday } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '../lib/utils';

export const PrayerReservation: React.FC = () => {
  const { user } = useAuth();
  const [date, setDate] = useState<Date>(addDays(new Date(), 1));
  const [time, setTime] = useState('10:00');
  const [method, setMethod] = useState<PrayerMethod>('online');
  const [name, setName] = useState(user?.displayName || '');
  const [contact, setContact] = useState('');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timeSlots = [
    '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '19:00', '20:00'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!date) throw new Error('날짜를 선택해주세요.');
      
      const newReservation: PrayerReservationType = {
        name: name || '익명',
        contact,
        date: date.toISOString(),
        time,
        method,
        content,
        status: 'booked',
        createdAt: Date.now(),
      };

      if (user?.uid) {
        newReservation.uid = user.uid;
      }

      await addDoc(collection(db, 'prayerReservations'), newReservation);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      // Log for system diagnosis
      try {
        handleFirestoreError(err, OperationType.CREATE, 'prayerReservations');
      } catch (jsonErr: any) {
        // Display user-friendly message from the formatted error
        console.error(jsonErr);
        let msg = '예약 중 오류가 발생했습니다.';
        try {
          const parsed = JSON.parse(jsonErr.message);
          if (parsed.error?.includes('permission')) msg = '권한이 없습니다. 로그인 상태를 확인해주세요.';
        } catch (e) {}
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif text-white drop-shadow-lg">기도 예약</h1>
        <p className="text-white/90 max-w-2xl mx-auto font-light drop-shadow-md">
          혼자 견디지 마세요. 정해진 시간에 함께 기도해드립니다.
          당신을 위해 한 사람이 아닌, 하나님 앞에 함께 서겠습니다.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Calendar Section */}
        <div className="space-y-8">
          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <CalendarIcon className="w-6 h-6 text-stone-500" />
              <h2 className="text-2xl font-serif italic text-stone-900">날짜 선택</h2>
            </div>
            <div className="calendar-container">
              <Calendar
                onChange={(val) => setDate(val as Date)}
                value={date}
                minDate={addDays(new Date(), 1)}
                locale="ko-KR"
                className="w-full border-none font-sans"
              />
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-stone-500" />
              <h2 className="text-2xl font-serif italic text-stone-900">시간 선택</h2>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "py-3 rounded-2xl text-sm font-medium transition-all border",
                    time === slot 
                      ? "bg-stone-800 text-white border-stone-800 shadow-lg" 
                      : "bg-white/40 text-stone-700 border-white/20 hover:bg-white/60 backdrop-blur-sm"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white/40 space-y-8 h-fit">
          {submitted ? (
            <div className="p-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
              <CheckCircle2 className="w-20 h-20 text-emerald-400 mx-auto" />
              <div className="space-y-2">
                <h3 className="text-2xl font-serif italic text-stone-800">예약이 완료되었습니다</h3>
                <p className="text-stone-500">
                  {format(date, 'yyyy년 MM월 dd일', { locale: ko })} {time}에 <br />
                  함께 마음을 모아 기도하겠습니다.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-colors"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-serif italic text-stone-800">예약 정보 입력</h2>
                <p className="text-stone-500 text-sm">기도 방식과 연락처를 남겨주세요.</p>
              </div>

              {error && (
                <div className="p-4 bg-emerald-50/60 backdrop-blur-sm text-emerald-700 text-sm rounded-2xl border border-emerald-100/40">
                  {error}
                </div>
              )}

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
                  <label className="text-sm font-medium text-stone-700 ml-2">연락처 (이메일/전화)</label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 backdrop-blur-sm"
                    placeholder="010-0000-0000"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-stone-700 ml-2">기도 방식</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setMethod('online')}
                    className={cn(
                      "flex items-center justify-center gap-2 p-4 rounded-2xl border transition-all",
                      method === 'online' 
                        ? "bg-stone-800 text-white border-stone-800" 
                        : "bg-white/40 text-stone-700 border-white/20 hover:bg-white/60 backdrop-blur-sm"
                    )}
                  >
                    <Video className="w-4 h-4" />
                    <span className="text-sm font-medium">온라인 (Zoom/전화)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('silent')}
                    className={cn(
                      "flex items-center justify-center gap-2 p-4 rounded-2xl border transition-all",
                      method === 'silent' 
                        ? "bg-stone-800 text-white border-stone-800" 
                        : "bg-white/40 text-stone-700 border-white/20 hover:bg-white/60 backdrop-blur-sm"
                    )}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm font-medium">음성 없이 중보기도</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700 ml-2">요청 내용 (간단히)</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 resize-none backdrop-blur-sm"
                  placeholder="기도하고 싶은 내용을 간단히 적어주세요"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold hover:bg-stone-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? '예약 중...' : <><ArrowRight className="w-5 h-5" /> 기도 예약 확정하기</>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .calendar-container .react-calendar {
          width: 100%;
          border: none;
          background: transparent;
        }
        .calendar-container .react-calendar__navigation button {
          color: #1c1917;
          font-weight: 600;
        }
        .calendar-container .react-calendar__tile--active {
          background: #1c1917 !important;
          border-radius: 12px;
        }
        .calendar-container .react-calendar__tile--now {
          background: #f5f5f4;
          border-radius: 12px;
        }
        .calendar-container .react-calendar__tile:hover {
          background: #f5f5f4;
          border-radius: 12px;
        }
      `}</style>
    </div>
  );
};
