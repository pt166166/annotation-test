<template>
  <Modal class="w-[60%]" title="即将导入以下内容，请补充并确认">
    <Grid />
  </Modal>
</template>

<script setup lang="ts">
import type { VxeGridProps } from '#/adapter/vxe-table'

import { useVbenModal } from '@vben/common-ui'

import { ElMessage } from 'element-plus'

import { useVbenVxeGrid } from '#/adapter/vxe-table'
import { saveUploadAssets } from '#/api/dataAssets'

interface RowType {
  id: number
  name: string
  road: string
}
const emit = defineEmits(['refresh'])
let road_id: number | string = ''
let type_id: number | string = ''
let currentPage = 1
let pageSize = 20
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: () => {
    handleSubmit()
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const params = modalApi.getData<Record<string, any>>()
      console.log('传递参数', params)
      if (params && params && params.attributes.length > 0) {
        road_id = params.road_id
        type_id = params.type_id
        const keys = Object.keys(params.attributes[0])

        const columns = keys.map((item) => {
          return {
            field: item,
            title: item,
            width: 120,
          }
        })
        gridApi.setGridOptions({
          columns,
          data: params.attributes,
          pagerConfig: {
            total: params.attributes.length,
            currentPage,
            pageSize,
          },
        })
      }
    }
  },
})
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
  border: false,
  stripe: true,
  height: '600px',
  scrollY: {
    enabled: true,
    gt: 0,
  },
  showOverflow: true,
}
const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions,
  gridEvents: {
    pageChange: (page: any) => {
      currentPage = page.currentPage
      pageSize = page.pageSize
    },
  },
})
function handleSubmit() {
  const data = { road_id, type_id, attributes: gridApi.grid.data }
  saveUploadAssets(data).then(() => {
    ElMessage.success('保存成功')
    emit('refresh')
    modalApi.close()
  })
}
</script>
