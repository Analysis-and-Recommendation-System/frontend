<template>
  <div class="page">
    <!-- 控制显示的按钮 -->
    <el-button type="primary" @click="showCard = !showCard" style="position:absolute; top:20px; right:20px; z-index:2;">
      {{ showCard ? '隐藏登录卡片' : '显示登录卡片' }}
    </el-button>

    <!-- 登录卡片，使用transition实现淡入淡出 -->
    <transition name="fade">
      <el-form
        v-if="showCard"
        :model="User"
        :rules="rules"
        ref="loginForm"
        class="form"
        size="large"
        label-width="auto"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="User.username" placeholder="请输入用户名" />
        </el-form-item>

        
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="User.password"
            type="password"
            show-password
            placeholder="请输入密码"
          />
        </el-form-item>
        
        <el-form-item class="button">
          <el-button type="primary" @click="onSubmit">登录</el-button>
          <el-button @click="onCancel">取消</el-button>
        </el-form-item>
        <el-form-item>
          <div class="register-link">
            没有账号？<el-link type="primary" @click="goToRegister">去注册</el-link>
          </div>
        </el-form-item>
      </el-form>
    </transition>
  </div>
</template>

<script lang="js" setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { login } from '../api/user'

const router = useRouter()

const showCard = ref(true)

const User = reactive({
  username: '',
  name: '',
  password: '',
  email: ''
})

const loginForm = ref(null)

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]{5,16}$/, message: '用户名只能包含字母、数字和下划线，长度为5-16位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,16}$/, message: '密码必须包含大小写字母和数字，长度为6-16位', trigger: 'blur' }
  ]
}

const onSubmit = () => {
  if (!loginForm.value) {
    console.warn('表单未加载完成')
    return
  }

  loginForm.value.validate(async (valid) => {
    if (valid) {
      try {
        const res = await login(User.username, User.password)
        localStorage.setItem('token', res.data)
        ElMessage.success('登录成功')
        router.push('/home')
      } catch (error) {
        console.error('登录失败:', error)
      }
    } else {
      ElMessage.warning('请填写完整信息')
    }
  })
}

const onCancel = () => {
  User.username = ''
  User.name = ''
  User.password = ''
  User.email = ''
}

const goToRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
html, body {
  height: 100%;
  margin: 0;
}

.page {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background-image: url('../assets/LoginBg.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.page::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.3);
  z-index: 0;
}

.form {
  position: relative;
  z-index: 1;
  width: 400px;
  padding: 30px;
  background: rgba(255,255,255,0.6);
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}

.button {
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 20px;
}

.register-link {
  width: 100%;
  text-align: center;
}

/* fade过渡效果 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
