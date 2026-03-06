<template>
  <div class="h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="pt-12 pb-6 px-6 z-10">
      <h1 class="text-3xl font-black tracking-wider" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        {{ store.isYounger ? '🌟 思维训练营' : '⚡ 逻辑中枢' }}
      </h1>
      <p class="text-sm mt-1 font-medium" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        {{ store.isYounger ? '快乐学习每一天！' : '系统化思维训练平台' }}
      </p>
    </div>

    <div class="flex-1 px-6 pb-24 overflow-y-auto z-10">
      <div class="grid grid-cols-2 gap-4 h-full content-start">
        
        <div @click="$router.push('/training')"
             class="col-span-2 p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative group overflow-hidden"
             :class="store.isYounger ? 'bg-[#FFD93D] border-[#E6C229]' : 'bg-blue-600 border-blue-800'">
          <div class="relative z-10 flex flex-col items-start h-full justify-between min-h-[120px]">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              🧩
            </div>
            <div>
              <h3 class="text-2xl font-black mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">主题训练</h3>
              <p class="text-xs font-bold" :class="store.isYounger ? 'text-slate-800/70' : 'text-white/70'">5大训练模块</p>
            </div>
          </div>
          <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">🎮</div>
        </div>

        <div @click="$router.push('/learning')"
             class="p-4 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
             :class="store.isYounger ? 'bg-[#6BCB77] border-[#57A661]' : 'bg-slate-700 border-slate-800'">
          <div class="relative z-10 h-full flex flex-col justify-between min-h-[120px]">
             <div class="w-10 h-10 rounded-2xl flex items-center justify-center text-xl backdrop-blur-sm"
                  :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">📺</div>
            <div>
              <h3 class="text-lg font-black text-white">视频课程</h3>
              <p class="text-[10px] text-white/80">精彩学习视频</p>
            </div>
          </div>
        </div>

        <div @click="$router.push('/questionnaire')"
             class="p-4 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
             :class="store.isYounger ? 'bg-[#4D96FF] border-[#3A7BD5]' : 'bg-slate-700 border-slate-800'">
           <div class="relative z-10 h-full flex flex-col justify-between min-h-[120px]">
             <div class="w-10 h-10 rounded-2xl flex items-center justify-center text-xl backdrop-blur-sm"
                  :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">📝</div>
            <div>
              <h3 class="text-lg font-black text-white">学习座谈</h3>
              <p class="text-[10px] text-white/80">学习情况反馈</p>
            </div>
          </div>
        </div>

        <div @click="$router.push('/profile')"
             class="col-span-2 p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer flex items-center justify-between relative overflow-hidden"
             :class="store.isYounger ? 'bg-[#FF6B6B] border-[#DE5050]' : 'bg-purple-600 border-purple-800'">
           <div class="relative z-10 flex items-center gap-4">
             <div class="w-12 h-12 rounded-full flex items-center justify-center text-2xl backdrop-blur-sm"
                  :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">🏆</div>
            <div>
              <h3 class="text-xl font-black text-white">我的档案</h3>
              <p class="text-white/80 text-xs">查看进度与勋章</p>
            </div>
           </div>
           <div class="text-white text-2xl font-bold">➜</div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { useAgeStore } from '../store'
const store = useAgeStore()
</script>