<template>
  <div 
    class="h-full flex flex-col transition-colors duration-300 overflow-hidden relative"
    :class="store.isYounger ? 'bg-younger-bg' : 'bg-older-bg'"
  >
    <transition name="fade">
      <div v-if="showSuccess" class="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
        
        <div v-if="store.isYounger" class="bg-white w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl animate-bounce-in relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-2 bg-yellow-400"></div>
          <div class="text-6xl mb-4 animate-wiggle">🌟</div>
          <h2 class="text-2xl font-black text-yellow-500 mb-2">太棒啦！</h2>
          <p class="text-gray-600 mb-6">你成功找到了所有的水果！<br>简直是小天才！</p>
          <div class="flex gap-3 justify-center">
            <button @click="resetGame" class="px-6 py-2 rounded-full bg-gray-100 text-gray-500 font-bold active:scale-95">再玩一次</button>
            <button @click="$router.back()" class="px-6 py-2 rounded-full bg-yellow-400 text-white font-bold shadow-md active:scale-95">完成打卡</button>
          </div>
        </div>

        <div v-else class="bg-slate-800 border border-blue-500/30 w-full max-w-sm rounded-xl p-6 shadow-2xl animate-fade-up">
          <div class="flex items-center gap-3 mb-4 border-b border-slate-700 pb-4">
            <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xl">✓</div>
            <div>
              <h2 class="text-white font-bold text-lg">分析完成</h2>
              <p class="text-slate-400 text-xs">Analysis Completed</p>
            </div>
          </div>
          
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-sm">
              <span class="text-slate-400">准确率</span>
              <span class="text-green-400 font-mono">100%</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-400">逻辑耗时</span>
              <span class="text-white font-mono">12s</span>
            </div>
            <div class="w-full bg-slate-700 h-2 rounded-full mt-2">
              <div class="bg-green-500 h-full rounded-full w-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </div>
          </div>

          <button @click="$router.back()" class="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold text-sm shadow-lg active:scale-95 transition-all">
            返回主控台
          </button>
        </div>
      </div>
    </transition>

    <div v-if="store.isYounger" class="flex-1 px-4 pb-4 flex flex-col h-full overflow-hidden relative">
      
      <div class="bg-white/80 backdrop-blur p-3 rounded-2xl shadow-sm text-center mb-2 shrink-0">
        <h2 class="text-lg font-bold text-gray-800">把水果拖进篮子！🍎</h2>
      </div>

      <div class="flex-1 grid grid-cols-4 gap-2 content-start overflow-y-auto no-scrollbar pb-20">
        <div 
          v-for="(item, index) in poolItems" 
          :key="item.id"
          draggable="true"
          @dragstart="onDragStart($event, item, index)"
          class="aspect-square bg-white rounded-xl flex items-center justify-center text-3xl shadow-sm cursor-move active:scale-110 border-2 border-transparent transition-all"
        >
          {{ item.icon }}
        </div>
      </div>

      <div class="shrink-0 relative z-0">
        <transition name="pop">
            <button 
                v-if="basketItems.length > 0"
                @click="checkYoungerResult"
                class="absolute -top-14 right-0 left-0 mx-auto w-32 bg-green-500 text-white font-bold py-2 rounded-full shadow-lg hover:bg-green-600 active:scale-90 transition-all z-20 animate-bounce-small"
            >
                我选好啦！✨
            </button>
        </transition>

        <div 
          @dragover.prevent="isDraggingOver = true"
          @dragleave="isDraggingOver = false"
          @drop="onDrop"
          class="h-32 rounded-3xl flex flex-col items-center justify-center transition-all duration-300 relative border-4 border-dashed"
          :class="[
            isDraggingOver ? 'bg-blue-100 border-blue-400 scale-105' : 'bg-white/40 border-blue-300/50',
            basketItems.length > 0 ? 'justify-start pt-2' : 'justify-center'
          ]"
        >
          <div v-if="basketItems.length > 0" class="flex flex-wrap gap-1 justify-center max-h-full overflow-hidden px-2 w-full">
             <span v-for="(item, index) in basketItems" :key="index" 
                   @click="returnToPool(index)"
                   class="text-2xl animate-pop cursor-pointer hover:scale-125 transition-transform"
                   title="点我可以放回去">
               {{ item.icon }}
             </span>
          </div>
          
          <div v-else class="text-center pointer-events-none">
            <div class="text-4xl opacity-50">🧺</div>
            <div class="text-blue-500/70 font-bold text-xs mt-1">拖拽水果到这里</div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="flex-1 px-6 pb-8 flex flex-col h-full justify-center">
      <div class="bg-older-card border border-slate-600 p-5 rounded-xl mb-6 shadow-lg">
        <div class="flex gap-2 mb-2">
          <span class="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">逻辑分类</span>
        </div>
        <h2 class="text-white text-base font-bold leading-relaxed">
          请筛选出所有 <span class="text-blue-400">"非金属材质"</span> 且 <span class="text-blue-400">"圆柱体形状"</span> 的实验物品。
        </h2>
      </div>

      <div class="space-y-3 mb-8">
        <div v-for="(item, i) in olderItems" :key="i"
             @click="item.checked = !item.checked"
             class="flex justify-between items-center p-3 rounded-xl border transition-all cursor-pointer active:scale-98"
             :class="item.checked ? 'bg-blue-500/10 border-blue-500' : 'bg-slate-800 border-slate-700'">
          <div class="flex items-center gap-4">
            <span class="text-2xl">{{ item.icon }}</span>
            <span class="text-slate-200 font-medium text-sm">{{ item.text }}</span>
          </div>
          <div class="w-5 h-5 rounded border flex items-center justify-center transition-colors"
               :class="item.checked ? 'bg-blue-500 border-blue-500' : 'border-slate-500'">
            <span v-if="item.checked" class="text-white text-xs">✓</span>
          </div>
        </div>
      </div>

      <button 
        @click="checkOlderResult"
        class="w-full bg-older-primary text-slate-900 py-3 rounded-lg font-bold text-base shadow-lg hover:brightness-110 active:scale-95 transition-all"
      >
        提交分析结果
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAgeStore } from '../store'

const store = useAgeStore()
const showSuccess = ref(false)
const isDraggingOver = ref(false)

// ============ 数据定义 ============

// 低龄版数据
const initialPool = [
  { id: 1, icon: '🍎', type: 'fruit' }, { id: 2, icon: '🚗', type: 'toy' },
  { id: 3, icon: '🍌', type: 'fruit' }, { id: 4, icon: '⚽', type: 'toy' },
  { id: 5, icon: '🍇', type: 'fruit' }, { id: 6, icon: '🧸', type: 'toy' },
  { id: 7, icon: '🍊', type: 'fruit' }, { id: 8, icon: '✏️', type: 'tool' },
]
const poolItems = ref([...initialPool])
const basketItems = ref([])
let draggedItemIndex = null

// 高龄版数据 (正确答案：玻璃试管 & 圆木铅笔)
const olderItems = ref([
  { id: 'ruler', text: '铁尺 (金属)', icon: '📏', checked: false, isCorrect: false },
  { id: 'tube', text: '玻璃试管', icon: '🧪', checked: false, isCorrect: true },
  { id: 'pencil', text: '圆木铅笔', icon: '✏️', checked: false, isCorrect: true },
  { id: 'can', text: '易拉罐 (铝)', icon: '🥫', checked: false, isCorrect: false },
])

// ============ 逻辑处理 ============

// 拖拽逻辑
const onDragStart = (event, item, index) => {
  draggedItemIndex = index
  event.dataTransfer.effectAllowed = 'move'
}

const onDrop = () => {
  isDraggingOver.value = false
  if (draggedItemIndex !== null) {
    const item = poolItems.value[draggedItemIndex]
    basketItems.value.push(item)
    poolItems.value.splice(draggedItemIndex, 1)
    draggedItemIndex = null
  }
}

// 允许把东西从篮子里点回去 (修正错误的体验)
const returnToPool = (index) => {
    const item = basketItems.value[index]
    poolItems.value.push(item)
    basketItems.value.splice(index, 1)
}

// 🟢 检查低龄版结果
const checkYoungerResult = () => {
    // 检查篮子里是否全是水果(type === 'fruit')
    const hasWrongItem = basketItems.value.some(item => item.type !== 'fruit')
    // 简单起见，只要篮子里有东西且没放错，就算赢。
    // 或者你可以要求必须找出所有水果：const allFruitsFound = basketItems.value.filter(i => i.type === 'fruit').length === 4
    
    if (hasWrongItem) {
        alert('哎呀！篮子里好像混进去了奇怪的东西 (玩具或工具)，快拿出来！')
    } else {
        showSuccess.value = true
    }
}

// 🔵 检查高龄版结果
const checkOlderResult = () => {
    // 必须选中所有正确的，且不能选中错误的
    const isCorrect = olderItems.value.every(item => item.checked === item.isCorrect)
    
    if (isCorrect) {
        showSuccess.value = true
    } else {
        alert('分析错误：请重新检查材质和形状条件。')
    }
}

// 重置游戏
const resetGame = () => {
    showSuccess.value = false
    poolItems.value = [...initialPool]
    basketItems.value = []
    olderItems.value.forEach(i => i.checked = false)
}
</script>

<style scoped>
/* 动画定义 */
@keyframes popIn {
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
.animate-bounce-in {
  animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-up {
  animation: fadeUp 0.5s ease-out;
}

@keyframes wiggle {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}
.animate-wiggle {
  animation: wiggle 1s ease-in-out infinite;
}

/* 简单的进入动画 */
.animate-pop {
    animation: popIn 0.3s ease-out;
}

/* 按钮微弹跳 */
@keyframes bounceSmall {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-5px) scale(1.05); }
}
.animate-bounce-small {
    animation: bounceSmall 2s infinite;
}

/* Vue Transition for Pop */
.pop-enter-active, .pop-leave-active {
  transition: all 0.3s ease;
}
.pop-enter-from, .pop-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>