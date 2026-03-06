<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-blue-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-purple-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="px-6 z-10 flex-1 flex flex-col">
      <div class="text-center mb-8 pt-4">
        <div class="text-6xl mb-4">{{ store.isYounger ? '🌟' : '⚡' }}</div>
        <h2 class="text-3xl font-black mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          {{ store.isYounger ? '欢迎回来！' : '登录' }}
        </h2>
        <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          {{ store.isYounger ? '开始你的思维训练之旅' : '继续你的学习进度' }}
        </p>
      </div>

      <!-- 登录表单 -->
      <div class="space-y-4 mb-6">
        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            用户名
          </label>
          <input
            type="text"
            v-model="username"
            placeholder="请输入用户名"
            @blur="validateUsername"
            @input="errors.username = ''"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-blue-400' : 'bg-slate-800 border-slate-700 focus:border-blue-500 text-white',
              errors.username ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.username" class="text-red-500 text-xs mt-1">{{ errors.username }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            密码
          </label>
          <input
            type="password"
            v-model="password"
            placeholder="请输入密码"
            @blur="validatePassword"
            @input="errors.password = ''"
            @keyup.enter="handleLogin"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-blue-400' : 'bg-slate-800 border-slate-700 focus:border-blue-500 text-white',
              errors.password ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
        </div>

        <div class="flex justify-between items-center text-xs">
          <label class="flex items-center gap-2 cursor-pointer" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
            <input type="checkbox" v-model="rememberMe" class="rounded w-4 h-4 accent-blue-500">
            记住我
          </label>
          <span @click="handleForgotPassword" class="cursor-pointer" :class="store.isYounger ? 'text-blue-500' : 'text-blue-400'">忘记密码?</span>
        </div>

        <!-- 登录隐私协议 -->
        <div class="flex items-start gap-2 text-xs"
             :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          <input
            type="checkbox"
            v-model="loginAgreed"
            id="login-agreement"
            class="rounded w-4 h-4 cursor-pointer accent-blue-500 mt-0.5 flex-shrink-0"
          >
          <label for="login-agreement" class="cursor-pointer leading-relaxed select-none">
            我已阅读并同意
            <span
              @click.stop="showUserAgreement"
              class="cursor-pointer hover:underline font-medium"
              :class="store.isYounger ? 'text-blue-500' : 'text-blue-400'"
            >《用户协议》</span>
            和
            <span
              @click.stop="showPrivacyPolicy"
              class="cursor-pointer hover:underline font-medium"
              :class="store.isYounger ? 'text-blue-500' : 'text-blue-400'"
            >《隐私政策》</span>
          </label>
        </div>
      </div>

      <!-- 错误提示 -->
      <div v-if="errorMessage" class="mb-4 p-3 bg-red-100 border border-red-300 rounded-xl text-red-600 text-sm">
        {{ errorMessage }}
      </div>

      <!-- 登录按钮 -->
      <button
        @click="handleLogin"
        :disabled="loading"
        class="w-full py-4 rounded-2xl text-white font-black text-lg mb-4 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        :class="store.isYounger ? 'bg-[#4D96FF] hover:bg-blue-500' : 'bg-blue-600 hover:bg-blue-700'"
      >
        <span v-if="loading" class="inline-flex items-center gap-2">
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          登录中...
        </span>
        <span v-else>登录</span>
      </button>

      <!-- 注册链接 -->
      <div class="text-center mb-8">
        <span class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          还没有账号？
        </span>
        <button @click="$router.push('/register')" class="text-sm font-bold ml-1"
                :class="store.isYounger ? 'text-[#4D96FF]' : 'text-blue-400'">
          立即注册
        </button>
      </div>

      <!-- 第三方登录 -->
      <div class="mt-auto pb-4">
        <div class="relative mb-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t" :class="store.isYounger ? 'border-slate-200' : 'border-slate-700'"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2" :class="store.isYounger ? 'bg-[#FFFAF0] text-slate-400' : 'bg-older-bg text-slate-500'">
              其他方式登录
            </span>
          </div>
        </div>

        <div class="flex justify-center gap-6">
          <div
            @click="handleThirdPartyLogin('phone')"
            class="w-12 h-12 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all active:scale-95 hover:scale-110"
            :class="store.isYounger ? 'bg-white shadow-sm hover:shadow-md' : 'bg-slate-800 hover:bg-slate-700'">📱</div>
          <div
            @click="handleThirdPartyLogin('wechat')"
            class="w-12 h-12 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all active:scale-95 hover:scale-110"
            :class="store.isYounger ? 'bg-white shadow-sm hover:shadow-md' : 'bg-slate-800 hover:bg-slate-700'">💬</div>
          <div
            @click="handleThirdPartyLogin('link')"
            class="w-12 h-12 rounded-full flex items-center justify-center text-2xl cursor-pointer transition-all active:scale-95 hover:scale-110"
            :class="store.isYounger ? 'bg-white shadow-sm hover:shadow-md' : 'bg-slate-800 hover:bg-slate-700'">🔗</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const store = useAgeStore()

const username = ref('')
const password = ref('')
const rememberMe = ref(false)
const loginAgreed = ref(false)
const loading = ref(false)
const errorMessage = ref('')

// 错误提示状态
const errors = ref({
  username: '',
  password: ''
})

// 验证用户名
const validateUsername = () => {
  if (!username.value) {
    errors.value.username = '请输入用户名'
    return false
  }
  if (username.value.length < 3) {
    errors.value.username = '用户名至少3个字符'
    return false
  }
  errors.value.username = ''
  return true
}

// 验证密码
const validatePassword = () => {
  if (!password.value) {
    errors.value.password = '请输入密码'
    return false
  }
  if (password.value.length < 6) {
    errors.value.password = '密码至少6个字符'
    return false
  }
  errors.value.password = ''
  return true
}

// 处理登录
const handleLogin = async () => {
  // 清除之前的错误信息
  errorMessage.value = ''

  // 验证表单
  const isUsernameValid = validateUsername()
  const isPasswordValid = validatePassword()

  if (!isUsernameValid || !isPasswordValid) {
    return
  }

  // 检查是否同意协议
  if (!loginAgreed.value) {
    errorMessage.value = '请阅读并同意用户协议和隐私政策'
    return
  }

  // 显示加载状态
  loading.value = true

  try {
    // 模拟API请求延迟
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 从 registeredUsers 中查询用户
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const foundUser = registeredUsers.find(u => u.username === username.value || u.phone === username.value)

    if (foundUser) {
      // 验证密码
      if (foundUser.password === password.value) {
        // 登录成功
        if (rememberMe.value) {
          // 保存登录状态到localStorage
          localStorage.setItem('rememberedUsername', username.value)
        } else {
          localStorage.removeItem('rememberedUsername')
        }

        // 保存用户信息
        localStorage.setItem('currentUser', JSON.stringify({
          username: foundUser.username,
          phone: foundUser.phone,
          loginTime: new Date().toISOString()
        }))

        // 跳转到首页
        router.push('/home')
      } else {
        // 密码错误
        errorMessage.value = '用户名或密码错误'
        loading.value = false
      }
    } else {
      // 用户不存在
      errorMessage.value = '用户名不存在，请先注册'
      loading.value = false
    }
  } catch (error) {
    errorMessage.value = '登录失败，请稍后重试'
    loading.value = false
    console.error('Login error:', error)
  }
}

// 处理忘记密码
const handleForgotPassword = () => {
  alert('忘记密码功能开发中，请稍后再试')
}

// 处理第三方登录
const handleThirdPartyLogin = (type) => {
  const loginType = {
    phone: '手机号',
    wechat: '微信',
    link: '其他方式'
  }
  alert(`${loginType[type]}登录功能开发中`)
}

// 显示用户协议
const showUserAgreement = () => {
  alert('用户协议内容：\n\n1. 用户须年满6周岁\n2. 用户承诺提供真实信息\n3. 禁止恶意使用\n\n（完整协议开发中...）')
}

// 显示隐私政策
const showPrivacyPolicy = () => {
  alert('隐私政策内容：\n\n1. 我们重视用户隐私\n2. 个人信息仅用于学习记录\n3. 不会泄露给第三方\n\n（完整政策开发中...）')
}

// 页面加载时检查是否有记住的用户名
const rememberedUsername = localStorage.getItem('rememberedUsername')
if (rememberedUsername) {
  username.value = rememberedUsername
  rememberMe.value = true
}
</script>
