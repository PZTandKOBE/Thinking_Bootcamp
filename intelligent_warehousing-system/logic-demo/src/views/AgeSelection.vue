<template>
  <div class="min-h-full flex flex-col justify-center px-6 bg-gradient-to-b from-blue-50 to-white">
    <div class="text-center mb-12">
      <div class="text-7xl mb-6">🧠</div>
      <h1 class="text-3xl font-bold text-gray-800 mb-2">思维训练营</h1>
      <p class="text-gray-500 text-lg">开启你的智慧成长之旅</p>
    </div>

    <div class="max-w-sm mx-auto space-y-4">
      <button @click="router.push('/login')"
              class="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all">
        登录账号
      </button>

      <button @click="router.push('/register')"
              class="w-full py-4 rounded-2xl bg-white text-blue-600 font-bold text-lg border-2 border-blue-500 hover:bg-blue-50 active:scale-95 transition-all shadow-md hover:shadow-lg">
        注册新账号
      </button>

      <button @click="select('6-8')"
              class="w-full py-3 text-gray-400 hover:text-gray-600 font-medium transition-all">
        先体验，稍后登录
      </button>
    </div>

    <div class="mt-10 text-center text-sm text-gray-400">
      <p>已有账号可立即登录，新用户请先注册</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'
const router = useRouter(); const store = useAgeStore()
const select = (age) => { store.ageGroup = age; router.push('/home') }
</script>