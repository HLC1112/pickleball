// FILE: src/U4_store/gameStore.ts
// 职责: 全局比赛状态管理器 (Pinia Store)，对应旧框架的 P_7_S_3。

import { defineStore } from 'pinia';

// 定义玩家、队伍和比赛状态的接口
interface Player {
  playerId: number | null;
  playerName: string;
}

interface Team {
  teamId: number;
  teamName: string;
  players: Player[];
}

export interface GameState {
  matchId: string;
  status: string;
  gameEvent: string;
  score1: number;
  score2: number;
  gameSequence: string;
  serveNumer: number;
  curServer: number | null;
  curNumer: number;
  r1: string;
  r2: string;
  team1: Team;
  team2: Team;
  team1BatteryLevel: number;
  team2BatteryLevel: number;
  audioSequence: string[];
  clickCountRoc1: number;
  clickCountRoc2: number;
  currentVoice: string;
  voiceOptions: string[];
}

export const useGameStore = defineStore('gameStore', {
  state: (): GameState => ({
    matchId: '',
    status: 'IDLE',
    gameEvent: '',
    score1: 0,
    score2: 0,
    gameSequence: '',
    serveNumer: 0,
    curServer: null,
    curNumer: 0,
    r1: '',
    r2: '',
    team1: {
      teamId: 1,
      teamName: 'Blue Team',
      players: [{ playerId: 1, playerName: 'Player A' }, { playerId: 2, playerName: 'Player B' }]
    },
    team2: {
      teamId: 2,
      teamName: 'Red Team',
      players: [{ playerId: 3, playerName: 'Player C' }, { playerId: 4, playerName: 'Player D' }]
    },
    team1BatteryLevel: 1, // Use 0-1 for percentage
    team2BatteryLevel: 1,
    audioSequence: [],
    clickCountRoc1: 0,
    clickCountRoc2: 0,
    currentVoice: 'English Male',
    voiceOptions: ['English Male', 'English Female'],
  }),
  actions: {
    /**
     * 统一的状态更新入口，用于接收领域事件返回的数据。
     * @param newState - 包含部分或全部 GameState 字段的对象。
     */
    updateGameState(newState: Partial<GameState>) {
      console.log('[gameStore] Updating game state:', newState);
      Object.assign(this, newState);
    },
    incrementClickCount(team: 'TEAM_1' | 'TEAM_2') {
        if (team === 'TEAM_1') {
            this.clickCountRoc1++;
        } else {
            this.clickCountRoc2++;
        }
    }
  }
});
