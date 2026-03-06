<template>
  <div class="h-full flex flex-col transition-colors duration-500"
       :class="store.isYounger ? 'bg-slate-50' : 'bg-older-bg'">
    
    <div class="p-6 pb-2 z-10">
      <h2 class="text-2xl font-black" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        逻辑小课堂 📺
      </h2>
      <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">精选动画课程</p>
    </div>

    <div class="flex-1 overflow-y-auto p-6 space-y-4 pb-24">
      <div v-for="video in videos" :key="video.id" 
           @click="openVideo(video)"
           class="rounded-2xl overflow-hidden shadow-sm border-2 cursor-pointer active:scale-98 transition-transform"
           :class="store.isYounger ? 'bg-white border-slate-100' : 'bg-slate-800 border-slate-700'">
        
        <div class="h-32 bg-gray-200 relative flex items-center justify-center" 
             :class="video.color">
          <div class="text-4xl">{{ video.icon }}</div>
          <div class="absolute inset-0 bg-black/10 flex items-center justify-center">
            <div class="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center pl-1 shadow-lg">
              ▶
            </div>
          </div>
        </div>
        
        <div class="p-4">
          <h3 class="font-bold text-lg mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">{{ video.title }}</h3>
          <p class="text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">{{ video.desc }}</p>
        </div>
      </div>
    </div>

    <div v-if="currentVideo" class="absolute inset-0 z-50 bg-black flex flex-col">
      <div class="flex-1 flex items-center justify-center relative bg-gray-900">
        <div class="text-center animate-pulse">
          <div class="text-6xl mb-4">{{ currentVideo.icon }}</div>
          <div class="text-white text-lg font-bold">正在播放: {{ currentVideo.title }}</div>
          <div class="text-gray-400 text-sm mt-2">假装这是视频画面... 🎞️</div>
        </div>
        
        <button @click="currentVideo = null" class="absolute top-4 left-4 w-10 h-10 bg-white/20 rounded-full text-white flex items-center justify-center backdrop-blur">
          ✕
        </button>
      </div>
      
      <div class="h-20 bg-gray-800 flex items-center px-6 gap-4">
        <div class="text-white text-2xl">⏸</div>
        <div class="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
          <div class="w-1/3 h-full bg-red-500"></div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAgeStore } from '../store'
const store = useAgeStore()

const currentVideo = ref(null)

const videos = [
  { id: 1, title: '什么是分类？', desc: '学会把东西分门别类', icon: '🍎', color: 'bg-red-100' },
  { id: 2, title: '神奇的规律', desc: '发现生活中的重复模式', icon: '🔄', color: 'bg-blue-100' },
  { id: 3, title: '为什么会这样？', desc: '简单的因果推理', icon: '❓', color: 'bg-purple-100' },
]

const openVideo = (video) => {
  currentVideo.value = video
}
</script>