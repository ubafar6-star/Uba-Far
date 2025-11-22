
import React, { useState } from 'react';
import { CloudSun, Loader2, WifiOff } from 'lucide-react';
import { checkWeather, analyzeWeatherForSport, WeatherData, WeatherAdvice } from '../services/weatherService';

export const WeatherWidget: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advice, setAdvice] = useState<WeatherAdvice | null>(null);
  const [error, setError] = useState(false);

  const handleCheckWeather = async () => {
    setLoading(true);
    setError(false);
    
    // Coordinates for Rabat (as per legacy example default)
    // You can extend this later to use navigator.geolocation
    const lat = 34.02;
    const lon = -6.83;

    // Simulate a small delay for UX "Connecting to Satellites" feel
    await new Promise(resolve => setTimeout(resolve, 800));

    const data = await checkWeather(lat, lon);
    
    if (data) {
        setWeather(data);
        setAdvice(analyzeWeatherForSport(data.temperature));
    } else {
        setError(true);
    }
    setLoading(false);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 relative overflow-hidden">
        <div className="flex justify-between items-start mb-4 relative z-10">
            <h4 className="text-white font-bold flex items-center gap-2">
                <CloudSun className="text-sky-400" size={20} />
                مساعد الطقس الذكي
            </h4>
        </div>

        <div className="relative z-10">
            {!weather && !loading && (
                <div className="text-center py-2">
                    <p className="text-slate-400 text-sm mb-4">هل الجو مناسب للتمرين الآن؟</p>
                    <button 
                        onClick={handleCheckWeather}
                        className="w-full py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2"
                    >
                        <CloudSun size={18} />
                        تحليل حالة الطقس
                    </button>
                    {error && (
                        <div className="mt-3 flex items-center justify-center gap-2 text-red-400 text-xs animate-pulse">
                            <WifiOff size={14} />
                            <span>تعذر الاتصال بالأرصاد الجوية</span>
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div className="text-center py-6">
                    <Loader2 className="animate-spin text-sky-400 mx-auto mb-3" size={28} />
                    <p className="text-sky-200/80 text-sm font-medium animate-pulse">جاري الاتصال بالأقمار الصناعية...</p>
                </div>
            )}

            {weather && advice && (
                <div className={`p-4 rounded-xl border ${advice.bgClass} ${advice.borderClass} transition-all animate-in fade-in zoom-in duration-300`}>
                    <div className="flex items-center justify-between mb-2">
                        <span className={`text-4xl font-bold ${advice.textClass}`}>{weather.temperature}°C</span>
                        <span className="text-2xl">
                            {advice.status === 'danger' ? '🥵' : advice.status === 'warning' ? '🥶' : '🌤️'}
                        </span>
                    </div>
                    <p className={`text-sm font-medium ${advice.textClass} leading-relaxed`}>
                        {advice.msg}
                    </p>
                </div>
            )}
        </div>
    </div>
  );
};
