/**
 * @file U13_dto/P_6_DTO.ts
 * @description Defines the DTO for saving Fun Time settings.
 */

/**
 * DTO for saving Fun Time settings.
 * This encapsulates all the settings that can be modified and saved.
 */
export interface FunTimeSettingsDTO {
    userId: string;
    voiceOptions: string[];
    currentVoice: string;
    finishScore: number;
    netVictoryScore: number;
    topScore: number;
    needSwapSide: boolean;
    maskDisplayTime: number;
    isJoystickLocked: boolean;
    lowPowerAlertPercentage: number;
}
