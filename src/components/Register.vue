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
        <el-input v-model="User.username" placeholder="请输入用户名（5-16位字母数字下划线）" />
      </el-form-item>

      <el-form-item label="昵称" prop="nickname">
        <el-input v-model="User.nickname" placeholder="请输入昵称（1-10个字符）" />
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
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { register } from '../api/user'

const router = useRouter()

const User = reactive({
  username: '',
  name: '',
  nickname: '',
  email: '',
  password: ''
})

const registerForm = ref(null)

const generateUsername = (username) => {
  const timestamp = Date.now().toString().slice(-4)
  return username + timestamp
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]{5,16}$/, message: '用户名只能包含字母、数字和下划线，长度为5-16位', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { pattern: /^\S{1,10}$/, message: '昵称为1-10个非空字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,16}$/, message: '密码必须包含大小写字母和数字，长度为6-16位', trigger: 'blur' }
  ]
}

const onSubmit = () => {
  if (!registerForm.value) {
    console.warn('表单未加载完成')
    return
  }

  registerForm.value.validate(async (valid) => {
    if (valid) {
      try {
        await register(User.username, User.password, User.nickname, User.email)
        ElMessage.success('注册成功，请登录')
        setTimeout(() => {
          router.push('/login')
        }, 1000)
      } catch (error) {
        console.error('注册失败:', error)
      }
    } else {
      ElMessage.warning('请填写完整信息')
    }
  })
}

const onCancel = () => {
  User.username = ''
  User.nickname = ''
  User.name = ''
  User.email = ''
  User.password = ''
}

const goToLogin = () => {
  router.push('/login')
}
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
