<template>
  <page class="page-container">
    <el-container>
      <el-header>
        <AnnotationTopBar />
      </el-header>
      <el-main>
        <div class="flex h-full w-full justify-between">
          <!-- 左侧边栏 -->
          <div class="h-full w-[43px]">1</div>
          <!-- 画布 -->
          <div class="h-full flex-1">
            <AnnotationCanvas />
          </div>
          <!-- 右侧边栏 -->
          <div class="h-full w-[300px]">3</div>
        </div>
      </el-main>
    </el-container>
  </page>
</template>

<script setup lang="ts">
import AnnotationCanvas from './components/AnnotationCanvas.vue'
import AnnotationTopBar from './components/AnnotationTopBar.vue'
</script>

<style scoped lang="scss">
.page-container {
  :first-child {
    padding: 0;
  }
}

:deep(.el-container) {
  height: calc(100vh - 90px);
  overflow: hidden;

  .el-header {
    height: 48px;
    padding: 0 4px !important;
    background: #f1f1f1;
  }

  .el-main {
    height: calc(100% - 48px);
    padding: 4px;
    overflow: hidden;
    background: #f5f5f5;
  }
}
</style>
