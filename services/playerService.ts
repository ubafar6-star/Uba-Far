
import { Player } from '../types';

const STORAGE_KEY = 'community_players_db';

// Mock initial data matching the provided database.json structure
const INITIAL_PLAYERS: Player[] = [
  { id: 1, name: "SPORTSBOX", sport: "all", calories: 2000 },
  { id: 2, name: "Ahmed Fit", sport: "كرة القدم", calories: 2400 },
  { id: 3, name: "Sarah Power", sport: "الجري", calories: 1800 },
];

export const getPlayers = async (): Promise<Player[]> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 800));

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Initialize mock DB if empty
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PLAYERS));
  return INITIAL_PLAYERS;
};

export const registerPlayer = async (name: string, sport: string, calories: number): Promise<Player> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 1200));

  const players = await getPlayers();
  
  // Avoid duplicates for this demo
  const existingPlayer = players.find(p => p.name === name);
  if (existingPlayer) {
    return existingPlayer;
  }

  const newPlayer: Player = {
    id: Date.now(),
    name,
    sport,
    calories
  };

  // Add new player to the top of the list
  const updatedList = [newPlayer, ...players];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  
  return newPlayer;
};
