/**
 * @file U13_dto/P_3_DTO.ts
 * @description 定义用于蓝牙服务调度器 (Dispatcher) 的数据传输对象 (DTO)。
 */

/**
 * 定义所有可能的蓝牙行为的枚举。
 * 这与 S_1_M_4_U2_components.ts 中的定义保持一致。
 */
export enum BLEBehavior {
    CONNECT_DEVICE = 'B-059-CONNECT',
    DISCONNECT_DEVICE = 'B-056-B-057',
    PAGE_3_CLOSE = 'B-018',
    PAGE_3_INIT_SCAN = 'B-023',
    SELECT_LEFT_TEAM = 'B-020',
    SELECT_RIGHT_TEAM = 'B-022',
    MANUAL_SCAN = 'B-059-SCAN',
}

// --- DTO 基础接口和具体实现 ---

/**
 * 基础行为 DTO
 * 适用于那些只需要一个 `behavior` 字段，没有额外数据的操作。
 */
export interface BaseBehaviorDTO {
    behavior: BLEBehavior.PAGE_3_CLOSE | BLEBehavior.PAGE_3_INIT_SCAN | BLEBehavior.MANUAL_SCAN;
}

/**
 * 设备操作 DTO
 * 适用于需要操作特定 `deviceId` 的行为，如连接和断开。
 */
export interface DeviceActionDTO {
    behavior: BLEBehavior.CONNECT_DEVICE | BLEBehavior.DISCONNECT_DEVICE;
    deviceId: string;
}

/**
 * 选择队伍 DTO
 * 适用于选择左侧或右侧队伍的行为。
 */
export interface SelectTeamDTO {
    behavior: BLEBehavior.SELECT_LEFT_TEAM | BLEBehavior.SELECT_RIGHT_TEAM;
    teamName: string;
}

/**
 * 调度器载荷 DTO (联合类型)
 * 这是 `bleDispatcher.dispatch` 方法接收的唯一参数类型。
 * 它包含了所有可能的蓝牙操作 DTO。
 */
export type DispatchPayloadDTO = BaseBehaviorDTO | DeviceActionDTO | SelectTeamDTO;
