/**
 * @file U13_dto\P_7_D_2_DTO.ts.ts
 * @description 定义用于游戏内核心行为（如得分、撤销）的数据传输对象 (DTO)。
 * @version 1.0.0
 * @date 2025-07-02
 */

/**
 * 记录队伍获胜行为的 DTO
 * 封装了当一个队伍得分时，从调用方传递到 P_7_D_2 领域服务的所有数据。
 */
export interface RecordWinDTO {
    /**
     * 当前用户的ID，用于定位比赛聚合根。
     */
    userId: string;

    /**
     * 描述具体操作的方法代码。
     * - "DSH_RECORD_WIN_P1": 记录队伍1获胜
     * - "DSH_RECORD_WIN_P2": 记录队伍2获胜
     */
    methodCode: string;
}

/**
 * 重置比赛行为的 DTO
 * 封装了当需要重置比赛（开新局）时，传递到 P_7_D_3 领域服务的数据。
 */
export interface ResetGameDTO {
    /**
     * 当前用户的ID，用于定位并重置相应的比赛聚合根。
     */
    userId: string;
}

/**
 * 撤销上一条比分行为的 DTO
 * 封装了当需要撤销上一条比分时，传递到 P_7_D_4 领域服务的数据。
 */
export interface UndoLastScoreDTO {
    /**
     * 当前用户的ID，用于定位并操作相应的比赛聚合根。
     */
    userId: string;
}

/**
 * 更新当前语音行为的 DTO
 * 封装了当需要更新比赛语音时，传递到 P_7_D_5 领域服务的数据。
 */
export interface UpdateVoiceDTO {
    /**
     * 当前用户的ID，用于定位比赛和趣味时间聚合根。
     */
    userId: string;

    /**
     * 要设置的新的语音包名称。
     */
    newVoice: string;
}

/**
 * 处理拍按钮点击行为的 DTO
 * 封装了当用户点击球拍按钮时，传递到 P_7_D_6 领域服务的数据。
 */
export interface HandleRacketPressDTO {
    /**
     * 当前用户的ID，用于定位比赛聚合根。
     */
    userId: string;
    /**
     * 新的点击次数，用于判断生成何种音频序列。
     */
    clickCount: number;
}

/**
 * 初始化比赛时，从调用方传入领域服务的数据
 */
export interface InitializeGameDTO {
    userId: string;
}

/**
 * 上传比赛成绩时，从调用方传入 API 适配层的数据
 */
export interface UploadScoreDTO {
    // 【修复】新增 API 文档中缺少的字段
	appID: string | null;
    gameNumber: number | null;
    funTimeID: string | null;

    eventID: number | null;
    matchID: number | null;
    rocGameID: number | null;
    funTimeID1: string | null;
    funTimeID2: string | null;
    funTimeID3: string | null;
    funTimeID4: string | null;
    score12: string;
    score34: string;
    startTime: string | null;
    endTime: string | null;
    gpsLat: string | null;
    gpsLng: string | null;
    gameSequence: string | null;
}

export interface StartNewGameRequestDTO {
    currentGameID: number;
    closeCurrent: string; // "Y" or "N"
    redoPosition: string; // "Y" or "N"
}

export interface PlayerDTO {
    playerID: number;
    positionIndex: number;
    playerFName: string;
    playerLName: string | null;
    playerFullName: string;
    playerAudioUrl: string;
    playerAvartarUrl: string;
}

export interface TeamDTO {
    teamIndex: number;
    teamID: number;
    teamName: string;
    teamAudioUrl: string;
    teamLogoUrl: string;
    players: PlayerDTO[];
}

export interface StartNewGameResponseDTO {
    status: number;
    message: string;
    gameID: number;
    teams: TeamDTO[];
    positionType: string;
    scoreFormat: string;
    maxPoints: number;
    winBy: number;
    capAt: number;
    freeze: string;
    changeEnds: string;
    playAudio: string;
	pos: number[];
    team1Score?: number; // Is 0 on init
    team2Score?: number; // Is 0 on init
}
