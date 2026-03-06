<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center">
    <!-- 背景遮罩 -->
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('close')"></div>

    <!-- 弹窗内容 -->
    <div class="relative w-[320px] p-6 rounded-3xl shadow-2xl transform transition-all"
         :class="store.isYounger ? 'bg-white' : 'bg-slate-800'"
         style="animation: popIn 0.3s ease-out;">
      <div class="text-center">
        <!-- 提醒图标 -->
        <div class="text-6xl mb-4">🔔</div>

        <!-- 标题 -->
        <h2 class="text-2xl font-bold mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          训练提醒
        </h2>

        <!-- 内容 -->
        <p class="text-sm mb-6 leading-relaxed" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
          {{ store.isYounger ? '今天是练习的好时机！' : '该进行每日训练了' }}
          <br>
          {{ store.isYounger ? '快去完成今天的训练任务吧！' : '保持学习习惯，提升思维能力' }}
        </p>

        <!-- 按钮 -->
        <button
          @click="$emit('close')"
          class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
        >
          开始训练
        </button>
      </div>

      <!-- 装饰元素 -->
      <div class="absolute -top-4 -right-4 text-6xl opacity-20">⭐</div>
      <div class="absolute -bottom-4 -left-4 text-4xl opacity-20">💪</div>
    </div>
  </div>
</template>

<script setup>
import { useAgeStore } from '../store'

defineProps({
  show: {
    type: Boolean,
    required: true
  }
})

defineEmits(['close'])

const store = useAgeStore()
</script>

<style>
@keyframes popIn {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
