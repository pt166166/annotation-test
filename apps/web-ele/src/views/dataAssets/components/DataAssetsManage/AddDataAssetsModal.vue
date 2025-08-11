<template>
  <Modal :title="isEdit ? '编辑数据' : '添加数据'">
    <BaseForm />
  </Modal>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

import { useVbenForm, useVbenModal } from '@vben/common-ui'

import { ElMessage } from 'element-plus'

import { addAssets, getAssetsTypeByRoad, updateAssets } from '#/api/dataAssets'

const emit = defineEmits(['refresh'])
const isEdit = ref(false)
let editId: any = null
let type_id: null | number = null
let road_id: null | number = null
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: () => {
    handleSubmit()
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const params = modalApi.getData<Record<string, any>>()
      // console.log('传递参数', params)
      isEdit.value = params.type === 'edit'
      // 查询路段的资产类型
      type_id = params.type_id
      road_id = params.road_id
      getAssetsTypeByRoad({ type_id, road_id }).then((res: any) => {
        const columns = res[0]?.attributes?.columns
        // console.log('资产类型', columns)
        if (columns && columns.length > 0) {
          const arr = columns.sort((a, b) => {
            // 如果 a 有 fixed:1 而 b 没有，a 排在前面
            if (a.fixed === 1 && b.fixed !== 1) {
              return -1
            }
            // 如果 b 有 fixed:1 而 a 没有，b 排在前面
            if (b.fixed === 1 && a.fixed !== 1) {
              return 1
            }
            // 其他情况保持原顺序
            return 0
          })
          const Schemas = arr.map((item: any) => {
            return {
              component: 'Input',
              componentProps: {
                placeholder: `请输入${item.name}`,
              },
              fieldName: item.name,
              label: item.name,
              rules: 'required',
            }
          })
          setState({ schema: Schemas })
          // 编辑数据回显
          if (params.type === 'edit') {
            editId = params.data?.id
            setValues(params.data)
          }
        }
      })
    }
  },
})
const [BaseForm, { getValues, validate, setState, setValues }] = useVbenForm({
  showDefaultActions: false,
  commonConfig: {
    // 所有表单项
    componentProps: {
      class: 'w-full',
    },
  },
  // 垂直布局，label和input在不同行，值为vertical
  // 水平布局，label和input在同一行
  layout: 'horizontal',
  schema: [],
})
function handleSubmit() {
  validate().then(async (res) => {
    if (res.valid) {
      const values = await getValues()
      // console.log(`表单数据：${JSON.stringify(values)}`)
      const act = isEdit.value ? updateAssets : addAssets
      const params = isEdit.value
        ? { id: editId, road_id, type_id, data: values }
        : { road_id, type_id, data: values }
      act(params).then(() => {
        ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
        emit('refresh')
        modalApi.close()
      })
    }
  })
}
</script>
