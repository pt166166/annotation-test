<template>
  <div class="login-container">
    <div class="login-header">
      <div class="header-content">
        <img class="login-logo" src="@/assets/images/logo.png" alt="Logo" />
        <h1 class="promo-title">飞派算法平台</h1>
      </div>
    </div>
    <div class="login-main">
      <div class="login-form-wrapper">
        <div class="login-form-card">
          <h2 class="form-title">系统登录</h2>
          <ElTabs
            v-model="activeKey"
            centered
            class="login-tabs"
            :tab-bar-gutter="48"
          >
            <ElTabPane name="password" label="密码登录">
              <ElForm
                class="login-form"
                :model="form"
                label-width="auto"
                label-position="top"
              >
                <ElFormItem label="用户名">
                  <ElInput v-model="form.username">
                    <template #prepend>
                      <ElIcon><User /></ElIcon>
                    </template>
                  </ElInput>
                </ElFormItem>
                <ElFormItem label="密码">
                  <ElInput
                    type="password"
                    show-password
                    v-model="form.password"
                  >
                    <template #prepend>
                      <ElIcon><Lock /></ElIcon>
                    </template>
                  </ElInput>
                </ElFormItem>
                <ElFormItem>
                  <ElButton
                    :disabled="!form.username || !form.password"
                    class="login-button mt-6 w-full"
                    type="primary"
                    @click="onSubmit"
                  >
                    登录
                  </ElButton>
                </ElFormItem>
              </ElForm>
            </ElTabPane>
          </ElTabs>
        </div>
      </div>
    </div>
    <div class="login-footer">
      <p class="copyright">Copyright © 2025 飞派科技 版权所有</p>
      <div class="links">
        <a>隐私政策</a>
        <a>使用条款</a>
        <a href="https://www.feipaiyun.com/about-us" target="__blank">
          关于我们
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, toRaw } from 'vue'

import { Lock, User } from '@element-plus/icons-vue'

import { useAuthStore } from '#/store'

const authStore = useAuthStore()

const activeKey = ref('password')
const form = reactive({
  username: 'admin',
  password: 'admin',
})
const onSubmit = () => {
  console.log('submit!', toRaw(form))
  authStore.authLogin(toRaw(form))
}
</script>
<style scoped lang="scss">
@use './style.scss';
</style>
