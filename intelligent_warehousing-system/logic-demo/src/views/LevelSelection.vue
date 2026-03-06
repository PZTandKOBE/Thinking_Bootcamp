<template>
  <div class="h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-purple-300 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none"></div>

    <!-- 顶部 -->
    <div class="pt-4 px-6 z-10">
      <h2 class="text-3xl font-black tracking-wider mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        {{ currentModule.name }}
      </h2>
      <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        共 {{ levels.length }} 个关卡
      </p>
    </div>

    <!-- 关卡列表 -->
    <div class="flex-1 overflow-y-auto px-6 pb-24 z-10 space-y-4">

      <!-- 已解锁关卡 -->
      <div v-for="(level, index) in levels" :key="index"
           @click="level.unlocked ? startLevel(index) : locked()"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="getLevelClass(level, index)">

        <div class="relative z-10 flex items-center justify-between">
          <div class="flex items-center gap-4">
            <!-- 关卡图标 -->
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-sm"
                 :class="level.unlocked
                   ? (store.isYounger ? 'bg-white/30' : 'bg-black/20')
                   : (store.isYounger ? 'bg-slate-300/50' : 'bg-black/10')">
              {{ level.unlocked ? getLevelIcon(index) : '🔒' }}
            </div>

            <!-- 关卡信息 -->
            <div>
              <h3 class="text-xl font-black mb-1"
                  :class="level.unlocked
                    ? (store.isYounger ? 'text-slate-800' : 'text-white')
                    : (store.isYounger ? 'text-slate-500' : 'text-slate-600')">
                {{ level.name }}
              </h3>
              <div class="flex items-center gap-2">
                <p class="text-xs"
                   :class="level.unlocked
                     ? (store.isYounger ? 'text-slate-600' : 'text-slate-400')
                     : 'text-slate-400'">
                  {{ level.description }}
                </p>
                <span v-if="level.unlocked && level.completed" class="text-xs">✓</span>
              </div>
            </div>
          </div>

          <!-- 右侧状态 -->
          <div v-if="level.unlocked" class="flex flex-col items-end gap-2">
            <!-- 进度 -->
            <div v-if="level.progress > 0" class="text-xs font-bold"
                 :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
              {{ level.progress }}%
            </div>
            <!-- 箭头 -->
            <div class="text-2xl font-bold"
                 :class="store.isYounger ? 'text-slate-400/50' : 'text-slate-500/50'">➜</div>
          </div>
        </div>

        <!-- 背景装饰 -->
        <div v-if="level.unlocked" class="absolute -right-4 -bottom-4 text-8xl opacity-20 rotate-12">
          {{ getLevelIcon(index) }}
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const route = useRoute()
const router = useRouter()
const store = useAgeStore()

// 模块配置
const modules = {
  'basic-logic': {
    name: '基础逻辑思维提升',
    color: 'red',
    levels: [
      { name: '第1关：多元分类', description: '将物品按不同特征分类', progress: 100, completed: true, unlocked: true },
      { name: '第2关：规律探寻', description: '发现数字和图形的规律', progress: 80, completed: false, unlocked: true },
      { name: '第3关：有序排列', description: '按照规则重新排列', progress: 60, completed: false, unlocked: true },
      { name: '第4关：对比辨析', description: '找出事物的异同点', progress: 0, completed: false, unlocked: true },
      { name: '第5关：综合分类', description: '多维度分类挑战', progress: 0, completed: false, unlocked: true },
      { name: '第6关：高级规律', description: '复杂规律推理', progress: 0, completed: false, unlocked: true },
      { name: '第7关：逻辑总结', description: '综合应用测试', progress: 0, completed: false, unlocked: true }
    ]
  },
  'reasoning': {
    name: '初级推理能力训练',
    color: 'blue',
    levels: [
      { name: '第1关：简单推理', description: '基础因果推理', progress: 100, completed: true, unlocked: true },
      { name: '第2关：规律推理', description: '发现推理规律', progress: 50, completed: false, unlocked: true },
      { name: '第3关：条件推理', description: '根据条件判断', progress: 0, completed: false, unlocked: true },
      { name: '第4关：对比推理', description: '通过对比得出结论', progress: 0, completed: false, unlocked: false },
      { name: '第5关：故事推理', description: '情境推理挑战', progress: 0, completed: false, unlocked: false },
      { name: '第6关：综合推理', description: '综合推理能力测试', progress: 0, completed: false, unlocked: false }
    ]
  },
  'language': {
    name: '语言理解与表达训练',
    color: 'green',
    levels: [
      { name: '第1关：词汇理解', description: '理解词汇的含义', progress: 100, completed: true, unlocked: true },
      { name: '第2关：图文解读', description: '读懂图片和文字', progress: 70, completed: false, unlocked: true },
      { name: '第3关：语义判断', description: '判断句子意思', progress: 0, completed: false, unlocked: true },
      { name: '第4关：语言表达', description: '用准确语言表达', progress: 0, completed: false, unlocked: false },
      { name: '第5关：综合理解', description: '综合语言理解', progress: 0, completed: false, unlocked: false }
    ]
  },
  'math': {
    name: '数理与空间思维启蒙',
    color: 'yellow',
    levels: [
      { name: '第1关：数感感知', description: '认识数字和数量', progress: 100, completed: true, unlocked: true },
      { name: '第2关：图形感知', description: '认识各种图形', progress: 60, completed: false, unlocked: true },
      { name: '第3关：空间想象', description: '空间位置关系', progress: 0, completed: false, unlocked: true },
      { name: '第4关：符号认知', description: '理解各种符号', progress: 0, completed: false, unlocked: false },
      { name: '第5关：图形组合', description: '图形拼接与分解', progress: 0, completed: false, unlocked: false },
      { name: '第6关：空间推理', description: '空间逻辑推理', progress: 0, completed: false, unlocked: false }
    ]
  },
  'comprehensive': {
    name: '全学科综合思维训练',
    color: 'purple',
    levels: [
      { name: '第1关：信息提取', description: '从材料中提取信息', progress: 100, completed: true, unlocked: true },
      { name: '第2关：关联思考', description: '建立事物联系', progress: 40, completed: false, unlocked: true },
      { name: '第3关：应用判断', description: '实际应用判断', progress: 0, completed: false, unlocked: true },
      { name: '第4关：创意拓展', description: '创造性思维', progress: 0, completed: false, unlocked: false },
      { name: '第5关：综合挑战', description: '全能力综合测试', progress: 0, completed: false, unlocked: false }
    ]
  }
}

// 当前模块
const currentModule = computed(() => {
  const moduleId = route.query.module || 'basic-logic'
  return modules[moduleId] || modules['basic-logic']
})

// 关卡列表
const levels = ref([])

onMounted(() => {
  levels.value = currentModule.value.levels
})

// 关卡图标
const getLevelIcon = (index) => {
  const icons = ['🌟', '⭐', '🔥', '💎', '🎯', '🚀', '🏆']
  return icons[index % icons.length]
}

// 获取关卡样式
const getLevelClass = (level, index) => {
  if (!level.unlocked) {
    return store.isYounger
      ? 'bg-slate-200 border-slate-300 opacity-60 grayscale'
      : 'bg-slate-800 border-slate-900 opacity-60 grayscale'
  }

  const colorClasses = {
    red: store.isYounger ? 'bg-[#FF6B6B] border-[#DE5050]' : 'bg-red-600 border-red-800',
    blue: store.isYounger ? 'bg-[#4D96FF] border-[#3A7BD5]' : 'bg-blue-600 border-blue-800',
    green: store.isYounger ? 'bg-[#6BCB77] border-[#57A661]' : 'bg-green-600 border-green-800',
    yellow: store.isYounger ? 'bg-[#FFD93D] border-[#E6C229]' : 'bg-yellow-500 border-yellow-700',
    purple: store.isYounger ? 'bg-[#9B59B6] border-[#8E44AD]' : 'bg-purple-600 border-purple-800'
  }

  return colorClasses[currentModule.value.color] || colorClasses.red
}

// 开始关卡
const startLevel = (index) => {
  // 如果是数理与空间思维启蒙，跳转到专门的训练页面
  if (route.query.module === 'math') {
    router.push('/math-training')
  } else {
    router.push('/day1')
  }
}

// 关卡锁定提示
const locked = () => {
  alert('🔒 请先完成前一关卡解锁此关！')
}
</script>
