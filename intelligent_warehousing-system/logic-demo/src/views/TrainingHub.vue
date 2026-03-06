<template>
  <div class="h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none"></div>

    <div class="pt-4 pb-6 px-6 z-10">
      <h2 class="text-3xl font-black tracking-wider" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        选择训练模块 🎯
      </h2>
      <p class="text-sm mt-1 font-medium" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        {{ store.isYounger ? '选择你喜欢的训练吧！' : '全方位提升思维能力' }}
      </p>
    </div>

    <div class="flex-1 overflow-y-auto px-6 pb-24 z-10 space-y-4">

      <!-- 模块1：基础逻辑思维提升 -->
      <div @click="$router.push('/level-selection?module=basic-logic')"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="store.isYounger ? 'bg-[#FF6B6B] border-[#DE5050]' : 'bg-red-600 border-red-800'">
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              🧩
            </div>
            <h3 class="text-xl font-black" :class="store.isYounger ? 'text-white' : 'text-white'">
              基础逻辑思维提升
            </h3>
          </div>
          <p class="text-xs font-bold mb-2" :class="store.isYounger ? 'text-white/90' : 'text-white/80'">
            多元分类 · 规律探寻 · 有序排列 · 对比辨析
          </p>
          <div class="flex gap-1 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">📚 语文</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔤 英语</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔢 数学</span>
          </div>
        </div>
        <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">🧩</div>
      </div>

      <!-- 模块2：初级推理能力训练 -->
      <div @click="$router.push('/level-selection?module=reasoning')"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="store.isYounger ? 'bg-[#4D96FF] border-[#3A7BD5]' : 'bg-blue-600 border-blue-800'">
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              🔍
            </div>
            <h3 class="text-xl font-black" :class="store.isYounger ? 'text-white' : 'text-white'">
              初级推理能力训练
            </h3>
          </div>
          <p class="text-xs font-bold mb-2" :class="store.isYounger ? 'text-white/90' : 'text-white/80'">
            简单推理 · 规律探寻 · 对比辨析
          </p>
          <div class="flex gap-1 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">📚 语文</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔤 英语</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔢 数学</span>
          </div>
        </div>
        <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">🔍</div>
      </div>

      <!-- 模块3：语言理解与表达训练 -->
      <div @click="$router.push('/level-selection?module=language')"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="store.isYounger ? 'bg-[#6BCB77] border-[#57A661]' : 'bg-green-600 border-green-800'">
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              📝
            </div>
            <h3 class="text-xl font-black" :class="store.isYounger ? 'text-white' : 'text-white'">
              语言理解与表达训练
            </h3>
          </div>
          <p class="text-xs font-bold mb-2" :class="store.isYounger ? 'text-white/90' : 'text-white/80'">
            词汇理解 · 图文解读 · 语义判断 · 语言表达
          </p>
          <div class="flex gap-1 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">📚 语文</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔤 英语</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🖼️ 通识</span>
          </div>
        </div>
        <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">📝</div>
      </div>

      <!-- 模块4：数理与空间思维启蒙 -->
      <div @click="$router.push('/level-selection?module=math')"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="store.isYounger ? 'bg-[#FFD93D] border-[#E6C229]' : 'bg-yellow-500 border-yellow-700'">
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              📐
            </div>
            <h3 class="text-xl font-black" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
              数理与空间思维启蒙
            </h3>
          </div>
          <p class="text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-800/80' : 'text-white/80'">
            数感感知 · 图形感知 · 空间想象 · 符号认知
          </p>
          <div class="flex gap-1 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔢 数学</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">📐 几何</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🎯 空间</span>
          </div>
        </div>
        <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">📐</div>
      </div>

      <!-- 模块5：全学科综合思维训练 -->
      <div @click="$router.push('/level-selection?module=comprehensive')"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="store.isYounger ? 'bg-[#9B59B6] border-[#8E44AD]' : 'bg-purple-600 border-purple-800'">
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-sm"
                 :class="store.isYounger ? 'bg-white/30' : 'bg-black/20'">
              🌟
            </div>
            <h3 class="text-xl font-black" :class="store.isYounger ? 'text-white' : 'text-white'">
              全学科综合思维训练
            </h3>
          </div>
          <p class="text-xs font-bold mb-2" :class="store.isYounger ? 'text-white/90' : 'text-white/80'">
            信息提取 · 关联思考 · 应用判断 · 创意拓展
          </p>
          <div class="flex gap-1 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">📚 语文</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔤 英语</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full" :class="store.isYounger ? 'bg-white/30' : 'bg-black/30'">🔢 数学</span>
          </div>
        </div>
        <div class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">🌟</div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useAgeStore } from '../store'
const store = useAgeStore()
</script>