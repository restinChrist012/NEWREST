import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Calendar, ArrowRight, Quote } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-100/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-stone-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-white font-serif text-lg md:text-xl tracking-wide drop-shadow-md">
                지치셨나요? 더 이상 버티기 힘드신가요?
              </h2>
              <h1 className="text-4xl md:text-7xl font-serif text-white leading-tight drop-shadow-2xl">
                당신이 쉴 수 있는 <br />
                <span className="text-white">피난처가 여기 있습니다</span>
              </h1>
            </div>

            <p className="text-white text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              하나님은 지금도 당신을 기다리고 계십니다.<br />
              그리고 우리는 당신을 위해 기도합니다.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link
                to="/prayer-request"
                className="w-full sm:w-auto px-8 py-4 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-stone-200"
              >
                기도 요청하기
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/prayer-reservation"
                className="w-full sm:w-auto px-8 py-4 bg-white text-stone-800 border border-stone-200 rounded-full font-medium hover:bg-stone-50 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                기도 예약하기
                <Calendar className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Empathy Section */}
      <section className="py-24 bg-white/40 backdrop-blur-md border-y border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-emerald-600 font-serif text-sm uppercase tracking-widest">Empathy</span>
                <h2 className="text-3xl md:text-4xl font-serif text-stone-900 leading-snug">
                  이런 생각이 드시나요?
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  "살아야 할 이유를 모르겠다",
                  "내 마음이 너무 무겁다",
                  "누군가 나를 위해 기도해줬으면 좋겠다"
                ].map((thought, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/40 shadow-sm"
                  >
                    <Quote className="w-6 h-6 text-stone-400 rotate-180" />
                    <p className="text-stone-800 font-medium">"{thought}"</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-8 bg-white/60 backdrop-blur-sm p-12 rounded-[40px] border border-white/40 shadow-lg">
              <h3 className="text-2xl font-serif text-stone-900">
                당신의 아픔은 작지 않습니다.<br />
                하나님은 그 모든 것을 알고 계십니다.
              </h3>
              <p className="text-stone-600 leading-relaxed font-light">
                혼자서 짊어지기엔 너무나 무거운 짐들, 누구에게도 말하지 못한 깊은 상처들... 
                주님께서는 당신의 눈물을 닦아주시고, 당신의 아픔을 어루만져 주기를 원하십니다. 
                우리는 당신의 이야기를 판단 없이 듣고, 오직 사랑으로 함께 기도하겠습니다.
              </p>
              <div className="pt-4">
                <Link
                  to="/intro"
                  className="text-stone-800 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                >
                  쉼터 소개 더보기 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hope Message Section */}
      <section className="py-32 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-400 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Heart className="w-12 h-12 text-emerald-400 mx-auto fill-emerald-400/10" />
            <h2 className="text-3xl md:text-5xl font-serif leading-tight">
              “수고하고 무거운 짐 진 자들아 <br />
              다 내게로 오라 내가 너희를 쉬게 하리라”
            </h2>
            <p className="text-stone-400 font-serif text-lg">(마태복음 11:28)</p>
          </motion.div>

          <div className="space-y-6">
            <p className="text-stone-300 text-lg font-light">
              지금 이 순간, 하나님은 당신의 목소리를 기다리고 계십니다.<br />
              익명으로도 가능합니다. 당신의 이야기를 들려주세요.
            </p>
            <Link
              to="/prayer-request"
              className="inline-block px-10 py-5 bg-white text-stone-900 rounded-full font-bold hover:bg-stone-100 transition-all shadow-xl shadow-black/20"
            >
              지금 기도 요청하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
