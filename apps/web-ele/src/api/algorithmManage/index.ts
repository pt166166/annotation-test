import { requestClient } from '#/api/request'

enum Api {
  ASSET_LIST = '/api/ai/predic/asset',
}

/**
 * 资产统计维度
 */
export async function getPredicAssetList(params: any) {
  return requestClient.get<any>(`${Api.ASSET_LIST}`, { params })
}

/**
 * 识别结果维度
 */
export async function getPredicResultList(params: any) {
  return requestClient.get<any>(`/api/ai/predic/object`, { params })
}

/**
 * 检测任务详情列表
 */
export async function getPredicList(params: any) {
  return requestClient.get<any>(`/api/ai/predic/list`, { params })
}

/**
 * 获取已巡资产数量
 */
export async function getCount(params: any) {
  return requestClient.get<any>(`/api/ai/predic/count`, { params })
}

/**
 * 目标结果统计计数
 */
export async function getObjectCount(params: any) {
  return requestClient.get<any>(`/api/ai/predic/object_count`, { params })
}

/**
 * 获取模型列表
 */
export async function getModelsList(params?: any) {
  return requestClient.get<any>(`/api/ai/tag/models`, { params })
}

/**
 * 获取标签列表
 */
export async function getTagList(params?: any) {
  return requestClient.get<any>(`/api/ai/tag/tags`, { params })
}
