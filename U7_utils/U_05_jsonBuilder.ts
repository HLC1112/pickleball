/**
 * 文件：U7_utils/U_05_jsonBuilder.ts
 */

import { v4 as uuid } from 'uuid'

// 消息发送者元数据接口
export interface Sender {
  senderId: string;
  senderType: string;
}

// 消息接收者元数据接口
export interface Recipient {
  recipientId: string;
  recipientType: string;
}

// 通用消息结构接口
export interface Message<TRequest, TResponse> {
  messageId: string;
  messageType: 'REQUEST' | 'RESPONSE';
  timestamp: number;
  route: string;
  sender: Sender;
  recipient: Recipient;
  payload: {
    request: TRequest;
    response: TResponse;
  };
}

/**
 * 统一负责 JSON 结构的构造，确保所有事件数据格式一致，避免重复代码
 */
export function buildMessage<TRequest, TResponse>(
  operation: string,
  sendData: TRequest,
  responseData: TResponse,
  sender: Sender,
  recipient: Recipient
): Message<TRequest, TResponse> {
  return {
    // 唯一消息 ID
    messageId: uuid(),
    // 固定为请求类型
    messageType: 'REQUEST',
    // 时间戳（毫秒）
    timestamp: Date.now(),
    // 路由，这里使用根路径
    route: '/',
    // 发送者信息
    sender: {
      senderId: sender.senderId,
      senderType: sender.senderType,
    },
    // 接收者信息
    recipient: {
      recipientId: recipient.recipientId,
      recipientType: recipient.recipientType,
    },
    // 载荷：包含请求数据和预期响应结构
    payload: {
      request: sendData,
      response: responseData,
    },
  };
}
