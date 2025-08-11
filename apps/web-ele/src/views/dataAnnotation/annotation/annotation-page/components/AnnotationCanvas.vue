<template>
  <div class="box-border h-full w-full bg-[#fff] !p-[4px]">
    <div
      v-loading="loading"
      class="relative h-full w-full rounded-[10px] bg-[#F5F5F5]"
    >
      <div ref="canvasContainer" class="canvas-container"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// import { Canvas } from '../../cvat-canvas-wrapper'
// import { useCanvasStore } from '@/store/canvasStore';
// import { useAnnotationStore } from '@/store/annotationStore';

const canvasContainer = ref<HTMLDivElement | null>(null)
// const canvasInstance = ref<Canvas | null>(null)
const loading = ref(false)

// const canvasStore = useCanvasStore()
// const annotationStore = useAnnotationStore()

// console.log('canvasInstance', canvasInstance.value)
</script>

<style scoped lang="scss">
.canvas-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
