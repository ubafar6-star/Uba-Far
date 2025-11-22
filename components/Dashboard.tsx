
import React from 'react';
import { UserProfile, TrainingPlan } from '../types';
import { calculateBMI, getBMIStatus, calculateCalories, getSportTip } from '../utils/fitnessCalculator';
import { WeatherWidget } from './WeatherWidget';
import { CommunityLeaderboard } from './CommunityLeaderboard';
import { 
  Activity, 
  Trophy, 
  Flame, 
  Calendar, 
  ChevronLeft, 
  CheckCircle2,
  Utensils,
  Scale,
  Lightbulb
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

interface DashboardProps {
  user: UserProfile;
  plan: TrainingPlan;
  onReset: () => void;
}

const mockPerformanceData = [
  { name: 'السبت', score: 65 },
  { name: 'الأحد', score: 70 },
  { name: 'الاثنين', score: 68 },
  { name: 'الثلاثاء', score: 85 },
  { name: 'الأربعاء', score: 80 },
  { name: 'الخميس', score: 90 },
  { name: 'الجمعة', score: 55 },
];

export const Dashboard: React.FC<DashboardProps> = ({ user, plan, onReset }) => {
  
  // Calculations
  const bmi = calculateBMI(user.weight, user.height);
  const bmiStatus = getBMIStatus(bmi);
  const dailyCalories = calculateCalories(user.weight, user.sport);
  const sportTip = getSportTip(user.sport);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 animate-fade-in">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">مرحباً، كابتن {user.name} 👋</h2>
          <p className="text-slate-400">مسار التدريب: <span className="text-blue-400 font-semibold">{user.sport}</span> ({user.experienceLevel})</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700"
        >
          تسجيل خروج
          <ChevronLeft size={16} className="rtl:rotate-180" />
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Left Column: AI Plan (Takes 2 cols on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overview Card */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-blue-500 to-cyan-500"></div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="text-blue-400" />
              تحليل المدرب الذكي
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {plan.overview}
            </p>
          </div>

          {/* Daily Routine */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Calendar className="text-emerald-400" />
              الروتين المقترح
            </h3>
            <div className="space-y-3">
              {plan.dailyRoutine.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
                  <CheckCircle2 className="text-emerald-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

           {/* Nutrition Tips */}
           <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Utensils className="text-orange-400" />
              نصائح التغذية
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plan.nutritionTips.map((item, idx) => (
                <div key={idx} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-slate-300 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Stats & Widgets */}
        <div className="space-y-6">
          
          {/* Weather Widget */}
          <WeatherWidget />

          {/* Tip Box */}
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-5">
             <h4 className="text-yellow-500 font-bold flex items-center gap-2 mb-2">
               <Lightbulb size={20} />
               نصيحة سريعة
             </h4>
             <p className="text-yellow-100/80 text-sm">
               {sportTip}
             </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-indigo-500/10">
                <Scale className="text-indigo-500" size={24} />
              </div>
              <div>
                <p className="text-slate-400 text-sm">مؤشر الكتلة (BMI)</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-white">{bmi}</p>
                  <span className={`text-sm font-medium ${bmiStatus.color}`}>{bmiStatus.status}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-orange-500/10">
                <Flame className="text-orange-500" size={24} />
              </div>
              <div>
                <p className="text-slate-400 text-sm">احتياج السعرات</p>
                <p className="text-2xl font-bold text-white">{dailyCalories} <span className="text-sm text-slate-500 font-normal">سعرة/يوم</span></p>
              </div>
            </div>
          </div>

          {/* Community Leaderboard */}
          <CommunityLeaderboard 
            currentUserName={user.name}
            currentSport={user.sport}
            currentCalories={dailyCalories}
          />

        </div>
      </div>

      {/* Bottom Section: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h4 className="text-white font-semibold mb-6">مستوى الأداء المتوقع</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    itemStyle={{ color: '#38bdf8' }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Chart 2 */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h4 className="text-white font-semibold mb-6">معدل الالتزام</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" hide />
                  <Tooltip 
                    cursor={{fill: '#334155', opacity: 0.4}}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  />
                  <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
      </div>
    </div>
  );
};
