<template>
  <Modal
    :append-to-main="true"
    :title="isEdit ? '编辑资产类型' : '新增资产类型'"
  >
    <BaseForm>
      <template #props>
        <div
          class="relative flex min-h-[32px] w-full flex-wrap items-center gap-[6px] rounded-[8px] border px-3 py-1 pr-[60px] text-[12px]"
        >
          <div
            v-for="(item, index) in attributes"
            :key="item.name"
            class="flex items-center justify-between rounded-[4px] bg-[#F4F4F5] px-2 py-1 text-[#A8AEB9]"
          >
            <span class="mr-1 inline-block">{{ item.name }}</span>
            <ElIcon
              class="cursor-pointer"
              @click="handleCloseOption(index)"
              v-if="!item.fixed"
            >
              <Close class="text-[#333]" />
            </ElIcon>
          </div>
          <ElButton
            class="absolute right-[4px] top-[6px] z-10 text-[#000]"
            link
            :icon="Plus"
            type="primary"
            @click="handleAddOption"
          >
            新增
          </ElButton>
        </div>
      </template>
    </BaseForm>
    <div class="pl-[40px] text-[14px] text-[#E6A23C]">
      <el-icon><WarningFilled /></el-icon>
      添加资产类型时，请务必填写
      <span class="text-[#0960be]">资产名称、资产内容及对应桩号</span>
      。否则算法无法参与识别，仅能进行信息展示!
    </div>
    <!-- 添加资产属性弹框 -->
    <AttributeModal @add-attribute="addAttribute" />
  </Modal>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

import { useVbenForm, useVbenModal } from '@vben/common-ui'

import { Close, Plus, WarningFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

import {
  addAssetsType,
  getAssetsTypeByRoad,
  updateAssetsType,
} from '#/api/dataAssets'

import AddAttributeModal from './AddAttributeModal.vue'

const emit = defineEmits(['refresh'])
const isEdit = ref(false)
let editId: any = null
let road_id: null | number = null
const attributes = ref<any>([])

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: () => {
    handleSubmit()
  },
  onOpenChange(isOpen: boolean) {
    attributes.value = []
    if (isOpen) {
      const params = modalApi.getData<Record<string, any>>()
      // console.log('传递参数', params)
      if (params.type === 'add') {
        road_id = params.data?.id
      }
      if (params.type === 'edit') {
        editId = params.data?.id
        road_id = params.data?.road_id
        setValues({ name: params.data?.name })
        // 查询路段的资产类型
        getAssetsTypeByRoad({ type_id: params.data?.id, road_id }).then(
          (res: any) => {
            // console.log('资产类型', res)
            if (res[0] && res[0].attributes && res[0].attributes.columns) {
              attributes.value = res[0].attributes.columns
            }
          },
        )
      }

      isEdit.value = params.type === 'edit'
    }
  },
})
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
      component: 'Input',
      componentProps: {
        placeholder: '请输入资产类型',
      },
      fieldName: 'name',
      label: '资产类型',
      rules: 'required',
    },
    {
      component: 'custom',
      fieldName: 'props',
      label: '资产属性',
    },
  ],
})
// 添加资产属性弹框
const [AttributeModal, AttributeModalApi] = useVbenModal({
  // 连接抽离的组件
  connectedComponent: AddAttributeModal,
})
// 添加资产属性
const handleAddOption = () => {
  AttributeModalApi.open()
}
const addAttribute = (data: any) => {
  attributes.value.push(data)
  // eslint-disable-next-line unicorn/no-array-reduce
  attributes.value = attributes.value.reduce((acc: any, current: any) => {
    if (!acc.some((item: any) => item.name === current.name)) {
      acc.push(current)
    }
    return acc
  }, [])
}
// 删除资产属性
const handleCloseOption = (index: number) => {
  attributes.value.splice(index, 1)
}

function handleSubmit() {
  validate().then(async (res) => {
    if (res.valid) {
      if (!attributes.value || attributes.value.length === 0) {
        ElMessage.error('资产属性不能为空！')
        return
      }
      const values = await getValues()
      // console.log('attributes', attributes.value)
      // console.log(`表单数据：${JSON.stringify(values)}`)
      // const columns = attributes.value.map((item: any) => {
      //   return { name: item }
      // })
      const act = isEdit.value ? updateAssetsType : addAssetsType
      const params = isEdit.value
        ? { type_id: editId, ...values, columns: attributes.value }
        : { road_id, ...values, columns: attributes.value }
      act(params).then(() => {
        ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
        emit('refresh')
        modalApi.close()
      })
    }
  })
}
</script>
