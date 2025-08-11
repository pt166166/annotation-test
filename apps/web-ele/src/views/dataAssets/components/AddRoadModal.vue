<template>
  <Modal :title="isEdit ? '编辑路段' : '新增路段'"> <BaseForm /> </Modal>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

import { useVbenForm, useVbenModal } from '@vben/common-ui'

import { ElMessage } from 'element-plus'

import { addRoad, updateRoad } from '#/api/dataAssets'

const emit = defineEmits(['refresh'])

const isEdit = ref(false)
let editId: any = null
const [BaseForm, { getValues, validate, setValues }] = useVbenForm({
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
  schema: [
    {
      // 组件需要在 #/adapter.ts内注册，并加上类型
      component: 'Input',
      // 对应组件的参数
      componentProps: {
        placeholder: '请输入路段名称',
      },
      // 字段名
      fieldName: 'name',
      // 界面显示的label
      label: '路段名称',
      rules: 'required',
    },
  ],
})
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: () => {
    handleSubmit()
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      editId = null
      const params = modalApi.getData<Record<string, any>>()
      // console.log('传递参数', params.data)
      editId = params.data?.id
      setValues({ name: params.data?.name })
      isEdit.value = params.type === 'edit'
    }
  },
})

function handleSubmit() {
  validate().then(async (res) => {
    if (res.valid) {
      const values = await getValues()
      // console.log(`表单数据：${JSON.stringify(values)}`)
      const act = isEdit.value ? updateRoad : addRoad
      const params = isEdit.value ? { road_id: editId, ...values } : values
      act(params).then(() => {
        ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
        emit('refresh')
        modalApi.close()
      })
    }
  })
}
</script>
