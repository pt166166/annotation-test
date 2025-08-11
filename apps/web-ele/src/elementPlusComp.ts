import type { App } from 'vue'

import { Page } from '@vben/common-ui'

// 注册element plus 常用组件
import {
  ElAffix,
  ElAside,
  ElBacktop,
  ElButton,
  ElCard,
  ElContainer,
  ElDescriptions,
  ElDescriptionsItem,
  ElDivider,
  ElEmpty,
  ElFooter,
  ElForm,
  ElFormItem,
  ElHeader,
  ElIcon,
  ElImage,
  ElInput,
  ElMain,
  ElOption,
  ElPopconfirm,
  ElRadio,
  ElRadioGroup,
  ElSelect,
  ElTabPane,
  ElTabs,
  ElTag,
  ElTimeline,
  ElTimelineItem,
  ElTooltip,
  ElTree,
  ElUpload,
} from 'element-plus'

export function registerGlobComp(app: App) {
  app
    .use(ElButton)
    .use(ElIcon)
    .use(ElInput)
    .use(ElPopconfirm)
    .use(ElTooltip)
    .use(ElTree)
    .use(ElSelect)
    .use(ElOption)
    .use(ElUpload)
    .use(ElCard)
    .use(ElTabs)
    .use(ElTabPane)
    .use(ElRadioGroup)
    .use(ElRadio)
    .use(ElDivider)
    .use(ElTimeline)
    .use(ElTimelineItem)
    .use(ElDescriptions)
    .use(ElDescriptionsItem)
    .use(ElAffix)
    .use(ElImage)
    .use(ElBacktop)
    .use(ElTag)
    .use(ElEmpty)
    .use(ElForm)
    .use(ElFormItem)
    .use(ElContainer)
    .use(ElHeader)
    .use(ElMain)
    .use(ElFooter)
    .use(ElAside)

  // eslint-disable-next-line vue/multi-word-component-names
  app.component('Page', Page)
}
