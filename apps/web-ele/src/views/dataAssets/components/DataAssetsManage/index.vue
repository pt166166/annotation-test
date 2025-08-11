<template>
  <Page>
    <div class="w-full">
      <Grid>
        <template #toolbar-tools>
          <ElButton class="mr-2" type="primary" @click="openModal('add', null)">
            添加数据
          </ElButton>
          <ElUpload
            :auto-upload="false"
            :show-file-list="false"
            accept=".xlsx, .xls"
            :on-change="fileChange"
          >
            <ElButton> 导入 </ElButton>
          </ElUpload>
        </template>
        <template #action="{ row }">
          <ElButton link type="primary" @click="openModal('edit', row)">
            编辑
          </ElButton>
          <ElPopconfirm
            class="box-item"
            title="确认删除？"
            placement="bottom"
            @confirm="deleteRow(row)"
          >
            <template #reference>
              <ElButton link type="danger">删除</ElButton>
            </template>
          </ElPopconfirm>
        </template>
      </Grid>
    </div>
    <!-- 新增路段模态框 -->
    <Modal @refresh="getAssetsData" />
    <!-- 导入数据后，二次确认是否保存 -->
    <UploadModal @refresh="getAssetsData" />
  </Page>
</template>

<script setup lang="ts">
import type { VxeGridProps } from '#/adapter/vxe-table'
import type { dataAssetsApi } from '#/api/dataAssets/index'

import { Page, useVbenModal } from '@vben/common-ui'

import { ElMessage } from 'element-plus'

import { useVbenVxeGrid } from '#/adapter/vxe-table'
import { deleteAssets, getAssetsInfo, uploadAssets } from '#/api/dataAssets'

import AddDataAssetsModal from './AddDataAssetsModal.vue'
import SaveUploadModal from './SaveUploadModal.vue'

interface RowType {
  id: number
  name: string
  road: string
}

let road_id: number | string = ''
let type_id: number | string = ''
let currentPage = 1
let pageSize = 20

const gridOptions: VxeGridProps<RowType> = {
  columns: [],
  data: [],
  pagerConfig: {
    enabled: true,
    total: 0,
  },
  sortConfig: {
    multiple: true,
  },
  toolbarConfig: {
    custom: true,
    refresh: true,
    zoom: true,
  },
  border: false,
  stripe: true,
  height: '700px',
  scrollY: {
    enabled: true,
    gt: 0,
  },
  showOverflow: true,
}

// const formOptions: VbenFormProps = {
//   // 默认展开
//   collapsed: false,
//   schema: [
//     {
//       fieldName: 'name',
//       component: 'Input',
//       componentProps: {
//         placeholder: '请输入',
//       },
//       label: '名称',
//     },
//   ],
//   // 控制表单是否显示折叠按钮
//   showCollapseButton: false,
//   submitButtonOptions: {
//     content: '查询',
//   },
//   // 是否在字段值改变时提交表单
//   submitOnChange: false,
//   // 按下回车时是否提交表单
//   submitOnEnter: true,

//   handleSubmit: (values) => {
//     // console.log('提交表单', values)
//     getAssetsData()
//   },
// }

const [Grid, gridApi] = useVbenVxeGrid({
  // formOptions,
  gridOptions,
  gridEvents: {
    pageChange: (page: any) => {
      // console.log('pageChange', page)
      currentPage = page.currentPage
      pageSize = page.pageSize
      gridApi.setGridOptions({
        pagerConfig: { currentPage, pageSize },
      })
      getAssetsData()
    },
  },
})
const init = (params: dataAssetsApi.DataAssetsParams) => {
  road_id = params.road_id
  type_id = params.type_id
  getAssetsData()
}
// 获取资产数据
const getAssetsData = async () => {
  if (!road_id) return
  gridApi.setLoading(true)
  const params = { road_id, type_id, page: currentPage, size: pageSize }
  const res = await getAssetsInfo(params)
  gridApi.setLoading(false)
  // console.log('资产数据', res)
  if (res && res.list) {
    const data = res.list.map((item: any) => {
      return {
        id: item.id,
        type_id: item.type_id,
        ...item.attributes,
      }
    })

    // const keys = ['id', 'type_id', ...Object.keys(res.list[0].attributes)]
    const keys = Object.keys(res.list[0].attributes)

    const remoteColumns = keys.map((item) => {
      return {
        field: item,
        title: item,
        width: 120,
      }
    })

    gridApi.setGridOptions({
      columns: [
        // { title: '序号', type: 'seq', width: 50 },
        ...remoteColumns,
        {
          field: 'action',
          fixed: 'right',
          slots: { default: 'action' },
          title: '操作',
          width: 180,
        },
      ],
      data,
      pagerConfig: { total: res.total, currentPage, pageSize },
    })
  } else {
    gridApi.setGridOptions({ columns: [], data: [], pagerConfig: { total: 0 } })
  }
}

const [Modal, modalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: AddDataAssetsModal,
})
const [UploadModal, uploadModalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: SaveUploadModal,
})
const openModal = (type: string, data: any) => {
  modalApi.setData({ type, data, road_id, type_id }).open()
}

// 删除
const deleteRow = (row: any) => {
  deleteAssets({ id: row.id }).then(() => {
    ElMessage.success('删除成功')
    getAssetsData()
  })
}
const fileChange = (file: any) => {
  console.log('文件上传', file)
  const formData = new FormData()
  // 使用file.raw获取原始文件对象，而不是整个file对象
  formData.append('file', file.raw)
  uploadAssets({ road_id, type_id, formData })
    .then((res) => {
      console.log('上传成功', res)
      ElMessage.success('导入成功')
      uploadModalApi.setData(res).open()
    })
    .catch((error) => {
      console.error('上传失败', error)
      ElMessage.error('导入失败')
    })
}

defineExpose({ init })
</script>

<style scoped lang="scss"></style>
