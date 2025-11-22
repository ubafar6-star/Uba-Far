
import React, { useEffect, useState } from 'react';
import { Trophy, Users, Share2, Loader2 } from 'lucide-react';
import { Player } from '../types';
import { getPlayers, registerPlayer } from '../services/playerService';

interface Props {
  currentUserName: string;
  currentSport: string;
  currentCalories: number;
}

export const CommunityLeaderboard: React.FC<Props> = ({ currentUserName, currentSport, currentCalories }) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  const fetchPlayers = async () => {
    try {
      const data = await getPlayers();
      setPlayers(data);
    } catch (error) {
      console.error("Failed to load leaderboard", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const handleJoin = async () => {
    setJoining(true);
    await registerPlayer(currentUserName, currentSport, currentCalories);
    await fetchPlayers();
    setJoining(false);
  };

  const isUserInList = players.some(p => p.name === currentUserName);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-white font-bold flex items-center gap-2">
          <Users className="text-purple-400" size={20} />
          مجتمع الأبطال
        </h4>
        <div className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded-full">
          {players.length} لاعب
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="animate-spin text-slate-500" />
        </div>
      ) : (
        <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar mb-4">
          {players.map((player, idx) => (
            <div key={player.id} className="flex items-center justify-between p-3 bg-slate-900/40 rounded-lg border border-slate-700/30 hover:border-slate-600 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                  ${idx === 0 ? 'bg-yellow-500/20 text-yellow-500' : 
                    idx === 1 ? 'bg-slate-400/20 text-slate-300' :
                    idx === 2 ? 'bg-orange-700/20 text-orange-400' : 'bg-slate-800 text-slate-500'}
                `}>
                  {idx + 1}
                </div>
                <div>
                  <p className="text-slate-200 text-sm font-semibold">{player.name}</p>
                  <p className="text-xs text-slate-500">{player.sport}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-slate-300 font-mono font-bold">{player.calories}</span>
                <span className="text-[10px] text-slate-500 block">سعرة</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !isUserInList && (
        <button
          onClick={handleJoin}
          disabled={joining}
          className="mt-auto w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {joining ? <Loader2 className="animate-spin" size={18} /> : <Share2 size={18} />}
          انضم للقائمة
        </button>
      )}
      
      {!loading && isUserInList && (
        <div className="mt-auto w-full py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl font-semibold text-center flex items-center justify-center gap-2">
          <Trophy size={18} />
          أنت مسجل في القائمة!
        </div>
      )}
    </div>
  );
};
