<template>
  <div class="profile-container">
    <el-card class="profile-card" shadow="hover">
      <div class="card-header">
      </div>
      <div class="avatar-section">
        <div class="avatar-wrapper" @click="handleAvatarClick" style="cursor: pointer;">
          <el-avatar :size="120" :src="avatarUrl" />
          <div class="avatar-overlay">
            <el-icon><Camera /></el-icon>
          </div>
        </div>
        <h3 class="user-name">{{ user.name }}</h3>
        <input
          ref="avatarInputRef"
          type="file"
          accept="image/*"
          style="display: none;"
          @change="handleAvatarChange"
        />
      </div>
      <div class="info-section">
        <el-descriptions :column="1" :label-style="{ width: '80px' }" border>
          <el-descriptions-item label="用户名">
            <span class="info-value">{{ user.username }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="邮箱">
            <span class="info-value">{{ user.email }}</span>
          </el-descriptions-item>
        </el-descriptions>
        <div class="actions">
          <el-button type="primary" size="large" plain @click="handleEdit">
            <el-icon><Edit /></el-icon>
            编辑资料
          </el-button>
          <el-button type="warning" size="large" plain @click="showChangePasswordDialog = true">
            <el-icon><Key /></el-icon>
            修改密码
          </el-button>
          <el-button type="danger" size="large" plain @click="handleLogout">
            <el-icon><SwitchButton /></el-icon>
            退出登录
          </el-button>
        </div>
      </div>
    </el-card>

    <el-dialog v-model="showChangePasswordDialog" title="修改密码" width="400px">
      <el-form :model="passwordForm" :rules="passwordRules" ref="passwordFormRef" label-width="90px">
        <el-form-item label="旧密码" prop="oldPassword">
          <el-input v-model="passwordForm.oldPassword" type="password" show-password placeholder="请输入旧密码" />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="passwordForm.newPassword" type="password" show-password placeholder="请输入新密码" />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showChangePasswordDialog = false">取消</el-button>
        <el-button type="primary" @click="handlePasswordChange">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { Edit, SwitchButton, Key, Camera } from '@element-plus/icons-vue'

const router = useRouter()

const user = reactive({
  username: 'user1234',
  name: '张三',
  email: 'zhangsan@example.com'
})

const avatarUrl = ref('')
const avatarInputRef = ref(null)

const showChangePasswordDialog = ref(false)
const passwordFormRef = ref(null)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次输入新密码'))
  } else if (value !== passwordForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const passwordRules = {
  oldPassword: [
    { required: true, message: '请输入旧密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleEdit = () => {
  ElMessage.info('编辑功能开发中')
}

const handlePasswordChange = () => {
  if (!passwordFormRef.value) return
  passwordFormRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('密码修改成功')
      showChangePasswordDialog.value = false
      passwordForm.oldPassword = ''
      passwordForm.newPassword = ''
      passwordForm.confirmPassword = ''
    }
  })
}

const handleLogout = () => {
  ElMessage.success('退出登录')
  router.push('/login')
}

const loadAvatar = () => {
  const savedAvatar = localStorage.getItem(`avatar_${user.username}`)
  if (savedAvatar) {
    avatarUrl.value = savedAvatar
  } else {
    try {
      avatarUrl.value = new URL(`../assets/avatars/${user.username}.png`, import.meta.url).href
    } catch {
      avatarUrl.value = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
    }
  }
}

const handleAvatarClick = () => {
  avatarInputRef.value?.click()
}

const handleAvatarChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  if (file.size > 2 * 1024 * 1024) {
    ElMessage.warning('图片大小不能超过2MB')
    return
  }

  const reader = new FileReader()
  reader.readAsDataURL(file)
  reader.onload = () => {
    avatarUrl.value = reader.result
    localStorage.setItem(`avatar_${user.username}`, reader.result)
    ElMessage.success('头像更换成功')
  }
  reader.onerror = () => {
    ElMessage.error('图片加载失败')
  }
}

onMounted(() => {
  loadAvatar()
})
</script>

<style scoped>
.profile-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 60px);
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.profile-card {
  width: 480px;
  padding: 0;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.card-header {
  padding: 25px 0;
  text-align: center;
}

.card-header h2 {
  color: #333;
  margin: 0;
  font-size: 24px;
  font-weight: 500;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -60px;
  margin-bottom: 25px;
}

.avatar-wrapper {
  position: relative;
  background: white;
  border-radius: 50%;
  padding: 5px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.avatar-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.4);
  display: none;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 32px;
}

.avatar-wrapper:hover .avatar-overlay {
  display: flex;
}

.user-name {
  margin-top: 15px;
  color: #333;
  font-size: 22px;
  font-weight: 500;
}

.info-section {
  padding: 0 30px 30px;
}

.info-section :deep(.el-descriptions) {
  border-radius: 12px;
  overflow: hidden;
}

.info-section :deep(.el-descriptions__body) {
  background: rgba(255, 255, 255, 0.9);
}

.info-value {
  color: #606266;
  font-weight: 500;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.actions :deep(.el-button) {
  width: 130px;
  padding: 12px 15px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.actions :deep(.el-button:hover) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
