
import React, { useState } from 'react';
import { SportType, UserProfile } from '../types';
import { Dumbbell, ArrowLeft, Scale, Ruler, Target, Zap } from 'lucide-react';
import { WeatherWidget } from './WeatherWidget';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [sport, setSport] = useState<SportType>(SportType.FOOTBALL);
  const [level, setLevel] = useState<'مبتدئ' | 'متوسط' | 'محترف'>('مبتدئ');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length > 0 && weight && height) {
      onComplete({ 
        name, 
        sport, 
        experienceLevel: level,
        weight: parseFloat(weight),
        height: parseFloat(height)
      });
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Input Form */}
        <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl transform transition-all hover:border-blue-500/30 order-2 md:order-1">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-600/20 text-blue-400 mb-4">
              <Dumbbell size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white">إعداد ملفك الرياضي</h2>
            <p className="text-slate-400 mt-2 text-sm">أدخل بياناتك ليتمكن الذكاء الاصطناعي من تحليل أدائك</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">اسم الرياضي</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثال: أحمد محمد"
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="weight" className="block text-sm font-medium text-slate-300 flex items-center gap-1">
                  <Scale size={14} className="text-blue-400"/> الوزن (كجم)
                </label>
                <input
                  type="number"
                  id="weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="75"
                  min="30"
                  max="300"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="height" className="block text-sm font-medium text-slate-300 flex items-center gap-1">
                  <Ruler size={14} className="text-blue-400"/> الطول (سم)
                </label>
                <input
                  type="number"
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="175"
                  min="100"
                  max="250"
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="sport" className="block text-sm font-medium text-slate-300">الرياضة المفضلة</label>
              <select
                id="sport"
                value={sport}
                onChange={(e) => setSport(e.target.value as SportType)}
                className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
              >
                {Object.values(SportType).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">المستوى الحالي</label>
              <div className="grid grid-cols-3 gap-2">
                {['مبتدئ', 'متوسط', 'محترف'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl as any)}
                    className={`py-2 text-sm font-medium rounded-lg border transition-all ${
                      level === lvl 
                        ? 'bg-blue-600 border-blue-500 text-white' 
                        : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] mt-4"
            >
              بدء التحليل الذكي
              <ArrowLeft size={20} className="rtl:rotate-180" />
            </button>

          </form>
        </div>

        {/* Right Column: Weather & Info */}
        <div className="space-y-6 order-1 md:order-2">
           
           {/* Weather Widget */}
           <WeatherWidget />
           
           {/* Feature Info Card */}
           <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg border border-blue-500/30">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap size={24} className="text-yellow-300" />
                لماذا المدرب الذكي؟
              </h3>
              <ul className="space-y-4 opacity-90">
                <li className="flex items-start gap-3">
                   <div className="bg-white/20 p-1.5 rounded-full mt-0.5"><Target size={16} /></div>
                   <span className="text-sm font-medium leading-relaxed">خطط تدريبية مصممة خصيصاً لجسمك ومستواك باستخدام الذكاء الاصطناعي.</span>
                </li>
                 <li className="flex items-start gap-3">
                   <div className="bg-white/20 p-1.5 rounded-full mt-0.5"><Scale size={16} /></div>
                   <span className="text-sm font-medium leading-relaxed">تحليل دقيق لمؤشر كتلة الجسم (BMI) واحتياجاتك اليومية من السعرات.</span>
                </li>
                 <li className="flex items-start gap-3">
                   <div className="bg-white/20 p-1.5 rounded-full mt-0.5"><Dumbbell size={16} /></div>
                   <span className="text-sm font-medium leading-relaxed">تكامل مباشر مع حالة الطقس لتقديم نصائح تمرين واقعية وآمنة.</span>
                </li>
              </ul>
           </div>
        </div>

      </div>
    </div>
  );
};
