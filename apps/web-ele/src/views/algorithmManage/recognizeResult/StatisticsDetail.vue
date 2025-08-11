<template>
  <Drawer
    title="算法识别结果"
    class="drawer-container position-relative w-[600px]"
    :footer="false"
  >
    <div title="" class="flex flex-col items-start px-10 text-[14px]">
      <div>
        <span class="text-[#606266]">路段信息：</span>
        <span class="text-[#787A7D]">{{ assetsInfo.road_name }}</span>
      </div>
      <div class="mb-2 mt-2">
        <span class="text-[#606266]">任务名称：</span>
        <span class="text-[#787A7D]">{{ assetsInfo.task_name }}</span>
      </div>
      <div>
        <span class="text-[#606266]">飞行时间：</span>
        <span class="text-[#787A7D]">{{ assetsInfo.task_time }}</span>
      </div>
      <el-radio-group
        v-model="onlyException"
        class="mt-4"
        @change="getPredicDetail"
      >
        <el-radio value="1">全部</el-radio>
        <el-radio value="2">只看有差异数据</el-radio>
      </el-radio-group>
    </div>

    <div class="p-10 pt-4">
      <ElTimeline>
        <ElTimelineItem
          :timestamp="item.create_time"
          placement="top"
          v-for="item in detailList"
          :key="item.id"
        >
          <el-card>
            <div class="flex flex-col">
              <span
                class="font-bold"
                :class="{ 'text-[red]': item.error_state !== 0 }"
              >
                {{ item.asset_name }}
              </span>

              <el-image
                style="width: 100px; margin: 10px 0"
                :src="item.img_url"
                :zoom-rate="1.2"
                :max-scale="7"
                :min-scale="0.2"
                :preview-src-list="[item.img_url]"
                show-progress
                :initial-index="4"
                fit="cover"
              />
              <div class="title-wrap">
                <div class="title">算法模型</div>
                <div class="text-[#787A7D]">{{ item.model_name }}</div>
              </div>
              <div class="title-wrap mb-2 mt-2">
                <div class="title">识别结果</div>
                <ElTag type="success" v-if="item.error_state === 0">正常</ElTag>
                <ElTag type="danger" v-else>异常</ElTag>
              </div>
              <div class="title-wrap mb-2" v-if="item.error_state !== 0">
                <div class="title">差异说明</div>
                <div class="text-[#787A7D]">{{ item.tag_alias }}</div>
              </div>
              <div class="title-wrap">
                <div class="title">位置信息</div>
                <div class="text-[#787A7D]">{{ item.asset_pos }}</div>
              </div>
            </div>
          </el-card>
        </ElTimelineItem>
      </ElTimeline>
    </div>
  </Drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { useVbenDrawer } from '@vben/common-ui'

import { getPredicList } from '@/api/algorithmManage'

interface InfoType {
  task_id?: null | number
  road_name?: string
  task_name?: string
  task_time?: string
}
interface detailType {
  id: number
  img_url: string
  create_time: string
  error_state: number
  asset_name: string
  asset_pos: string
  tag_alias: string
  model_name: string
}
const assetsInfo = ref<InfoType>({
  task_id: null, // 根据实际类型填写默认值
  road_name: '',
  task_name: '',
  task_time: '',
})

const detailList = ref<detailType[]>([])
const onlyException = ref('1')

const [Drawer, drawerApi] = useVbenDrawer({
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const data = drawerApi.getData<Record<string, any>>()
      // console.log('传递数据', data)
      onlyException.value = data.checkDifference ? '2' : '1'
      assetsInfo.value = data.row
      getPredicDetail()
    }
  },
})

// 检测任务详情列表 status
const getPredicDetail = async () => {
  const { task_id } = assetsInfo.value
  if (!task_id) return
  const params =
    onlyException.value === '2' ? { err_status: 1, task_id } : { task_id }
  const res = await getPredicList(params)
  // console.log('详情列表', res)
  if (res && res.list && res.list.length > 0) {
    detailList.value = res.list
  }
}
</script>

<style lang="scss" scoped>
.title-wrap {
  @apply flex flex-row;
}

.title {
  @apply mr-5 text-[#606266];
}
</style>
