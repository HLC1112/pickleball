// ===================================================================
// FILE: U4_stores/Y_7.ts (核心修改)
// 职责: 作为游戏状态的唯一真实来源，其结构与后端API响应对齐
// ===================================================================
/*
 * ===================================================================
 * 文件: U4_stores/Y_7.ts
 * BOK编码: DBS.L0.SCHEMA.GameState#SCH003@v3.0-server-authoritative
 * 职责: 作为游戏状态的唯一真实来源 (Single Source of Truth)，
 * 其数据结构严格与后端 /EventProcess API 响应中的 game_Update 对象对齐。
 * ===================================================================
 */
import { defineStore } from 'pinia';
import type { StartNewGameResponseDTO, TeamDTO, PlayerDTO } from '@/U13_dto/P_7_DTO';
import { resolveAudioPaths } from '@/U7_utils/audio_resolver';
import { useUserStore } from './Y_1';

// 【新增】为手动持久化定义一个清晰的存储键
const GAME_STATE_KEY_PREFIX = 'funtime_game_state_manual_';
export interface VoiceOption {
    value: string;
    label: string;
}

export interface GameState {
    gameID: number | null;
    inputCount: number;
    rallyCount: number;
    gameStatus: string | null;
    score12: number;
    score34: number;
    pos1: number;
    pos2: number;
    pos3: number;
    pos4: number;
    serverPositionIndex: number;
    serveCount: number;
    
    team1Name: string;
    team2Name: string;
	// ★★★ 新增: 存储完整的玩家数据，按 playerID 索引 ★★★
    playersById: { [key: number]: PlayerDTO };
    // ★★★ 新增: 存储玩家 ID，按 positionIndex 索引，用于快速查找 ★★★
    playerIdByPositionIndex: { [key: number]: number };

    team1BatteryLevel: number;
    team2BatteryLevel: number;
    
    audioSequence: string[];
    currentVoice: string;
    voiceOptions: VoiceOption[];
}

export const useP_7_store_3Store = defineStore('p_7_s_3_game', {
    state: (): GameState => ({
        gameID: null,
        inputCount: 0,
        rallyCount: 0,
        gameStatus: 'I', // Initial
        score12: 0,
        score34: 0,
        pos1: 0,
        pos2: 0,
        pos3: 0,
        pos4: 0,
        serverPositionIndex: 0,
        serveCount: 0,
        team1Name: 'Team One',
        team2Name: 'Team Two',
        playersById: {}, // Starts empty
        playerIdByPositionIndex: {}, // Starts empty
        team1BatteryLevel: 100,
        team2BatteryLevel: 100,
        audioSequence: [],
        currentVoice: 'USM1',
        voiceOptions: [
            { value: 'USM1', label: 'English Male' },
            { value: 'USF1', label: 'English Female' },
            { value: 'SPM1', label: 'Hombre Español' },
            { value: 'SPF1', label: 'Mujer Espanol' },
        ],
    }),
    actions: {
		
        // 【修改】保存逻辑现在与当前用户绑定
        saveStateToStorage() {
            const userStore = useUserStore();
            const userId = userStore.userId;
            // 如果没有 userId，则不执行任何保存操作
            if (!userId) {
                console.warn('[GameStore] No user logged in, skipping save state.');
                return;
            }
            const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
            try {
                const stateToSave = { ...this.$state, audioSequence: [] };
                uni.setStorageSync(userSpecificKey, JSON.stringify(stateToSave));
                console.log(`[GameStore] Game state for user ${userId} saved.`);
            } catch (error) {
                console.error(`[GameStore] Failed to save game state for user ${userId}:`, error);
            }
        },

        // 【修改】加载逻辑现在需要一个 userId 来查找正确的数据
        loadStateFromStorage(userId: string) {
             if (!userId) {
                console.warn('[GameStore] No userId provided, cannot load state.');
                return;
            }
            const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
            try {
                const savedStateJSON = uni.getStorageSync(userSpecificKey);
                if (savedStateJSON) {
                    const savedState = JSON.parse(savedStateJSON);
                    this.$patch(savedState);
                    console.log(`[GameStore] Game state for user ${userId} loaded from local storage.`);
                } else {
                    console.log(`[GameStore] No saved game state found for user ${userId}.`);
                }
            } catch (error) {
                console.error(`[GameStore] Failed to load or parse game state for user ${userId}:`, error);
            }
        },

        // 【新增】一个用于清空状态和本地存储的 action
        clearGameState(userId: string) {
            this.$reset(); // 重置 store 到初始状态
            if (userId) {
                const userSpecificKey = `${GAME_STATE_KEY_PREFIX}${userId}`;
                uni.removeStorageSync(userSpecificKey);
                console.log(`[GameStore] Cleared game state and removed local storage for user ${userId}.`);
            }
        },
		
        /**
         * [修正] 专门用于处理 StartNew API 响应 DTO 的 Action
         * @param newGameData - 来自 /v2/ROCGame/StartNew 的完整响应 DTO
         */
        initializeNewGame(newGameData: StartNewGameResponseDTO) {
            console.log('[GameStore] Initializing new game state from server DTO:', newGameData);

            // 1. 更新核心游戏状态
            this.gameID = newGameData.gameID;
            this.score12 = 0;
            this.score34 = 0;
            this.serverPositionIndex = 0;
            this.serveCount = 0;
            this.gameStatus = 'P';

            // ★★★ 关键修复：构建玩家数据查找表 ★★★
            const newPlayersById: { [key: number]: PlayerDTO } = {};
            const newPlayerIdByPosIndex: { [key: number]: number } = {};
            if (Array.isArray(newGameData.teams)) {
                newGameData.teams.forEach((team: TeamDTO) => {
                    if (team.teamIndex === 1) {
                        this.team1Name = team.teamName || 'Team One';
                    } else if (team.teamIndex === 2) {
                        this.team2Name = team.teamName || 'Team Two';
                    }
                    if (Array.isArray(team.players)) {
                        team.players.forEach((player: PlayerDTO) => {
                            newPlayersById[player.playerID] = player;
                            newPlayerIdByPosIndex[player.positionIndex] = player.playerID;
                        });
                    }
                });
            }
            this.playersById = newPlayersById;
            this.playerIdByPositionIndex = newPlayerIdByPosIndex;
			
			            // 根据服务器返回的 pos 数组初始化玩家位置
			            if (Array.isArray(newGameData.pos) && newGameData.pos.length === 4) {
			                this.pos1 = newGameData.pos[0];
			                this.pos2 = newGameData.pos[1];
			                this.pos3 = newGameData.pos[2];
			                this.pos4 = newGameData.pos[3];
			            }

            // 3. 处理音频指令
            if (newGameData.playAudio) {
                const audioFiles = resolveAudioPaths(newGameData.playAudio, this.currentVoice);
                this.appendAudioSequence(audioFiles);
            }

            // 在初始化新游戏后，立即保存状态
            this.saveStateToStorage();
        },
		
		  setCurrentVoice(voice: string) {
		    this.currentVoice = voice;
		    this.saveStateToStorage();
		  },

        updateGameState(gameUpdateData: Partial<GameState>) {
            console.log('[GameStore] Updating state from server response:', gameUpdateData);
            // ★★★ 关键修复：只更新 game_Update 中包含的字段 ★★★
            // 这样就不会意外覆盖 playerNames, teamName 等初始化时才有的数据
              const assignIf = <K extends keyof GameState>(k: K) => {
                if (Object.prototype.hasOwnProperty.call(gameUpdateData, k)
                    && gameUpdateData[k] !== undefined) {
                  this[k] = gameUpdateData[k] as GameState[K];
                }
              };
            
              // 这些是“服务端 game_Update”里会带的字段
              assignIf('gameID');
              assignIf('inputCount');
              assignIf('rallyCount');
              assignIf('gameStatus');
              assignIf('score12');
              assignIf('score34');
              assignIf('pos1');
              assignIf('pos2');
              assignIf('pos3');
              assignIf('pos4');
              assignIf('serverPositionIndex');
              assignIf('serveCount');
            
              // 允许按需更新的额外字段（比如你后面可能需要）
              assignIf('currentVoice');
			
			// 在初始化新游戏后，立即保存状态
            this.saveStateToStorage();
        },
        
        appendAudioSequence(paths: string[]) {
            if (!Array.isArray(paths) || paths.length === 0) return;
            this.audioSequence = [...(this.audioSequence || []), ...paths];
        },

        clearAudioSequence() {
            this.audioSequence = [];
        },

        mergeLocalState(partial: Partial<GameState>) {
            Object.assign(this, partial);
        },
    },
	
	
});