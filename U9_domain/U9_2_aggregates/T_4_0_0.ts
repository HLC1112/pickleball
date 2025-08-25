
// ------------------- T_4_0_0.ts (上传分数载荷) -------------------
/**
 * T_4_0_0: 上传分数载荷聚合根 (Upload Score Payload)
 *
 * 这是一个数据传输对象 (DTO)，专门用于构建向服务器上传分数时所需的参数。
 * 它负责从核心的“比赛聚合根” (T_1_0_0) 中提取和映射数据，
 *  * 字段说明：
 * t_4_0_1: 队伍1队员1 FunTimeID,  数据类型: string | null
 * t_4_0_2: 队伍1队员2 FunTimeID,  数据类型: string | null
 * t_4_0_3: 队伍2队员1 FunTimeID,  数据类型: string | null
 * t_4_0_4: 队伍2队员2 FunTimeID,  数据类型: string | null
 * t_4_0_5: 队伍1-2得分 (Score12), 数据类型: string
 * t_4_0_6: 队伍3-4得分 (Score34), 数据类型: string
 * t_4_0_7: 开始时间 (StartTime),   数据类型: string | null
 * t_4_0_8: 结束时间 (EndTime),     数据类型: string
 * t_4_0_9: GPS纬度 (GPSLat),      数据类型: string | null
 * t_4_0_10: GPS经度 (GPSLng),     数据类型: string | null
 * t_4_0_11: 赛事ID (EventID),      数据类型:  number | null
 * t_4_0_12: 对局ID (MatchID),      数据类型: number
 * t_4_0_13: 游戏局号 (GameNumber),   数据类型: number
 * t_4_0_14: 游戏序列 (GameSequence), 数据类型: string
 * t_4_0_15: number; // 新增 ROCGameID 字段
 */
import type { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0";
// 【关键修正】从 DTO 文件导入类型，而不是从 API 文件
import type { UploadScoreDTO } from '@/U13_dto/P_7_DTO';

/**
 * 定义一个接口，用于携带 T_1_0_0 中不存在的补充数据
 */
export interface ExtraUploadInfo {
    startTime?: string | null;
    endTime?: string;
    gpsLat?: string | null;
    gpsLng?: string | null;
    eventId?: number | null;
    gameNumber?: number;
    rocGameId?: number;
}

/**
 * 为构造函数定义一个严格的类型接口
 */
interface T_4_0_0_Data {
    t_4_0_1: string | null;  // FunTimeID1
    t_4_0_2: string | null;  // FunTimeID2
    t_4_0_3: string | null;  // FunTimeID3
    t_4_0_4: string | null;  // FunTimeID4
    t_4_0_5: string;         // Score12
    t_4_0_6: string;         // Score34
    t_4_0_7: string | null;  // StartTime
    t_4_0_8: string;         // EndTime
    t_4_0_9: string | null;  // GPSLat
    t_4_0_10: string | null; // GPSLng
    t_4_0_11: number | null; // EventID
    t_4_0_12: number;        // MatchID
    t_4_0_13: number;        // GameNumber
    t_4_0_14: string;        // GameSequence
    t_4_0_15: number;        // ROCGameID
}

export class T_4_0_0 {
    public readonly t_4_0_1: string | null;
    public readonly t_4_0_2: string | null;
    public readonly t_4_0_3: string | null;
    public readonly t_4_0_4: string | null;
    public readonly t_4_0_5: string;
    public readonly t_4_0_6: string;
    public readonly t_4_0_7: string | null;
    public readonly t_4_0_8: string;
    public readonly t_4_0_9: string | null;
    public readonly t_4_0_10: string | null;
    public readonly t_4_0_11: number | null;
    public readonly t_4_0_12: number;
    public readonly t_4_0_13: number;
    public readonly t_4_0_14: string;
    public readonly t_4_0_15: number;

    private constructor(data: T_4_0_0_Data) {
        this.t_4_0_1 = data.t_4_0_1;
        this.t_4_0_2 = data.t_4_0_2;
        this.t_4_0_3 = data.t_4_0_3;
        this.t_4_0_4 = data.t_4_0_4;
        this.t_4_0_5 = data.t_4_0_5;
        this.t_4_0_6 = data.t_4_0_6;
        this.t_4_0_7 = data.t_4_0_7;
        this.t_4_0_8 = data.t_4_0_8;
        this.t_4_0_9 = data.t_4_0_9;
        this.t_4_0_10 = data.t_4_0_10;
        this.t_4_0_11 = data.t_4_0_11;
        this.t_4_0_12 = data.t_4_0_12;
        this.t_4_0_13 = data.t_4_0_13;
        this.t_4_0_14 = data.t_4_0_14;
        this.t_4_0_15 = data.t_4_0_15;
    }

    public static create(match: T_1_0_0, opts: ExtraUploadInfo = {}): T_4_0_0 {
        const {
            startTime = null,
            endTime = new Date().toISOString(),
            gpsLat = null,
            gpsLng = null,
            eventId = null,
            gameNumber = Number(match.t_1_0_5?.value) || 1,
            rocGameId = 0,
        } = opts;
        
        let processedMatchId = Number(match.t_1_0_1.value);
        if (isNaN(processedMatchId) || processedMatchId === 0) {
            processedMatchId = 1;
        }

        const payloadData: T_4_0_0_Data = {
            t_4_0_1: match.t_0_1_0?.t_0_1_4.id.toString() || null,
            t_4_0_2: match.t_0_1_0?.t_0_1_5.id.toString() || null,
            t_4_0_3: match.t_0_2_0?.t_0_2_4.id.toString() || null,
            t_4_0_4: match.t_0_2_0?.t_0_2_5.id.toString() || null,
            t_4_0_5: match.t_1_0_3.value.toString(),
            t_4_0_6: match.t_1_0_4.value.toString(),
            t_4_0_12: processedMatchId,
            t_4_0_14: match.t_1_0_5.value.toString(),
            t_4_0_7: startTime,
            t_4_0_8: endTime,
            t_4_0_9: gpsLat,
            t_4_0_10: gpsLng,
            t_4_0_11: eventId,
            t_4_0_13: gameNumber,
            t_4_0_15: rocGameId,
        };

        return new T_4_0_0(payloadData);
    }

    /**
     * 将内部数据转换为 API 层所需的 DTO 对象
     * 【关键修正】返回类型更改为 UploadScoreDTO
     */
    public toJSON(): UploadScoreDTO {
        return {
            FunTimeID1: this.t_4_0_1,
            FunTimeID2: this.t_4_0_2,
            FunTimeID3: this.t_4_0_3,
            FunTimeID4: this.t_4_0_4,
            Score12: this.t_4_0_5,
            Score34: this.t_4_0_6,
            StartTime: this.t_4_0_7,
            EndTime: this.t_4_0_8,
            GPSLat: this.t_4_0_9,
            GPSLng: this.t_4_0_10,
            EventID: this.t_4_0_11,
            MatchID: this.t_4_0_12,
            GameNumber: this.t_4_0_13,
            GameSequence: this.t_4_0_14,
            ROCGameID: this.t_4_0_15,
        };
    }
}
