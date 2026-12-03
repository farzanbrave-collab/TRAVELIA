import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('travelia-token') || '')
  const user = ref(JSON.parse(localStorage.getItem('travelia-user') || 'null'))
  function setSession(data) {
    token.value = data.token; user.value = data.user
    localStorage.setItem('travelia-token', data.token)
    localStorage.setItem('travelia-user', JSON.stringify(data.user))
  }
  function logout() {
    token.value = ''; user.value = null
    localStorage.removeItem('travelia-token'); localStorage.removeItem('travelia-user')
  }
  return { token, user, setSession, logout }
})
