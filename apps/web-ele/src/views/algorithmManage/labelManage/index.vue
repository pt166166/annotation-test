<template>
  <page>
    <ElCard>
      <template #header>
        <div class="font-bold">AI算法库</div>
      </template>
      <div class="flex w-full flex-row flex-wrap gap-3">
        <div
          class="flex min-h-[50px] w-[19%] justify-between rounded-[6px] bg-[#EFF7FF] p-3"
          v-for="(item, index) in modelsList"
          :key="item.id"
        >
          <span class="text-[14px] font-bold">{{ item.name }}</span>
          <img :src="imageMap[index] || imageMap[2]" width="50px" alt="" />
        </div>
      </div>
    </ElCard>
    <ElCard class="mt-4">
      <template #header>
        <div class="font-bold">标签总数：{{ tagList.length }}</div>
      </template>
      <div class="flex w-full flex-row flex-wrap gap-3">
        <div
          class="label-item flex justify-between"
          :style="{ backgroundColor: getRandomHexColor() }"
          v-for="item in tagList"
          :key="item.id"
        >
          <span class="text-[14px] text-[#fff]"> {{ item.describe }} </span>
        </div>
      </div>
    </ElCard>
    <ElCard class="mt-4">
      <template #header>
        <div class="font-bold">
          模型对应标签信息：{{ tagListByModel.length }}
        </div>
      </template>
      <ElTabs
        v-model="activeModel"
        type="card"
        class="demo-tabs"
        @tab-change="handleClick"
      >
        <ElTabPane
          :label="mode.name"
          :name="mode.id"
          v-for="mode in modelsList"
          :key="mode.id"
        >
          <div class="flex w-full flex-row flex-wrap gap-3">
            <div
              class="label-item flex justify-between"
              :style="{ backgroundColor: getRandomHexColor() }"
              v-for="item in tagListByModel"
              :key="item.id"
            >
              <span class="text-[14px] text-[#fff]">
                {{ item.describe }}
              </span>
            </div>
          </div>
        </ElTabPane>
      </ElTabs>
    </ElCard>
  </page>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { getModelsList, getTagList } from '@/api/algorithmManage'
import check2 from '@/assets/images/check-0.png'
import check1 from '@/assets/images/check-1.png'
import check0 from '@/assets/images/check-2.png'

const imageMap = ref<any[]>([check0, check1, check2])

interface ModelInfo {
  id: number
  name: string
  ver: number
  labels: number
}
interface TagInfo {
  id: number
  describe: string
  category: number
  model_id: number
}
const activeModel = ref<any>(null)
const modelsList = ref<ModelInfo[]>([])
const tagList = ref<TagInfo[]>([])
const tagListByModel = ref<TagInfo[]>([])

const fetchModelsList = async () => {
  const res = await getModelsList()
  // console.log('模型列表', res)
  modelsList.value = res
  activeModel.value = modelsList.value[0]?.id
  fetchTagListByModel()
}

const fetchTagList = async () => {
  const res = await getTagList()
  // console.log('标签列表', res)
  tagList.value = res
}
fetchModelsList()
fetchTagList()

const getRandomHexColor = () => {
  // 确保RGB总和不超过600（避免太接近白色）
  let b, g, r
  do {
    r = Math.floor(Math.random() * 256)
    g = Math.floor(Math.random() * 256)
    b = Math.floor(Math.random() * 256)
  } while (r + g + b > 600)
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}
const fetchTagListByModel = async () => {
  // tagListByModel.value = getRandomHalf(tagList.value)
  const res = await getTagList({ model_id: activeModel.value })

  tagListByModel.value = res
}
const handleClick = () => {
  // console.log(activeModel.value)
  fetchTagListByModel()
}

// const getRandomHalf = (arr: any) => {
//   // 1. 复制原数组避免修改原数据
//   const shuffled = [...arr]

//   // 2. Fisher-Yates 洗牌算法随机排序
//   for (let i = shuffled.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1))
//     ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
//   }

//   // 3. 计算需要取出的数量（一半，向下取整）
//   const halfCount = Math.floor(shuffled.length / 2)

//   // 4. 返回前一半数据
//   return shuffled.slice(0, halfCount)
// }
</script>

<style scoped lang="scss">
.label-item {
  @apply rounded-[8px] px-3 py-1;
}
</style>
