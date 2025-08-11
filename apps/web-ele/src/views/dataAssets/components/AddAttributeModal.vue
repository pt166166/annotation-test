<template>
  <Modal title="新增资产属性">
    <BaseForm />
  </Modal>
</template>
<script lang="ts" setup>
import { useVbenForm, useVbenModal } from '@vben/common-ui'

const emit = defineEmits(['addAttribute'])

const [BaseForm, { getValues, validate }] = useVbenForm({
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
        placeholder: '请输入资产属性',
        trim: true,
      },
      // 字段名
      fieldName: 'name',
      // 界面显示的label
      label: '资产属性',
      rules: 'required',
    },
  ],
})
const [Modal, ModalApi] = useVbenModal({
  draggable: true,
  onConfirm: () => {
    handleSubmit()
  },
})

function handleSubmit() {
  validate().then(async (res) => {
    if (res.valid) {
      const values = await getValues()
      // console.log(`表单数据：${JSON.stringify(values)}`)
      values.name && emit('addAttribute', { name: values.name.trim() })
      ModalApi.close()
    }
  })
}
</script>
