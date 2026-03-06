<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-pink-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-purple-500/10 blur-3xl pointer-events-none -z-0"></div>

    <!-- 主容器 -->
    <div class="flex-1 overflow-y-auto pb-24 z-10">
      <!-- 顶部个人信息卡片 -->
      <div class="pt-6 pb-6 px-4 sm:px-6 relative overflow-hidden mx-4 mt-16 rounded-3xl shadow-xl"
           :class="store.isYounger ? 'bg-gradient-to-br from-pink-400 to-pink-600' : 'bg-gradient-to-br from-purple-700 to-purple-900'">
        <div class="relative z-10">
          <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <!-- 头像 -->
            <div class="relative group">
              <div class="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center text-4xl sm:text-5xl border-4 border-white/30 shadow-lg transition-transform group-hover:scale-105">
                {{ store.isYounger ? (userInfo.gender === '女' ? '👧' : '👦') : (userInfo.gender === '女' ? '👧‍🎓' : '🧑‍🎓') }}
              </div>
              <button
                @click="$router.push('/edit-profile')"
                class="absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center text-lg shadow-lg hover:bg-white/90 transition-all active:scale-95"
              >
                ✏️
              </button>
            </div>

            <!-- 用户信息 -->
            <div class="flex-1 text-center sm:text-left">
              <h2 class="text-white text-xl sm:text-2xl font-bold mb-1">{{ userInfo.nickname }}</h2>
              <p class="text-white/80 text-xs sm:text-sm mb-2">Lv.{{ userInfo.level || 3 }} 探索者</p>

              <!-- 标签 -->
              <div class="flex flex-wrap justify-center sm:justify-start gap-2">
                <span class="text-xs px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                  🔥 {{ userInfo.streakDays || 3 }} 天连续
                </span>
                <span v-if="userInfo.grade" class="text-xs px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                  📚 {{ userInfo.grade }}
                </span>
              </div>
            </div>
          </div>

          <!-- 装饰元素 -->
          <div class="absolute -right-4 -bottom-4 text-7xl sm:text-9xl opacity-10 pointer-events-none">🏆</div>
        </div>
      </div>

      <!-- 统计数据卡片 -->
      <div class="grid grid-cols-3 gap-3 sm:gap-4 px-4 sm:px-6 py-6 mt-4">
        <div class="p-3 sm:p-4 rounded-2xl text-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
             :class="store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg'">
          <div class="text-2xl sm:text-3xl mb-1">🔥</div>
          <div class="text-base sm:text-lg font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ userInfo.streakDays || 3 }}
          </div>
          <div class="text-[10px] sm:text-xs text-gray-400">连续打卡</div>
        </div>

        <div @click="$router.push('/badges')"
             class="p-3 sm:p-4 rounded-2xl text-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
             :class="store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg'">
          <div class="text-2xl sm:text-3xl mb-1">⭐</div>
          <div class="text-base sm:text-lg font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ userInfo.badges || 12 }}
          </div>
          <div class="text-[10px] sm:text-xs text-gray-400">获得徽章</div>
        </div>

        <div @click="$router.push('/wrong-answer')"
             class="p-3 sm:p-4 rounded-2xl text-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
             :class="store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg'">
          <div class="text-2xl sm:text-3xl mb-1">📚</div>
          <div class="text-base sm:text-lg font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ userInfo.wrongAnswers || 12 }}
          </div>
          <div class="text-[10px] sm:text-xs text-gray-400">错题本</div>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="px-4 sm:px-6 space-y-3 mt-2">
        <!-- 菜单组 1: 学习相关 -->
        <div class="rounded-2xl overflow-hidden shadow-md"
             :class="store.isYounger ? 'bg-white' : 'bg-slate-800'">
          <div @click="$router.push('/wrong-answer')"
               class="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50 border-b last:border-0"
               :class="store.isYounger ? 'border-gray-100' : 'border-slate-700'">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                 :class="store.isYounger ? 'bg-red-100 text-red-500' : 'bg-red-900/50 text-red-400'">
              📚
            </div>
            <div class="flex-1 min-w-0">
              <span class="font-bold text-sm sm:text-base" :class="store.isYounger ? 'text-slate-800' : 'text-white'">错题本</span>
              <p class="text-[10px] sm:text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">复习错题，巩固知识点</p>
            </div>
            <div class="flex items-center gap-2 text-gray-400 flex-shrink-0">
              <span v-if="userInfo.wrongAnswers > 0" class="text-xs font-bold text-red-500">{{ userInfo.wrongAnswers }}</span>
              <span class="text-lg">➜</span>
            </div>
          </div>

          <div @click="$router.push('/learning-report')"
               class="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50"
               :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                 :class="store.isYounger ? 'bg-blue-100 text-blue-500' : 'bg-blue-900/50 text-blue-400'">
              📊
            </div>
            <div class="flex-1 min-w-0">
              <span class="font-bold text-sm sm:text-base" :class="store.isYounger ? 'text-slate-800' : 'text-white'">学习报告</span>
              <p class="text-[10px] sm:text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">查看学习数据分析</p>
            </div>
            <span class="text-gray-400 text-lg flex-shrink-0">➜</span>
          </div>
        </div>

        <!-- 菜单组 2: 个人中心 -->
        <div class="rounded-2xl overflow-hidden shadow-md"
             :class="store.isYounger ? 'bg-white' : 'bg-slate-800'">
          <div @click="$router.push('/favorites')"
               class="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50 border-b last:border-0"
               :class="store.isYounger ? 'border-gray-100' : 'border-slate-700'">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                 :class="store.isYounger ? 'bg-yellow-100 text-yellow-500' : 'bg-yellow-900/50 text-yellow-400'">
              ⭐
            </div>
            <div class="flex-1 min-w-0">
              <span class="font-bold text-sm sm:text-base" :class="store.isYounger ? 'text-slate-800' : 'text-white'">我的收藏</span>
              <p class="text-[10px] sm:text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">收藏的题目和课程</p>
            </div>
            <span class="text-gray-400 text-lg flex-shrink-0">➜</span>
          </div>

          <div @click="$router.push('/settings')"
               class="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50"
               :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                 :class="store.isYounger ? 'bg-purple-100 text-purple-500' : 'bg-purple-900/50 text-purple-400'">
              ⚙️
            </div>
            <div class="flex-1 min-w-0">
              <span class="font-bold text-sm sm:text-base" :class="store.isYounger ? 'text-slate-800' : 'text-white'">设置</span>
              <p class="text-[10px] sm:text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">个人偏好和通知设置</p>
            </div>
            <span class="text-gray-400 text-lg flex-shrink-0">➜</span>
          </div>

          <div class="p-3 sm:p-4 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-slate-700/50"
               :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl flex-shrink-0"
                 :class="store.isYounger ? 'bg-green-100 text-green-500' : 'bg-green-900/50 text-green-400'">
              ℹ️
            </div>
            <div class="flex-1 min-w-0">
              <span class="font-bold text-sm sm:text-base" :class="store.isYounger ? 'text-slate-800' : 'text-white'">关于我们</span>
              <p class="text-[10px] sm:text-xs" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">了解思维训练营</p>
            </div>
            <span class="text-gray-400 text-lg flex-shrink-0">➜</span>
          </div>
        </div>

        <!-- 退出登录按钮 -->
        <button @click="handleLogout"
                class="w-full p-3 sm:p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all active:scale-95 shadow-md"
                :class="store.isYounger ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'">
          🚪 <span class="text-sm sm:text-base">退出登录</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const store = useAgeStore()

// 用户信息
const userInfo = ref({
  nickname: '小逻辑家',
  gender: '男',
  level: 3,
  streakDays: 3,
  badges: 12,
  wrongAnswers: 12,
  grade: '',
  birthday: ''
})

// 处理退出登录
const handleLogout = () => {
  // 使用自定义弹窗替代 confirm，确保所有环境下都能响应
  const result = window.confirm('确定要退出登录吗？')
  
  if (result) {
    // 清除登录信息
    localStorage.removeItem('currentUser')
    localStorage.removeItem('userProfile')
    localStorage.removeItem('rememberedUsername')
    localStorage.removeItem('appSettings')

    // 跳转到欢迎页
    router.push('/')
  }
}

// 页面加载时获取用户信息
onMounted(() => {
  try {
    const currentUser = localStorage.getItem('currentUser')
    const userProfile = localStorage.getItem('userProfile')

    if (currentUser) {
      const user = JSON.parse(currentUser)
      userInfo.value.nickname = user.nickname || '小逻辑家'
    }

    if (userProfile) {
      const profile = JSON.parse(userProfile)
      userInfo.value = {
        ...userInfo.value,
        ...profile
      }
    }
  } catch (error) {
    console.error('Load user info error:', error)
  }
})
</script>
