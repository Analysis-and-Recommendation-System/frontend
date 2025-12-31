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
        <h3 class="user-name">{{ user.nickname }}</h3>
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
          <el-descriptions-item label="昵称">
            <span class="info-value">{{ user.nickname }}</span>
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

    <el-dialog v-model="showEditDialog" title="编辑资料" width="400px">
      <el-form :model="editForm" :rules="editRules" ref="editFormRef" label-width="90px">
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="editForm.nickname" placeholder="请输入昵称（1-10个非空字符）" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="editForm.email" placeholder="请输入邮箱" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEditDialog = false">取消</el-button>
        <el-button type="primary" @click="handleEditSubmit" :loading="updating">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showChangePasswordDialog" title="修改密码" width="400px">
      <el-form :model="passwordForm" :rules="passwordRules" ref="passwordFormRef" label-width="90px">
        <el-form-item label="旧密码" prop="oldPassword">
          <el-input v-model="passwordForm.oldPassword" type="password" show-password placeholder="请输入旧密码" />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="passwordForm.newPassword" type="password" show-password placeholder="请输入新密码（6-16位，包含大小写字母和数字）" />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showChangePasswordDialog = false">取消</el-button>
        <el-button type="primary" @click="handlePasswordChange" :loading="changingPassword">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { Edit, SwitchButton, Key, Camera } from '@element-plus/icons-vue'
import { getUserInfo, updateUser, updatePwd } from '../api/user'

const router = useRouter()

const user = reactive({
  id: null,
  username: '',
  nickname: '',
  email: '',
  userPic: ''
})

const avatarUrl = ref('')
const avatarInputRef = ref(null)

const showChangePasswordDialog = ref(false)
const showEditDialog = ref(false)
const passwordFormRef = ref(null)
const editFormRef = ref(null)
const updating = ref(false)
const changingPassword = ref(false)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const editForm = reactive({
  nickname: '',
  email: ''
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
    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,16}$/, message: '密码必须包含大小写字母和数字，长度为6-16位', trigger: 'blur' }
  ],
  confirmPassword: [
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const editRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { pattern: /^\S{1,10}$/, message: '昵称为1-10个非空字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

const loadUserInfo = async () => {
  try {
    const res = await getUserInfo()
    console.log('用户信息:', res.data)
    user.id = res.data.id
    user.username = res.data.username
    user.nickname = res.data.nickname
    user.email = res.data.email
    user.userPic = res.data.userPic

    // 优先从 localStorage 读取头像，如果没有再使用后端返回的
    const localAvatar = localStorage.getItem(`avatar_${user.username}`)
    avatarUrl.value = localAvatar || res.data.userPic || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
  } catch (error) {
    console.error('获取用户信息失败:', error)
    ElMessage.error('获取用户信息失败，请重新登录')
    router.push('/login')
  }
}

const handleEdit = () => {
  editForm.nickname = user.nickname
  editForm.email = user.email
  showEditDialog.value = true
}

const handleEditSubmit = () => {
  if (!editFormRef.value) return
  editFormRef.value.validate(async (valid) => {
    if (valid) {
      updating.value = true
      try {
        await updateUser({
          id: user.id,
          nickname: editForm.nickname,
          email: editForm.email
        })
        user.nickname = editForm.nickname
        user.email = editForm.email
        ElMessage.success('资料更新成功')
        showEditDialog.value = false
      } catch (error) {
        console.error('更新资料失败:', error)
        ElMessage.error('更新失败，请稍后重试')
      } finally {
        updating.value = false
      }
    }
  })
}

const handlePasswordChange = () => {
  if (!passwordFormRef.value) return
  passwordFormRef.value.validate(async (valid) => {
    if (valid) {
      changingPassword.value = true
      try {
        await updatePwd(passwordForm.oldPassword, passwordForm.newPassword, passwordForm.confirmPassword)
        ElMessage.success('密码修改成功')
        showChangePasswordDialog.value = false
        passwordForm.oldPassword = ''
        passwordForm.newPassword = ''
        passwordForm.confirmPassword = ''
      } catch (error) {
        console.error('修改密码失败:', error)
        ElMessage.error('密码修改失败，请检查旧密码是否正确')
      } finally {
        changingPassword.value = false
      }
    }
  })
}

const handleLogout = () => {
  console.log('退出登录被调用')
  localStorage.removeItem('token')
  ElMessage.success('退出登录')
  router.push('/login')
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
    // 使用 localStorage 存储头像
    localStorage.setItem(`avatar_${user.username}`, reader.result)
    avatarUrl.value = reader.result
    ElMessage.success('头像更换成功')
  }
  reader.onerror = () => {
    ElMessage.error('图片加载失败')
  }
}

onMounted(() => {
  const token = localStorage.getItem('token')
  console.log('Token:', token)
  if (!token) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  loadUserInfo()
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
