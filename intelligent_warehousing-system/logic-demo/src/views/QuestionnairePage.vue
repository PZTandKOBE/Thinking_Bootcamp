<template>
  <div class="h-full flex flex-col transition-colors duration-500"
       :class="store.isYounger ? 'bg-blue-50' : 'bg-older-bg'">

    <div class="p-6 pb-2">
      <h2 class="text-2xl font-black mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        学习小座谈 📝
      </h2>
      <p class="text-sm text-gray-500">回答几个小问题，让我们更了解你！</p>
    </div>

    <div class="flex-1 overflow-y-auto px-6 pb-20">
      <div class="bg-white p-6 rounded-2xl shadow-sm space-y-6"
           :class="store.isYounger ? '' : 'bg-slate-800 border border-slate-700'">
        
        <div>
          <h3 class="font-bold mb-3" :class="store.isYounger ? 'text-slate-800' : 'text-white'">1. 最近觉得训练难吗？</h3>
          <div class="flex gap-2">
            <button v-for="opt in ['很简单', '刚刚好', '有点难']" :key="opt"
              class="flex-1 py-2 rounded-lg border text-sm transition-colors hover:bg-blue-50 hover:border-blue-500"
              :class="store.isYounger ? 'border-gray-200 text-gray-600' : 'border-slate-600 text-gray-300 hover:bg-slate-700'">
              {{ opt }}
            </button>
          </div>
        </div>

        <div>
          <h3 class="font-bold mb-3" :class="store.isYounger ? 'text-slate-800' : 'text-white'">2. 最喜欢哪个环节？</h3>
          <div class="space-y-2">
            <div v-for="opt in ['分类游戏', '找规律', '看视频']" :key="opt"
                 class="p-3 rounded-lg border flex items-center gap-3 cursor-pointer"
                 :class="store.isYounger ? 'border-gray-200' : 'border-slate-600 text-gray-300'">
              <div class="w-4 h-4 rounded-full border border-gray-400"></div>
              <span class="text-sm">{{ opt }}</span>
            </div>
          </div>
        </div>

        <button class="w-full py-3 bg-blue-500 text-white rounded-xl font-bold shadow-lg active:scale-95 transition-transform">
          提交反馈
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { useAgeStore } from '../store'
const store = useAgeStore()
</script>