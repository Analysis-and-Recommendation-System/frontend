<template>
  <div class="page">
    <el-form
      :model="User"
      :rules="rules"
      ref="registerForm"
      class="form"
      size="large"
      label-width="auto"
    >
      <el-form-item label="用户名" prop="username">
        <el-input v-model="User.username" placeholder="请输入用户名" disabled />
      </el-form-item>

      <el-form-item label="姓名" prop="name">
        <el-input v-model="User.name" placeholder="请输入姓名" />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <el-input v-model="User.email" placeholder="请输入邮箱" />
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
        <el-button type="primary" @click="onSubmit">注册</el-button>
        <el-button @click="onCancel">取消</el-button>
      </el-form-item>
      <el-form-item>
        <div class="register-link">
          已有账号？<el-link type="primary" @click="goToLogin">去登录</el-link>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="js" setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const User = reactive({
  username: '',
  name: '',
  email: '',
  password: ''
})

const registerForm = ref(null)

const generateUsername = (name) => {
  const timestamp = Date.now().toString().slice(-4)
  return name + timestamp
}

const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const onSubmit = () => {
  if (!registerForm.value) {
    console.warn('表单未加载完成')
    return
  }

  registerForm.value.validate((valid) => {
    if (valid) {
      console.log('注册信息：', User)
      ElMessage.success('注册成功')
      setTimeout(() => {
        router.push('/login')
      }, 1000)
    } else {
      ElMessage.warning('请填写完整信息')
    }
  })
}

const onCancel = () => {
  User.name = ''
  User.email = ''
  User.password = ''
  User.username = ''
}

const goToLogin = () => {
  router.push('/login')
}

onMounted(() => {
  User.username = generateUsername('user')
})
</script>

<style scoped>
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
</style>
