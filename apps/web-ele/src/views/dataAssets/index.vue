<template>
  <Page>
    <div class="flex min-h-[calc(100vh-120px)] gap-4">
      <div class="relative w-[280px] bg-[#fff] p-3">
        <div class="mb-3 flex items-center justify-between">
          <span class="font-bold">路段列表</span>
          <ElButton
            v-show="!editMode"
            type="primary"
            size="small"
            @click="handleStartEdit"
          >
            编辑
          </ElButton>
          <ElButton v-show="editMode" size="small" @click="handleStartEdit">
            退出
          </ElButton>
        </div>
        <ElInput v-model="filterText" class="mb-2 w-60" placeholder="搜索" />
        <ElTree
          ref="treeRef"
          style="max-width: 600px"
          :data="treeData"
          :props="defaultProps"
          :current-node-key="currentNodeKey"
          node-key="key"
          :highlight-current="true"
          @node-click="handleNodeClick"
          :filter-node-method="filterNode"
        >
          <template #default="{ node, data }">
            <div class="flex w-full items-center justify-between">
              <span>{{ node.label }}</span>
              <div
                v-show="editMode"
                class="felx items-center gap-2"
                @click="preventDefault($event)"
              >
                <ElTooltip
                  content="新增资产类型"
                  placement="top"
                  v-if="data.type === 'road'"
                >
                  <ElIcon
                    @click.stop="openAssetsModal('add', data)"
                    v-if="data.type === 'road'"
                  >
                    <CirclePlus color="#A8ABB2" />
                  </ElIcon>
                </ElTooltip>
                <span class="mx-2 my-0 inline-block">
                  <!-- <ElTooltip
                    :content="
                      data.type === 'road' ? '编辑路段' : '编辑资产类型'
                    "
                    placement="top"
                  > -->
                  <ElIcon @click.stop="handleEdit(data)">
                    <EditPen color="#A8ABB2" />
                  </ElIcon>
                  <!-- </ElTooltip> -->
                </span>
                <!-- <ElTooltip content="删除" placement="top"> -->
                <ElPopconfirm
                  class="box-item"
                  title="确认删除？"
                  placement="bottom"
                  @confirm.stop="deleteRow(data)"
                >
                  <template #reference>
                    <ElIcon><Delete color="red" /></ElIcon>
                  </template>
                </ElPopconfirm>
                <!-- </ElTooltip> -->
              </div>
            </div>
          </template>
        </ElTree>
        <ElButton
          v-show="editMode"
          type="primary"
          :icon="Plus"
          @click="openRoadModal('add', null)"
          class="absolute bottom-0 right-0 w-full"
        >
          新增路段
        </ElButton>
      </div>
      <div class="h-[calc(100vh-120px)] flex-1 overflow-y-auto bg-[#fff] p-3">
        <DataAssetsManage ref="assetsDataRef" />
      </div>
    </div>
    <!-- 新增路段模态框 -->
    <RoadModal @refresh="getRoads" />
    <!-- 资产类型模态框 -->
    <AssetsModal @refresh="getRoads" />
  </Page>
</template>

<script setup lang="ts">
import type { TreeInstance } from 'element-plus'

import type { dataAssetsApi } from '#/api/dataAssets'

import { ref, watch } from 'vue'

import { useVbenModal } from '@vben/common-ui'

import { CirclePlus, Delete, EditPen, Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

import { deleteAssetsType, deleteRoad, getRoadInfo } from '#/api/dataAssets'

import AddDataAssetsTypeModal from './components/AddDataAssetsTypeModal.vue'
import AddRoadModal from './components/AddRoadModal.vue'
import DataAssetsManage from './components/DataAssetsManage/index.vue'

interface Tree {
  id: number
  road_id: number
  name: string
  children?: Tree[]
}
const filterText = ref('')
const treeRef = ref<TreeInstance>()
const assetsDataRef = ref<any>(null)
const treeData = ref<Tree[]>([])
const editMode = ref(false)
const currentNodeKey = ref(null)
const defaultProps = {
  children: 'children',
  label: 'name',
}
watch(filterText, (val: string) => {
  treeRef.value!.filter(() => val)
})
const [RoadModal, RoadModalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: AddRoadModal,
})
const [AssetsModal, assetsModalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: AddDataAssetsTypeModal,
})
// 获取路段数据
const getRoads = async () => {
  const res = await getRoadInfo()
  // console.log('路段数据', res)
  if (res && res.length > 0) {
    currentNodeKey.value = res[0].id
    treeData.value = res
    const road_id = res[0].id
    const type_id = res[0]?.children[0]?.id
    if (road_id && type_id) {
      assetsDataInit({ road_id, type_id })
    }
  } else {
    treeData.value = []
  }
}
getRoads()
// 点击树节点
const handleNodeClick = (data: any) => {
  // console.log(data)
  if (data.type === 'assets_type') {
    // 根据资产类型获取资产数据
    const { road_id, id: type_id } = data
    assetsDataInit({ road_id, type_id })
  }
}
// 获取资产数据
const assetsDataInit = (params: dataAssetsApi.DataAssetsParams) => {
  assetsDataRef.value?.init(params)
}

// 开启编辑模式
const handleStartEdit = () => {
  editMode.value = !editMode.value
}
// 添加路段
const openRoadModal = (type: string, data: any) => {
  RoadModalApi.setData({ type, data }).open()
}
// 添加资产类型
const openAssetsModal = (type: string, data: any) => {
  assetsModalApi.setData({ type, data }).open()
}
// 编辑
const handleEdit = (data: any) => {
  if (data.type === 'road') {
    openRoadModal('edit', data)
  } else {
    openAssetsModal('edit', data)
  }
}
// 删除
const deleteRow = (data: any) => {
  const { id, type } = data
  if (type === 'road') {
    deleteRoad({ road_id: id }).then(() => {
      ElMessage.success('删除成功')
      getRoads()
    })
  }
  if (type === 'assets_type') {
    deleteAssetsType({ type_id: id, road_id: data.road_id }).then(() => {
      ElMessage.success('删除成功')
      getRoads()
    })
  }
}
const preventDefault = (e: Event) => {
  e.stopPropagation()
}
const filterNode: any = (value: string, data: Tree) => {
  if (!value) return true
  return data.name.includes(value)
}
</script>

<style scoped lang="scss">
/* 鼠标点击时节点的背景颜色 */
:deep(.el-tree-node:focus > .el-tree-node__content) {
  color: #006be6;
  /* stylelint-disable-next-line declaration-property-value-no-unknown */
  background-color: rgba($color: #d9e9fb, $alpha: 100%) !important;
}

/* 鼠标浮动过的背景颜色 */
:deep(.el-tree-node__content:hover) {
  // background: #0074b7;
  // color: #006be6;
}

/* 鼠标失去焦点时节点背景的颜色 */
:deep(.el-tree-node.is-current > .el-tree-node__content) {
  // font-weight: bold;
  color: #006be6;
  /* stylelint-disable-next-line declaration-property-value-no-unknown */
  background: rgba($color: #d9e9fb, $alpha: 100%) !important;
}
</style>
