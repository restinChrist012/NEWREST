import React from 'react';
import { motion } from 'motion/react';
import { Heart, Shield, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Introduction: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Hero */}
      <section className="text-center space-y-8 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-emerald-50 rounded-[32px] flex items-center justify-center mx-auto"
        >
          <Heart className="w-10 h-10 text-emerald-500 fill-emerald-500/10" />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white drop-shadow-lg">쉼터 소개</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-lg font-light leading-relaxed drop-shadow-md">
            “지친 영혼이 하나님 안에서 다시 숨 쉬는 곳” <br />
            우리는 당신의 아픔을 함께 나누고, 주님의 위로가 닿기를 기도합니다.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          {
            icon: Shield,
            title: "안전한 공간",
            description: "당신의 이야기는 안전하게 보호됩니다. 익명성이 보장되며, 어떤 판단도 하지 않습니다."
          },
          {
            icon: Users,
            title: "함께하는 기도",
            description: "혼자 고민하지 마세요. 중보기도팀이 당신의 기도 제목을 품고 간절히 기도합니다."
          },
          {
            icon: Sparkles,
            title: "회복과 소망",
            description: "말씀과 위로를 통해 다시 일어설 힘을 얻고, 하나님의 사랑을 경험하는 곳입니다."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/60 backdrop-blur-md p-10 rounded-[40px] border border-white/40 shadow-xl space-y-6 text-center"
          >
            <div className="w-16 h-16 bg-white/40 rounded-3xl flex items-center justify-center mx-auto">
              <item.icon className="w-8 h-8 text-stone-500" />
            </div>
            <h3 className="text-xl font-bold text-stone-900">{item.title}</h3>
            <p className="text-stone-700 text-sm leading-relaxed font-light">{item.description}</p>
          </motion.div>
        ))}
      </section>

      {/* Vision */}
      <section className="bg-white/40 backdrop-blur-xl rounded-[60px] p-12 md:p-24 overflow-hidden relative border border-white/20 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 leading-tight">
              우리는 당신을 <br />
              <span className="text-stone-600">포기하지 않습니다</span>
            </h2>
            <div className="space-y-6 text-stone-800 font-light leading-relaxed">
              <p>
                세상이 당신을 외면한다고 느낄 때, 더 이상 버틸 힘이 없을 때, 
                주님께서는 여전히 당신을 사랑의 눈으로 바라보고 계십니다.
              </p>
              <p>
                주님 안에 쉼터는 그 사랑의 통로가 되고자 합니다. 
                우리는 당신의 아픔이 치유되고, 무너진 마음이 회복되어 
                다시금 주님 안에서 참된 평안을 누리기를 소망합니다.
              </p>
            </div>
            <div className="pt-4">
              <Link
                to="/prayer-request"
                className="inline-flex items-center gap-2 px-8 py-3 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-all group shadow-lg"
              >
                지금 기도 요청하기 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
              alt="Peaceful forest"
              className="rounded-[40px] shadow-2xl shadow-stone-900/20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/40 max-w-xs">
              <p className="text-stone-900 font-serif text-lg">
                "당신은 혼자가 아닙니다. 우리가 함께 기도합니다."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
