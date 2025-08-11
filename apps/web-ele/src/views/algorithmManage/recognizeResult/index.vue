<template>
  <page>
    <ElTabs
      v-model="currentRoadId"
      @tab-change="handleClick"
      class="bg-white p-2"
    >
      <ElTabPane
        v-for="item in projectData"
        :key="item.value"
        :label="item.label"
        :name="item.value"
      >
        <Grid>
          <template #toolbar-tools>
            <div class="absolute left-0 top-2" v-if="gridType === 1">
              已巡资产数量：{{ totalPredicCount }}
            </div>
            <div class="absolute left-0 top-2" v-if="gridType === 2">
              <span>模型数量：{{ totalObjectCount.model_count }}</span>
              <span class="mx-8 inline-block">
                标签数量：{{ totalObjectCount.lable_count }}
              </span>
              <span>识别次数：{{ totalObjectCount.object_count }}</span>
            </div>
          </template>
          <template #difference="{ row }">
            <ElButton
              v-show="row.info && row.info.length > 0"
              link
              type="primary"
              @click="openDrawer(row, el)"
              v-for="el in row.info"
              :key="el.task_id"
            >
              {{ getshowName(el, row.info) }}
            </ElButton>
            <span v-show="!row.info || row.info.length === 0">无差异</span>
          </template>
          <template #action="{ row }">
            <ElButton link type="primary" @click="openDrawer(row)">
              查看
            </ElButton>
          </template>
        </Grid>
      </ElTabPane>
    </ElTabs>
    <!-- 差异说明、查看 -->
    <Drawer />
  </page>
</template>

<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui'

import type { VxeGridProps } from '#/adapter/vxe-table'

import { nextTick, ref } from 'vue'

import { useVbenDrawer } from '@vben/common-ui'

import {
  getCount,
  getObjectCount,
  getPredicAssetList,
  getPredicResultList,
} from '@/api/algorithmManage'
import { getProjectInfo } from '@/api/dataAssets'

import { useVbenVxeGrid } from '#/adapter/vxe-table'

import { predicColumns, resultColumns } from './index'
import StatisticsDetail from './StatisticsDetail.vue'

interface RowType {
  id: number
  name: string
  road: string
}

const getshowName = (el: any, info: any) => {
  if (el.tag_alias) {
    return el.task_id === info[info.length - 1].task_id
      ? el.tag_alias
      : `${el.tag_alias},`
  }
  return ''
}

const currentRoadId = ref<null | number | undefined>(null)

const projectData = ref<{ label: string; value: number }[]>([])

const totalPredicCount = ref(0)
const totalObjectCount = ref({
  model_count: 0,
  lable_count: 0,
  object_count: 0,
})

const gridType = ref(1)

// 查看算法识别结果
const [Drawer, drawerApi] = useVbenDrawer({
  // 连接抽离的组件
  connectedComponent: StatisticsDetail,
  placement: 'right',
})
const openDrawer = (row: any, el?: any) => {
  const params = el ? { row, checkDifference: true } : { row }
  drawerApi.setData(params).open()
}

let currentPage = 1
let pageSize = 20

const gridOptions: VxeGridProps<RowType> = {
  columns: predicColumns,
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

const formOptions: VbenFormProps = {
  // 默认展开
  collapsed: false,
  commonConfig: {
    labelWidth: 60,
  },
  schema: [
    {
      fieldName: 'type',
      component: 'RadioGroup',
      componentProps: {
        placeholder: '请选择',
        options: [
          { label: '资产统计', value: 1 },
          { label: '识别结果', value: 2 },
        ],
        onChange: (value: any) => {
          gridType.value = value
        },
      },
      label: '',
      defaultValue: 1,
      labelWidth: 0,
    },
    {
      fieldName: 'name',
      component: 'Input',
      componentProps: {
        placeholder: '请输入',
      },
      label: '任务名称',
    },
  ],
  // 控制表单是否显示折叠按钮
  showCollapseButton: false,
  submitButtonOptions: {
    content: '查询',
  },
  // 是否在字段值改变时提交表单
  submitOnChange: true,
  // 按下回车时是否提交表单
  submitOnEnter: true,

  handleSubmit: () => {
    getTableData()
  },
}

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions,
  gridOptions,
  gridEvents: {
    pageChange: (page: any) => {
      // console.log('pageChange', page)
      currentPage = page.currentPage
      pageSize = page.pageSize
      gridApi.setGridOptions({
        pagerConfig: { currentPage, pageSize },
      })
      getTableData()
    },
  },
})
// 获取路段信息
interface ResponseItem {
  id: number
  name: string
  key: string
  type: string
  children?: any // 如果children结构已知，可以替换any为具体类型
}
// 获取项目数据
const getProject = async () => {
  const res = await getProjectInfo()
  if (res && res.length > 0) {
    const tempData = (res as ResponseItem[]).map(
      ({ children, ...rest }) => rest,
    )
    projectData.value = tempData.map((el: any) => {
      return {
        label: el.name,
        value: el.id,
      }
    })
    // console.log('项目数据', projectData.value)
    currentRoadId.value = projectData.value[0]?.value
    getTableData()
  } else {
    projectData.value = []
  }
}
getProject()
// 获取已巡资产数量
const getPredicCount = async () => {
  const res = await getCount({ road_id: currentRoadId.value })
  totalPredicCount.value = res.total
}
// 目标结果统计计数
const getResultCount = async () => {
  const res = await getObjectCount({ road_id: currentRoadId.value })
  totalObjectCount.value = res[0]
}

// 获取表格数据
const getTableData = () => {
  nextTick(() => {
    gridApi.formApi.getValues().then((res) => {
      gridApi.setLoading(true)
      let act = null
      if (res.type === 1) {
        act = getPredicAssetList
        getPredicCount()
      } else {
        act = getPredicResultList
        getResultCount()
      }
      act({
        road_id: currentRoadId.value,
        name: res.name,
        page: currentPage,
        size: pageSize,
      })
        .then((result) => {
          gridApi.setLoading(false)
          // console.log('表格数据', result)
          const columns = gridType.value === 1 ? predicColumns : resultColumns
          if (result && result.list && result.list.length > 0) {
            gridApi.setGridOptions({
              columns,
              data: result.list,
              pagerConfig: { total: result.total, currentPage, pageSize },
            })
          } else {
            gridApi.setGridOptions({
              columns,
              data: [],
              pagerConfig: { total: 0 },
            })
          }
        })
        .catch((error) => {
          console.log(error)
          gridApi.setLoading(false)
        })
    })
  })
}

const handleClick = () => {
  console.log('currentRoadId', currentRoadId.value)
  getTableData()
}
</script>
