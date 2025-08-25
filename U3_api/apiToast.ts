// ===================================================================
// FILE: src/U3_api/apiToast.ts
// 用途：包装 apiClient，在成功/失败时按策略自动 toast（或 modal）
// ===================================================================
import { apiClient } from './apiClient';
import {
  handleToastOnError,
  handleToastOnSuccess,
  type ToastMode,
  type ToastOptions,
} from '@/U7_utils/toast';

type Params = Record<string, any> | undefined;
type Data = any;

export async function getWithToast<T>(
  url: string,
  params?: Params,
  toast?: ToastOptions | ToastMode
): Promise<T> {
  try {
    const resp = await apiClient.get<T>(url, params);
    handleToastOnSuccess(resp, toast);
    return resp as T;
  } catch (err) {
    handleToastOnError(err, toast);
    throw err;
  }
}

export async function postWithToast<T>(
  url: string,
  data?: Data,
  toast?: ToastOptions | ToastMode
): Promise<T> {
  try {
    const resp = await apiClient.post<T>(url, data as any);
    handleToastOnSuccess(resp, toast);
    return resp as T;
  } catch (err) {
    handleToastOnError(err, toast);
    throw err;
  }
}

export async function putWithToast<T>(
  url: string,
  data?: Data,
  toast?: ToastOptions | ToastMode
): Promise<T> {
  try {
    const resp = await apiClient.put<T>(url, data as any);
    handleToastOnSuccess(resp, toast);
    return resp as T;
  } catch (err) {
    handleToastOnError(err, toast);
    throw err;
  }
}

export async function deleteWithToast<T>(
  url: string,
  params?: Params,
  toast?: ToastOptions | ToastMode
): Promise<T> {
  try {
    const resp = await apiClient.delete<T>(url, params);
    handleToastOnSuccess(resp, toast);
    return resp as T;
  } catch (err) {
    handleToastOnError(err, toast);
    throw err;
  }
}
