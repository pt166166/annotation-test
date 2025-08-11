import { requestClient } from '#/api/request'

export namespace dataAssetsApi {
  // 资产数据请求参数
  export interface DataAssetsParams {
    road_id: number | string
    type_id: number | string
    attributes?: string
    page?: number
    size?: number
  }
}

enum Api {
  ROAD_LIST = '/api/asset/road/all',
}

/**
 * 获取路段数据
 */
export async function getRoadInfo() {
  return requestClient.get<any>(Api.ROAD_LIST)
}

/**
 * 获取项目数据
 */
export async function getProjectInfo() {
  return requestClient.get<any>('/api/asset/project/all')
}

/**
 * 新增路段
 */
export async function addRoad(params: any) {
  return requestClient.get<any>('/api/asset/road/create', { params })
}

/**
 * 修改路段
 */
export async function updateRoad(params: any) {
  return requestClient.get<any>('/api/asset/road/update', { params })
}

/**
 * 删除路段
 */
export async function deleteRoad(params: any) {
  const { road_id } = params
  return requestClient.post<any>(`/api/asset/road/delete?road_id=${road_id}`)
}

/**
 * 查询路段的资产类型
 */
export async function getAssetsTypeByRoad(params: any) {
  return requestClient.get<any>('/api/asset/road/type/query', { params })
}

/**
 * 查询资产类型固定字段
 */
export async function getFixedField(params: any) {
  return requestClient.get<any>('/api/asset/road/type/base', { params })
}

/**
 * 新增资产类型
 */
export async function addAssetsType(params: any) {
  const { road_id, name, columns } = params
  const data = { columns }
  return requestClient.post<any>(
    `/api/asset/road/type/create?road_id=${road_id}&name=${name}`,
    { ...data },
  )
}

/**
 * 修改资产类型
 */
export async function updateAssetsType(params: any) {
  const { type_id, name, columns } = params
  const data = { columns }
  return requestClient.post<any>(
    `/api/asset/road/type/update?type_id=${type_id}&name=${name}`,
    { ...data },
  )
}

/**
 * 删除资产类型
 */
export async function deleteAssetsType(params: any) {
  const { road_id, type_id } = params
  return requestClient.post<any>(
    `/api/asset/road/type/delete?road_id=${road_id}&type_id=${type_id}`,
  )
}

/**
 * 获取资产数据
 */
export async function getAssetsInfo(params: dataAssetsApi.DataAssetsParams) {
  return requestClient.get<any>('/api/asset/info/list', {
    params,
  })
}

/**
 * 新增资产数据
 */
export async function addAssets(params: any) {
  const { type_id, road_id, data } = params
  return requestClient.post<any>(
    `/api/asset/info/detail/create?type_id=${type_id}&road_id=${road_id}`,
    {
      ...data,
    },
  )
}

/**
 * 编辑资产数据
 */
export async function updateAssets(params: any) {
  const { type_id, road_id, id, data } = params
  return requestClient.post<any>(
    `/api/asset/info/detail/update?type_id=${type_id}&road_id=${road_id}&id=${id}`,
    {
      ...data,
    },
  )
}

/**
 * 删除资产
 */
export async function deleteAssets(params: any) {
  const { id } = params
  return requestClient.post<any>(`/api/asset/info/detail/delete?id=${id}`)
}

/**
 * 导入资产
 */
export async function uploadAssets(params: any) {
  const { type_id, road_id, formData } = params

  return requestClient.post<any>(
    `/asset/upload/excel?typeId=${type_id}&roadId=${road_id}`,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data;charset=UTF-8' } },
  )
}

/**
 * 保存导入的资产
 */
export async function saveUploadAssets(params: any) {
  return requestClient.post<any>(`/asset/save`, params)
}
