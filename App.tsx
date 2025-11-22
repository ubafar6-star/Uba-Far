import React, { useState, useEffect } from 'react';
import { UserProfile, TrainingPlan } from './types';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generateTrainingPlan } from './services/geminiService';
import { BrainCircuit } from 'lucide-react';

const STORAGE_KEY = 'fitness_app_data';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [plan, setPlan] = useState<TrainingPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data on startup
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const { user: savedUser, plan: savedPlan } = JSON.parse(savedData);
        if (savedUser && savedPlan) {
          setUser(savedUser);
          setPlan(savedPlan);
        }
      }
    } catch (e) {
      console.error("Failed to load saved data", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUserComplete = async (profile: UserProfile) => {
    setUser(profile);
    setLoading(true);
    setError(null);

    try {
      const generatedPlan = await generateTrainingPlan(profile);
      setPlan(generatedPlan);
      
      // Save to storage
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        user: profile,
        plan: generatedPlan
      }));

    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء الاتصال بالمدرب الذكي. يرجى التأكد من المفتاح أو المحاولة لاحقاً.");
      // Reset user so they can try again
      setUser(null); 
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setPlan(null);
    setError(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white" dir="rtl">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans" dir="rtl">
      {/* Header */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BrainCircuit className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              المدرب الذكي
            </h1>
          </div>
        </div>
      </nav>

      {/* Error Banner */}
      {error && (
        <div className="max-w-4xl mx-auto mt-6 mx-4 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-200 text-center">
          {error}
        </div>
      )}

      {/* Main Content */}
      <main>
        {user && plan ? (
          <Dashboard user={user} plan={plan} onReset={handleReset} />
        ) : (
          <Onboarding onComplete={handleUserComplete} />
        )}
      </main>
    </div>
  );
};

export default App;