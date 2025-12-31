<template>
  <div class="home-container">
    <div class="welcome-card">
      <div class="welcome-content">
        <div class="icon-wrapper">
          <el-icon :size="80" color="#409EFF"><School /></el-icon>
        </div>
        <h1 class="welcome-title">高校推荐系统</h1>
        <p class="welcome-subtitle">为您的未来选择最合适的高校</p>
        <div class="divider"></div>
        <p class="welcome-text">本系统提供全面的高校信息查询和智能推荐功能，帮助您做出明智的升学选择。</p>
        <div class="actions">
          <el-button type="primary" size="large" @click="goToProfile">
            <el-icon><User /></el-icon>
            个人资料
          </el-button>
          <el-button type="success" size="large" @click="goToQuery">
            <el-icon><Search /></el-icon>
            查询功能
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { School, User, Search } from '@element-plus/icons-vue'

const router = useRouter()

const goToProfile = () => {
  router.push('/profile')
}

const goToQuery = () => {
  router.push('/query')
}
</script>

<style scoped>
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 60px);
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.welcome-card {
  width: 100%;
  max-width: 600px;
  padding: 60px 40px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.8s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.welcome-content {
  text-align: center;
}

.icon-wrapper {
  margin-bottom: 30px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.welcome-title {
  font-size: 42px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 10px 0;
  letter-spacing: 4px;
}

.welcome-subtitle {
  font-size: 18px;
  color: #606266;
  margin: 0 0 30px 0;
  font-weight: 400;
  letter-spacing: 2px;
}

.divider {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #409EFF, #67C23A);
  margin: 30px auto;
  border-radius: 2px;
}

.welcome-text {
  font-size: 16px;
  color: #606266;
  margin: 15px 0;
  line-height: 2;
  letter-spacing: 1px;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 40px;
  flex-wrap: wrap;
}

.actions .el-button {
  padding: 15px 30px;
  font-size: 16px;
  border-radius: 12px;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: 140px;
}

.actions .el-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
</style>
