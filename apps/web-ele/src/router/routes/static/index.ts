import type { RouteRecordRaw } from 'vue-router'

import { IFrameView } from '#/layouts'

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:database',
      keepAlive: true,
      order: 1,
      title: '数据资产',
    },
    name: 'DataAssets',
    path: '/dataAssets',
    children: [
      {
        name: 'DataAssetsManage',
        path: '/dataAssetsManage',
        component: () => import('#/views/dataAssets/index.vue'),
        meta: {
          title: '数据资产管理',
        },
      },
    ],
  },
  {
    meta: {
      icon: 'lucide:tags',
      order: 2,
      title: '数据标注',
    },
    name: 'DataAnnotationManage',
    path: '/dataAnnotationManage',
    children: [
      // {
      //   name: 'DataAnnotation',
      //   path: '/dataAnnotation',
      //   // /annotation-page
      //   component: () => import('#/views/dataAnnotation/annotation/index.vue'),
      //   meta: {
      //     title: '数据标注',
      //   },
      // },
      {
        name: 'DataAnnotation',
        path: '/dataAnnotation',
        component: IFrameView,
        meta: {
          iframeSrc: 'http://101.132.65.225:8333/tasks/299/jobs/14673',
          // iframeSrc: 'https://www.baidu.com',
          // iframeSrc: 'https://tailwindcss.com/',
          keepAlive: true,
          title: '数据标注',
        },
      },
      {
        name: 'DataExamine',
        path: '/dataExamine',
        component: () => import('#/views/dataAnnotation/dataExamine/index.vue'),
        meta: {
          title: '数据审核',
        },
      },
    ],
  },
  {
    meta: {
      icon: 'lucide:brain-circuit',
      order: 3,
      title: '算法管理',
    },
    name: 'AlgorithmManage',
    path: '/algorithmManage',
    children: [
      {
        name: 'LabelManage',
        path: '/labelManage',
        component: () =>
          import('#/views/algorithmManage/labelManage/index.vue'),
        meta: {
          title: '标签体系管理',
        },
      },
      // {
      //   name: 'DataAssetsStatistics',
      //   path: '/dataAssetsStatistics',
      //   component: () =>
      //     import('#/views/algorithmManage/dataAssetsStatistics/index.vue'),
      //   meta: {
      //     title: '资产统计',
      //   },
      // },
      {
        name: 'RecognizeResult',
        path: '/recognizeResult',
        component: () =>
          import('#/views/algorithmManage/recognizeResult/index.vue'),
        meta: {
          title: '识别结果管理',
        },
      },
      {
        name: 'ExceptionHandle',
        path: '/exceptionHandle',
        component: () =>
          import('#/views/algorithmManage/exceptionHandle/index.vue'),
        meta: {
          title: '异常反馈处理',
        },
      },
    ],
  },
  // {
  //   meta: {
  //     icon: 'lucide:folder-kanban',
  //     order: 4,
  //     title: '基础管理',
  //   },
  //   name: 'BaseManage',
  //   path: '/baseManage',
  //   children: [
  //     {
  //       name: 'BusinessSystemFeedback',
  //       path: '/businessSystemFeedback',
  //       component: () =>
  //         import('#/views/baseManage/businessSystemFeedback/index.vue'),
  //       meta: {
  //         title: '业务系统反馈',
  //       },
  //     },
  //   ],
  // },
]

export default routes
