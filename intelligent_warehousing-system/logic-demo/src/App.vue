<template>
  <div class="min-h-screen bg-[#222] flex justify-center items-center sm:py-10">
    <div class="w-full h-screen sm:w-[375px] sm:h-[812px] sm:rounded-[40px] shadow-2xl relative overflow-hidden bg-white ring-8 ring-black transform-gpu">
      <!-- 顶部导航栏（有返回按钮的页面） -->
      <div v-if="showTopNav"
           class="absolute top-0 left-0 right-0 h-14 flex items-center px-4 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <button
          @click="goBack"
          class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="flex-1 text-center text-lg font-bold text-gray-800 pr-10">{{ pageTitle }}</h1>
      </div>

      <!-- 内容区域 -->
      <div
        class="w-full h-full overflow-y-auto no-scrollbar"
        :class="{
          'pt-14 pb-16': showTopNav && showBottomNav,
          'pt-14 pb-0': showTopNav && !showBottomNav,
          'pt-0 pb-16': !showTopNav && showBottomNav,
          'pt-0 pb-0': !showTopNav && !showBottomNav
        }"
      >
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="$route.path" />
          </transition>
        </router-view>
      </div>

      <!-- 底部导航栏 -->
      <div v-if="showBottomNav"
           class="absolute bottom-0 w-full h-16 bg-white border-t border-gray-200 flex justify-around items-center z-50 text-xs font-bold text-gray-400">

        <div @click="$router.push('/home')"
             class="flex flex-col items-center gap-1 cursor-pointer transition-colors"
             :class="$route.path === '/home' ? 'text-blue-500' : ''">
          <div class="text-2xl">🏠</div>
          <span>首页</span>
        </div>

        <div @click="$router.push('/training')"
             class="flex flex-col items-center gap-1 cursor-pointer transition-colors"
             :class="$route.path === '/training' ? 'text-blue-500' : ''">
          <div class="text-2xl">🎯</div>
          <span>训练</span>
        </div>

        <div @click="$router.push('/learning')"
             class="flex flex-col items-center gap-1 cursor-pointer transition-colors"
             :class="$route.path === '/learning' ? 'text-blue-500' : ''">
          <div class="text-2xl">📺</div>
          <span>学习</span>
        </div>

        <div @click="$router.push('/profile')"
             class="flex flex-col items-center gap-1 cursor-pointer transition-colors"
             :class="$route.path === '/profile' ? 'text-blue-500' : ''">
          <div class="text-2xl">👤</div>
          <span>我的</span>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 只有在这些页面才显示底部导航
const showBottomNav = computed(() => {
  return ['/home', '/training', '/learning', '/profile'].includes(route.path)
})

// 需要显示返回按钮的页面
const showTopNav = computed(() => {
  const noNavPages = ['/', '/home']
  return !noNavPages.includes(route.path)
})

// 页面标题映射
const pageTitle = computed(() => {
  const titles = {
    '/login': '登录',
    '/register': '注册',
    '/training': '主题训练',
    '/day1': '第一天训练',
    '/math-training': '数学训练',
    '/level-selection': '选择关卡',
    '/questionnaire': '学习座谈',
    '/edit-profile': '编辑资料',
    '/wrong-answer': '错题本',
    '/learning-report': '学习报告',
    '/badges': '我的勋章',
    '/favorites': '我的收藏',
    '/question-detail': '题目详情',
    '/settings': '设置'
  }
  return titles[route.path] || ''
})

// 返回上一页
const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/home')
  }
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* 页面切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>